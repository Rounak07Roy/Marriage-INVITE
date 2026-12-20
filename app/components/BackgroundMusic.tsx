"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface BackgroundMusicProps {
  /** Triggered when the user taps to open the envelope (a user gesture that unlocks audio!) */
  startTrigger: number;
}

type MusicStyleId = "piano" | "bansuri" | "harp";

const MUSIC_STYLES: {
  id: MusicStyleId;
  name: string;
  subtitle: string;
}[] = [
  {
    id: "piano",
    name: "Romantic Piano & Strings",
    subtitle: "Warm chords & soft felt piano",
  },
  {
    id: "bansuri",
    name: "Soulful Bansuri & Tanpura",
    subtitle: "Expressive Raag Yaman flute",
  },
  {
    id: "harp",
    name: "Evening Harp & Velvet Pad",
    subtitle: "Dreamy cascading harp & warmth",
  },
];

// Create a lush stereo concert-hall reverb impulse response so every instrument sounds warm & spacious
function createReverbImpulse(ctx: AudioContext, seconds = 3.2, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // Softly filtered noise tail
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

// Style 1: Romantic Piano & Warm Strings (Fmaj7 -> Dm9 -> Bbmaj7 -> C6/9)
const PIANO_CHORDS = [
  { pad: [174.61, 220.0, 261.63, 329.63], arp: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0] },
  { pad: [146.83, 220.0, 261.63, 329.63], arp: [293.66, 349.23, 440.0, 523.25, 659.25, 523.25] },
  { pad: [116.54, 174.61, 220.0, 293.66], arp: [233.08, 349.23, 440.0, 587.33, 523.25, 440.0] },
  { pad: [130.81, 196.0, 220.0, 293.66], arp: [261.63, 329.63, 392.0, 440.0, 523.25, 392.0] },
];

// Style 2: Soulful Bansuri in Raag Yaman (C4=261.63, D4=293.66, E4=329.63, F#4=369.99, G4=392, A4=440, B4=493.88, C5=523.25)
const BANSURI_PHRASES: { freq: number; dur: number; glideFrom?: number }[][] = [
  [
    { freq: 329.63, dur: 2.2, glideFrom: 293.66 },
    { freq: 369.99, dur: 1.5, glideFrom: 329.63 },
    { freq: 440.0, dur: 2.4, glideFrom: 392.0 },
    { freq: 392.0, dur: 1.9, glideFrom: 440.0 },
  ],
  [
    { freq: 493.88, dur: 1.8, glideFrom: 440.0 },
    { freq: 523.25, dur: 2.8, glideFrom: 493.88 },
    { freq: 440.0, dur: 1.7, glideFrom: 493.88 },
    { freq: 392.0, dur: 2.5, glideFrom: 440.0 },
  ],
  [
    { freq: 369.99, dur: 1.6, glideFrom: 392.0 },
    { freq: 329.63, dur: 2.2, glideFrom: 369.99 },
    { freq: 293.66, dur: 1.7, glideFrom: 329.63 },
    { freq: 261.63, dur: 3.0, glideFrom: 293.66 },
  ],
];

// Style 3: Evening Harp & Velvet Pad (Dmaj9 -> Bm7 -> Gmaj7 -> A6)
const HARP_CHORDS = [
  { pad: [146.83, 220.0, 277.18, 329.63], notes: [293.66, 369.99, 440.0, 554.37, 659.25, 554.37, 440.0, 369.99] },
  { pad: [123.47, 185.0, 220.0, 293.66], notes: [246.94, 293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 293.66] },
  { pad: [196.0, 246.94, 293.66, 369.99], notes: [196.0, 293.66, 369.99, 493.88, 587.33, 493.88, 369.99, 293.66] },
  { pad: [110.0, 164.81, 220.0, 277.18], notes: [220.0, 277.18, 329.63, 440.0, 554.37, 440.0, 329.63, 277.18] },
];

export function BackgroundMusic({ startTrigger }: BackgroundMusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [styleId, setStyleId] = useState<MusicStyleId>("piano");
  const [menuOpen, setMenuOpen] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryBusRef = useRef<GainNode | null>(null);
  const wetBusRef = useRef<ConvolverNode | null>(null);
  const timersRef = useRef<number[]>([]);
  const activeNodesRef = useRef<AudioNode[]>([]);
  const isPlayingRef = useRef(false);
  const styleRef = useRef<MusicStyleId>("piano");

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    activeNodesRef.current.forEach((node) => {
      try {
        if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    activeNodesRef.current = [];
  }, []);

  const ensureAudioGraph = useCallback(() => {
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

    // Warm master lowpass to keep everything velvety and never shrill
    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.setValueAtTime(2800, ctx.currentTime);
    warmthFilter.connect(master);

    const dry = ctx.createGain();
    dry.gain.setValueAtTime(0.65, ctx.currentTime);
    dry.connect(warmthFilter);

    const convolver = ctx.createConvolver();
    convolver.buffer = createReverbImpulse(ctx, 3.4, 2.5);
    const wetGain = ctx.createGain();
    wetGain.gain.setValueAtTime(0.55, ctx.currentTime);
    convolver.connect(wetGain);
    wetGain.connect(warmthFilter);

    ctxRef.current = ctx;
    masterGainRef.current = master;
    dryBusRef.current = dry;
    wetBusRef.current = convolver;
    return ctx;
  }, []);

  const sendToBuses = useCallback((node: AudioNode) => {
    if (dryBusRef.current) node.connect(dryBusRef.current);
    if (wetBusRef.current) node.connect(wetBusRef.current);
  }, []);

  // Warm velvety string/pad chord swell
  const playPadChord = useCallback(
    (freqs: number[], durationSec: number, volume = 0.032) => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const chordGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.linearRampToValueAtTime(1150, now + durationSec * 0.45);
      filter.frequency.linearRampToValueAtTime(680, now + durationSec);

      chordGain.gain.setValueAtTime(0.0001, now);
      chordGain.gain.linearRampToValueAtTime(volume, now + Math.min(1.6, durationSec * 0.3));
      chordGain.gain.setValueAtTime(volume, now + durationSec * 0.68);
      chordGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.4);

      filter.connect(chordGain);
      sendToBuses(chordGain);

      freqs.forEach((f) => {
        // Two gently detuned oscillators for lush string ensemble chorus
        [-0.35, 0.35].forEach((detuneHz) => {
          const osc = ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(f + detuneHz, now);
          osc.connect(filter);
          osc.start(now);
          osc.stop(now + durationSec + 0.5);
          activeNodesRef.current.push(osc);
        });
      });
    },
    [sendToBuses]
  );

  // Soft felt-piano note
  const playFeltPianoNote = useCallback(
    (freq: number, volume = 0.085) => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const oscMain = ctx.createOscillator();
      const oscSub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      oscMain.type = "sine";
      oscMain.frequency.setValueAtTime(freq, now);

      oscSub.type = "triangle";
      oscSub.frequency.setValueAtTime(freq * 2, now);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.14, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 2.6);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(volume, now + 0.035);
      env.gain.exponentialRampToValueAtTime(volume * 0.28, now + 0.9);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      oscMain.connect(filter);
      oscSub.connect(subGain);
      subGain.connect(filter);
      filter.connect(env);
      sendToBuses(env);

      oscMain.start(now);
      oscSub.start(now);
      oscMain.stop(now + 3.5);
      oscSub.stop(now + 3.5);
    },
    [sendToBuses]
  );

  // Expressive Bansuri bamboo flute note with smooth pitch glide (meend) & gentle breath vibrato
  const playBansuriNote = useCallback(
    (freq: number, durationSec: number, glideFrom?: number) => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const oscBreath = ctx.createOscillator();
      const vibrato = ctx.createOscillator();
      const vibratoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = "sine";
      if (glideFrom) {
        osc.frequency.setValueAtTime(glideFrom, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.38);
      } else {
        osc.frequency.setValueAtTime(freq, now);
      }

      // Soft 2nd harmonic gives woody bamboo flute warmth
      oscBreath.type = "triangle";
      oscBreath.frequency.setValueAtTime((glideFrom ?? freq) * 2, now);
      if (glideFrom) {
        oscBreath.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.38);
      }
      const breathGain = ctx.createGain();
      breathGain.gain.setValueAtTime(0.09, now);

      // Gentle expressive vibrato after note settles
      vibrato.frequency.setValueAtTime(5.1, now);
      vibratoGain.gain.setValueAtTime(0.01, now);
      vibratoGain.gain.linearRampToValueAtTime(2.6, now + 0.65);
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1250, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.095, now + 0.42);
      env.gain.setValueAtTime(0.088, now + Math.max(0.5, durationSec - 0.55));
      env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.25);

      osc.connect(filter);
      oscBreath.connect(breathGain);
      breathGain.connect(filter);
      filter.connect(env);
      sendToBuses(env);

      osc.start(now);
      oscBreath.start(now);
      vibrato.start(now);
      osc.stop(now + durationSec + 0.35);
      oscBreath.stop(now + durationSec + 0.35);
      vibrato.stop(now + durationSec + 0.35);
    },
    [sendToBuses]
  );

  // Delicate romantic harp pluck
  const playHarpNote = useCallback(
    (freq: number) => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state !== "running") return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(650, now + 2.2);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.075, now + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      osc.connect(filter);
      filter.connect(env);
      sendToBuses(env);

      osc.start(now);
      osc.stop(now + 2.9);
    },
    [sendToBuses]
  );

  // Launch the selected soulful musical engine
  const runStyleEngine = useCallback(
    (targetStyle: MusicStyleId) => {
      clearScheduled();
      if (!isPlayingRef.current) return;

      if (targetStyle === "piano") {
        let chordIdx = 0;
        const playMeasure = () => {
          if (!isPlayingRef.current || styleRef.current !== "piano") return;
          const chord = PIANO_CHORDS[chordIdx % PIANO_CHORDS.length];
          playPadChord(chord.pad, 5.4, 0.028);

          chord.arp.forEach((note, i) => {
            const t = window.setTimeout(() => {
              if (!isPlayingRef.current || styleRef.current !== "piano") return;
              playFeltPianoNote(note, i === 0 ? 0.095 : 0.072);
            }, i * 820 + 120);
            timersRef.current.push(t);
          });

          chordIdx += 1;
          timersRef.current.push(window.setTimeout(playMeasure, 5400));
        };
        playMeasure();
      } else if (targetStyle === "bansuri") {
        // Warm soft tanpura bed cycling smoothly underneath
        const sustainTanpura = () => {
          if (!isPlayingRef.current || styleRef.current !== "bansuri") return;
          playPadChord([130.81, 196.0, 261.63], 7.5, 0.032);
          timersRef.current.push(window.setTimeout(sustainTanpura, 7000));
        };
        sustainTanpura();

        let phraseIdx = 0;
        const playPhrase = () => {
          if (!isPlayingRef.current || styleRef.current !== "bansuri") return;
          const phrase = BANSURI_PHRASES[phraseIdx % BANSURI_PHRASES.length];
          let offsetMs = 450;

          phrase.forEach((step) => {
            const t = window.setTimeout(() => {
              if (!isPlayingRef.current || styleRef.current !== "bansuri") return;
              playBansuriNote(step.freq, step.dur, step.glideFrom);
            }, offsetMs);
            timersRef.current.push(t);
            offsetMs += step.dur * 1000 + 220;
          });

          phraseIdx += 1;
          timersRef.current.push(window.setTimeout(playPhrase, offsetMs + 1100));
        };
        playPhrase();
      } else if (targetStyle === "harp") {
        let chordIdx = 0;
        const playHarpMeasure = () => {
          if (!isPlayingRef.current || styleRef.current !== "harp") return;
          const chord = HARP_CHORDS[chordIdx % HARP_CHORDS.length];
          playPadChord(chord.pad, 5.6, 0.026);

          chord.notes.forEach((note, i) => {
            const t = window.setTimeout(() => {
              if (!isPlayingRef.current || styleRef.current !== "harp") return;
              playHarpNote(note);
            }, i * 620 + 100);
            timersRef.current.push(t);
          });

          chordIdx += 1;
          timersRef.current.push(window.setTimeout(playHarpMeasure, 5600));
        };
        playHarpMeasure();
      }
    },
    [clearScheduled, playBansuriNote, playFeltPianoNote, playHarpNote, playPadChord]
  );

  const startMusic = useCallback(
    async (overrideStyle?: MusicStyleId) => {
      const ctx = ensureAudioGraph();
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
          return;
        }
      }

      const activeStyle = overrideStyle ?? styleRef.current;
      styleRef.current = activeStyle;

      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.linearRampToValueAtTime(0.72, now + 1.2);

      isPlayingRef.current = true;
      setIsPlaying(true);
      runStyleEngine(activeStyle);
    },
    [ensureAudioGraph, runStyleEngine]
  );

  const stopMusic = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    isPlayingRef.current = false;
    setIsPlaying(false);
    clearScheduled();

    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }, [clearScheduled]);

  const toggleMusic = () => {
    if (isPlaying) {
      setUserMuted(true);
      stopMusic();
    } else {
      setUserMuted(false);
      void startMusic();
    }
  };

  const handleSelectStyle = (nextStyle: MusicStyleId) => {
    setStyleId(nextStyle);
    styleRef.current = nextStyle;
    setUserMuted(false);
    setMenuOpen(false);
    void startMusic(nextStyle);
  };

  // Auto-start when envelope is tapped (unless user muted)
  useEffect(() => {
    if (startTrigger > 0 && !userMuted && !isPlayingRef.current) {
      void startMusic();
    }
  }, [startTrigger, userMuted, startMusic]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      clearScheduled();
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, [clearScheduled]);

  const currentStyle =
    MUSIC_STYLES.find((s) => s.id === styleId) ?? MUSIC_STYLES[0];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
      {/* Mini Soulful Style Switcher Popover */}
      {menuOpen && (
        <div
          role="menu"
          aria-label="Choose background music style"
          className="w-64 rounded-2xl p-2 border border-[#D7AD52]/75 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md"
          style={{
            background:
              "linear-gradient(155deg, rgba(82,10,22,0.96) 0%, rgba(45,4,11,0.98) 100%)",
          }}
        >
          <p className="font-display text-[9px] tracking-[0.26em] uppercase text-[#F3D999]/80 px-2.5 pt-1 pb-1.5">
            Preview Soulful Music
          </p>
          <div className="flex flex-col gap-1">
            {MUSIC_STYLES.map((style) => {
              const selected = style.id === styleId;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => handleSelectStyle(style.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl transition-all cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-[#D7AD52]/30 to-[#C89B3C]/15 border border-[#F3D999]/60"
                      : "hover:bg-[#F3D999]/10 border border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans-clean text-xs font-semibold text-[#FBF5E9]">
                      {style.name}
                    </span>
                    {selected && isPlaying && (
                      <span className="w-2 h-2 rounded-full bg-[#F6E1A4] shadow-[0_0_8px_#F6E1A4]" />
                    )}
                  </div>
                  <p className="font-sans-clean text-[10px] text-[#F3D999]/75 mt-0.5">
                    {style.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Floating Sound Control + Style Switcher Pill */}
      <div
        className="flex items-center rounded-full border border-[#D7AD52]/80 shadow-[0_10px_28px_rgba(0,0,0,0.5)] overflow-hidden"
        style={{
          background: isPlaying
            ? "linear-gradient(135deg, #8A1629 0%, #5B0816 100%)"
            : "linear-gradient(135deg, #430610 0%, #2B0309 100%)",
        }}
      >
        {/* Style selector trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Switch background music style"
          className="font-sans-clean text-[11px] font-medium tracking-wide text-[#F6E1A4]/95 pl-3.5 pr-2.5 py-2.5 hover:bg-[#F3D999]/10 transition-colors cursor-pointer flex items-center gap-1.5 border-r border-[#D7AD52]/35"
        >
          <span className="max-w-[115px] sm:max-w-[155px] truncate">
            {currentStyle.name}
          </span>
          <span className="text-[9px] opacity-80">{menuOpen ? "▾" : "▴"}</span>
        </button>

        {/* Mute / Unmute Icon Button */}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Mute background music" : "Play soothing background music"}
          title={isPlaying ? "Mute music" : "Play music"}
          className="px-3.5 py-2.5 text-[#F6E1A4] hover:bg-[#F3D999]/15 transition-colors cursor-pointer flex items-center justify-center"
        >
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
              <polygon
                points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"
                fill="currentColor"
                fillOpacity="0.22"
              />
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
        </button>
      </div>
    </div>
  );
}
