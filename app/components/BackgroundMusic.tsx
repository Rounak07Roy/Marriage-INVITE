"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface BackgroundMusicProps {
  /** Triggered when the user taps to open the envelope (a user gesture that unlocks audio!) */
  startTrigger: number;
}

// Auspicious Raag Bhupali / Yaman notes (Hz) — warm, serene, romantic Indian evening raga
// Sa (C4=261.63), Re (D4=293.66), Ga (E4=329.63), Pa (G4=392.00), Dha (A4=440.00), Sa' (C5=523.25), Re' (D5=587.33), Ga' (E5=659.25)
const MELODY_PHRASES: number[][] = [
  [261.63, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63],
  [293.66, 329.63, 392.0, 523.25, 587.33, 523.25, 440.0, 392.0],
  [329.63, 392.0, 440.0, 523.25, 659.25, 587.33, 523.25, 392.0],
  [440.0, 392.0, 329.63, 293.66, 329.63, 392.0, 293.66, 261.63],
];

export function BackgroundMusic({ startTrigger }: BackgroundMusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const melodyTimerRef = useRef<number | null>(null);
  const phraseIdxRef = useRef(0);
  const noteIdxRef = useRef(0);
  const isPlayingRef = useRef(false);

  // Schedule a single gentle plucked santoor / chime note
  const playSoftNote = useCallback((freq: number) => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    const delay = delayNodeRef.current;
    if (!ctx || !master || !delay || ctx.state !== "running") return;

    const now = ctx.currentTime;

    // Warm main tone (sine) + gentle harmonic overtone (triangle)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + 2.4);

    // Soft velvety envelope (no harsh click)
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.085, now + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.018, now + 1.2);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);

    // Send both dry and soft ambient echo
    noteGain.connect(master);
    noteGain.connect(delay);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.3);
    osc2.stop(now + 3.3);
  }, []);

  // Initialize the AudioContext, warm Tanpura drone, and gentle echo bus
  const initAudioEngine = useCallback(() => {
    if (ctxRef.current) return ctxRef.current;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);

    // Soft dreamy echo / reverb-like feedback loop
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.32, ctx.currentTime);
    const echoFilter = ctx.createBiquadFilter();
    echoFilter.type = "lowpass";
    echoFilter.frequency.setValueAtTime(1100, ctx.currentTime);

    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(master);

    // Warm Tanpura-inspired low drone (Sa C3 = 130.81Hz, Pa G3 = 196.00Hz, high Sa C4 = 261.63Hz)
    const droneFreqs = [
      { f: 130.81, gain: 0.055, type: "sine" as OscillatorType },
      { f: 131.15, gain: 0.025, type: "triangle" as OscillatorType },
      { f: 196.0, gain: 0.038, type: "sine" as OscillatorType },
      { f: 261.63, gain: 0.022, type: "sine" as OscillatorType },
    ];

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.setValueAtTime(480, ctx.currentTime);

    // Gentle breathing LFO on the drone filter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    lfoGain.gain.setValueAtTime(110, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();

    droneFilter.connect(master);

    droneFreqs.forEach((d) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = d.type;
      osc.frequency.setValueAtTime(d.f, ctx.currentTime);
      g.gain.setValueAtTime(d.gain, ctx.currentTime);
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
    });

    ctxRef.current = ctx;
    masterGainRef.current = master;
    delayNodeRef.current = delay;
    return ctx;
  }, []);

  const startMelodyLoop = useCallback(() => {
    if (melodyTimerRef.current !== null) return;

    const scheduleNext = () => {
      if (!isPlayingRef.current) return;
      const phrase = MELODY_PHRASES[phraseIdxRef.current];
      const freq = phrase[noteIdxRef.current];
      playSoftNote(freq);

      noteIdxRef.current += 1;
      let nextDelayMs = 1150;
      if (noteIdxRef.current >= phrase.length) {
        noteIdxRef.current = 0;
        phraseIdxRef.current = (phraseIdxRef.current + 1) % MELODY_PHRASES.length;
        nextDelayMs = 2100; // Serene pause between musical phrases
      } else if (noteIdxRef.current === 4) {
        nextDelayMs = 1550; // Gentle breath mid-phrase
      }

      melodyTimerRef.current = window.setTimeout(scheduleNext, nextDelayMs);
    };

    melodyTimerRef.current = window.setTimeout(scheduleNext, 450);
  }, [playSoftNote]);

  const stopMelodyLoop = useCallback(() => {
    if (melodyTimerRef.current !== null) {
      window.clearTimeout(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
  }, []);

  const startMusic = useCallback(async () => {
    const ctx = initAudioEngine();
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.linearRampToValueAtTime(0.65, now + 1.4);

    isPlayingRef.current = true;
    setIsPlaying(true);
    startMelodyLoop();
  }, [initAudioEngine, startMelodyLoop]);

  const stopMusic = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    isPlayingRef.current = false;
    setIsPlaying(false);
    stopMelodyLoop();

    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }, [stopMelodyLoop]);

  const toggleMusic = () => {
    if (isPlaying) {
      setUserMuted(true);
      stopMusic();
    } else {
      setUserMuted(false);
      void startMusic();
    }
  };

  // Automatically begin soothing music when guest opens the envelope (unless manually muted)
  useEffect(() => {
    if (startTrigger > 0 && !userMuted && !isPlayingRef.current) {
      void startMusic();
    }
  }, [startTrigger, userMuted, startMusic]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopMelodyLoop();
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, [stopMelodyLoop]);

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? "Mute background music" : "Play soothing background music"}
      title={isPlaying ? "Mute music" : "Play soothing music"}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-[#D7AD52]/80 shadow-[0_10px_28px_rgba(0,0,0,0.48)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      style={{
        background: isPlaying
          ? "linear-gradient(135deg, #8A1629 0%, #5B0816 100%)"
          : "linear-gradient(135deg, #430610 0%, #2B0309 100%)",
      }}
    >
      {/* Sound Icon */}
      <span className="relative flex items-center justify-center w-5 h-5 text-[#F6E1A4]">
        {isPlaying ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.22" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 opacity-75"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="22" x2="16" y1="9" y2="15" />
            <line x1="16" x2="22" y1="9" y2="15" />
          </svg>
        )}
      </span>

      <span className="font-sans-clean text-[11px] font-medium tracking-wider uppercase text-[#F6E1A4]/95 pr-0.5 hidden sm:inline">
        {isPlaying ? "Music On" : "Muted"}
      </span>
    </button>
  );
}
