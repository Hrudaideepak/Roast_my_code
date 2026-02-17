"use client";

import { useRef, useEffect } from "react";

// Web Audio API approach for simple synth sounds to avoid external asset dependencies
export function useSoundEffects() {
  const audioCtx = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      if (audioCtx.current) {
        audioCtx.current.close();
      }
    };
  }, []);

  const initAudio = () => {
    if (!audioCtx.current) {
      const Win = window as unknown as Window & { 
        webkitAudioContext: typeof AudioContext 
      };
      const AudioContextClass = window.AudioContext || Win.webkitAudioContext;
      audioCtx.current = new AudioContextClass();
    }
  };

  const playTypingSound = () => {
    initAudio();
    if (!audioCtx.current) return;

    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(150 + Math.random() * 50, audioCtx.current.currentTime);
    
    gain.gain.setValueAtTime(0.01, audioCtx.current.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.current.destination);

    osc.start();
    osc.stop(audioCtx.current.currentTime + 0.05);
  };

  const playBurnSound = () => {
    initAudio();
    if (!audioCtx.current) return;

    const duration = 0.5;
    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(440, audioCtx.current.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, audioCtx.current.currentTime + duration);

    gain.gain.setValueAtTime(0.1, audioCtx.current.currentTime);
    gain.gain.linearRampToValueAtTime(0, audioCtx.current.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.current.destination);

    osc.start();
    osc.stop(audioCtx.current.currentTime + duration);
  };

  return { playTypingSound, playBurnSound };
}
