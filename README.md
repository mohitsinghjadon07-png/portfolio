# Mohit Singh Jadon — Portfolio

A responsive, dark editorial portfolio built with React, TypeScript, Vite, Tailwind CSS v4 and selected Kokonut UI components.

## Run locally

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

The `predev` and `prebuild` scripts install the selected Kokonut UI registry components on first run. The chosen components are Background Paths, Page Flip, Receipt Printer, Liquid Glass Button, Type Writer and Tear Button. The Detent Dial is intentionally not included.

To install the UI components explicitly:

```bash
npm run setup:ui
```

## Portrait image

Place the selected portrait at:

```text
public/images/mohit-portrait.webp
```

The page uses a local placeholder until that file is added. Use the portrait you selected with transparent-frame glasses. The image is not embedded from a private ChatGPT share URL because that URL does not expose a direct image file to the site.

## Background sound

The background lines are drawn by Kokonut UI's canvas component. A small Web Audio pluck is triggered when the pointer crosses a visible line. Sound is generated locally in the browser; no audio file, tracking, or network request is used. The speaker control can mute or enable the effect. Mobile touch input does not trigger hover sounds.

## Deploy to GitHub Pages

The repository includes a GitHub Actions workflow. In GitHub, open **Settings → Pages** and set the build/deploy source to **GitHub Actions**. Pushes to `main` then deploy to:

```text
https://mohitsinghjadon07-png.github.io/portfolio/
```

## Editing project details

Project descriptions and repository URLs live in `src/App.tsx`. Replace or remove entries as the project list changes.
