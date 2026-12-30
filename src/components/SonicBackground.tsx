import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import BackgroundPaths from "@/components/kokonutui/background-paths";

type AudioContextWindow = Window & typeof globalThis & {
  webkitAudioContext?: typeof AudioContext;
};

function makePluck(context: AudioContext, frequency: number) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1450, context.currentTime);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.032, context.currentTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.15);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.16);
}

export default function SonicBackground() {
  const audioRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const getAudioContext = () => {
    if (!audioRef.current) {
      const AudioContextConstructor = (window as AudioContextWindow).AudioContext
        ?? (window as AudioContextWindow).webkitAudioContext;
      if (!AudioContextConstructor) return null;
      audioRef.current = new AudioContextConstructor();
    }
    if (audioRef.current.state === "suspended") {
      void audioRef.current.resume().catch(() => undefined);
    }
    return audioRef.current;
  };

  const playLineSound = (lineIndex: number) => {
    if (!soundEnabledRef.current) return;
    const audio = getAudioContext();
    if (!audio) return;
    const frequency = 390 + (lineIndex % 12) * 23;
    makePluck(audio, frequency);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    soundEnabledRef.current = next;
    setSoundEnabled(next);
    if (next) getAudioContext();
  };

  return (
    <div className="sonic-background">
      <BackgroundPaths
        className="hero-lines"
        count={36}
        spread={0.82}
        angle={-7}
        speed={0.58}
        interactive
        onLineTouch={playLineSound}
        children={null}
      />
      <button
        className="sound-toggle"
        type="button"
        onClick={toggleSound}
        aria-label={soundEnabled ? "Mute line sounds" : "Enable line sounds"}
        title={soundEnabled ? "Mute line sounds" : "Enable line sounds"}
      >
        {soundEnabled ? <Volume2 size={18} strokeWidth={1.7} /> : <VolumeX size={18} strokeWidth={1.7} />}
      </button>
    </div>
  );
}
