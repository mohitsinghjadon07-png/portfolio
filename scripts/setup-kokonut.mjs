import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const componentDir = join(root, "src", "components", "kokonutui");
const selected = [
  "background-paths",
  "page-flip",
  "receipt-printer",
  "liquid-glass-button",
  "type-writer",
  "tear-button",
];

function runNpx(args) {
  const command = process.platform === "win32" ? "npx.cmd" : "npx";
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

if (!existsSync(join(root, "src", "lib", "utils.ts"))) {
  runNpx(["shadcn@4.24.1", "add", "https://kokonutui.com/r/utils.json", "--yes"]);
}

const missing = selected.filter((name) => !existsSync(join(componentDir, `${name}.tsx`)));
if (missing.length > 0) {
  runNpx([
    "shadcn@4.24.1",
    "add",
    ...missing.map((name) => `@kokonutui/${name}`),
    "--yes",
  ]);
}

const backgroundPathFile = join(componentDir, "background-paths.tsx");
if (existsSync(backgroundPathFile)) {
  let source = await readFile(backgroundPathFile, "utf8");

  if (!source.includes("onLineTouch?: (lineIndex: number) => void;")) {
    const patches = [
      [
        "  interactive?: boolean;\n}",
        "  interactive?: boolean;\n  /** Called when the pointer crosses a visible line. */\n  onLineTouch?: (lineIndex: number) => void;\n}",
      ],
      [
        "  interactive = true,\n  ref,",
        "  interactive = true,\n  onLineTouch,\n  ref,",
      ],
      [
        "  const canvasRef = useRef<HTMLCanvasElement>(null);",
        "  const canvasRef = useRef<HTMLCanvasElement>(null);\n  const lineTouchRef = useRef(onLineTouch);\n  const lastTouchedLineRef = useRef(-1);\n  lineTouchRef.current = onLineTouch;",
      ],
      [
        "      frame.pointer.on = true;\n      play();",
        `      frame.pointer.on = true;\n      const u = Math.min(1, Math.max(0, frame.pointer.x / Math.max(frame.width, 1)));\n      const pointerY = frame.pointer.y;\n      const band = Math.min(frame.height, frame.width * 1.1);\n      const perLayer = Math.max(1, Math.round(shape.count / LAYERS.length));\n      let nearestDistance = Number.POSITIVE_INFINITY;\n      let nearestLine = -1;\n      LAYERS.forEach((layer, layerIndex) => {\n        for (let i = 0; i < perLayer; i++) {\n          const lineIndex = layerIndex * perLayer + i;\n          if ((frame.drawn[lineIndex] ?? 0) < 0.95) continue;\n          const s = perLayer === 1 ? 0 : i / (perLayer - 1) - 0.5;\n          const distance = Math.abs(lineY(s, u, layer, frame, shape, band) - pointerY);\n          if (distance < nearestDistance) {\n            nearestDistance = distance;\n            nearestLine = lineIndex;\n          }\n        }\n      });\n      const touchedLine = nearestDistance <= 8 ? nearestLine : -1;\n      if (touchedLine >= 0 && touchedLine !== lastTouchedLineRef.current) {\n        lineTouchRef.current?.(touchedLine);\n      }\n      lastTouchedLineRef.current = touchedLine;\n      play();`,
      ],
      [
        "    const onLeave = () => {\n      frame.pointer.on = false;",
        "    const onLeave = () => {\n      frame.pointer.on = false;\n      lastTouchedLineRef.current = -1;",
      ],
    ];

    for (const [before, after] of patches) {
      if (!source.includes(before)) {
        throw new Error(`Could not apply the line-sound patch to ${backgroundPathFile}; expected source section was not found.`);
      }
      source = source.replace(before, after);
    }

    await writeFile(backgroundPathFile, source, "utf8");
  }
}

console.log("Kokonut UI components are ready.");
