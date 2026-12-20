"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlponaCorner, KalashCrest, LotusDivider, MandalaWatermark } from "./Ornaments";

interface EnvelopeIntroProps {
  onStartOpen?: () => void;
  onOpen: () => void;
}

type Stage = "idle" | "unsealing" | "extracting" | "expanding";

const BURST_PARTICLES = [
  { bx: "-46px", by: "-36px", size: 6 },
  { bx: "48px", by: "-32px", size: 5 },
  { bx: "-54px", by: "10px", size: 5 },
  { bx: "56px", by: "14px", size: 6 },
  { bx: "-28px", by: "-54px", size: 4 },
  { bx: "30px", by: "-52px", size: 4 },
  { bx: "-32px", by: "42px", size: 5 },
  { bx: "34px", by: "40px", size: 5 },
];

export function EnvelopeIntro({ onStartOpen, onOpen }: EnvelopeIntroProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== "idle") return;

    // Unlock soothing background music right inside the user's tap gesture
    onStartOpen?.();

    // Stage 1: Wax seal releases & top flap hinges open smoothly in 3D
    setStage("unsealing");

    // Stage 2: Flap is fully open behind the card; card glides smoothly up & out of the pocket
    timersRef.current.push(
      window.setTimeout(() => {
        setStage("extracting");
      }, 820)
    );

    // Stage 3: Envelope slips away downward while the card settles & expands
    timersRef.current.push(
      window.setTimeout(() => {
        setStage("expanding");
      }, 1900)
    );

    // Stage 4: Seamless handoff to the full interactive 5-page WeddingCard
    timersRef.current.push(
      window.setTimeout(() => {
        onOpen();
      }, 2550)
    );
  };

  const isFlapOpen = stage !== "idle";
  const isCardRising = stage === "extracting" || stage === "expanding";
  const isExpanding = stage === "expanding";

  // Synchronized transform for all rigid envelope parts (back wall, open flap, front pocket)
  const envelopeTransform = isExpanding
    ? "translate3d(0, 150px, 0) scale(0.92)"
    : isCardRising
    ? "translate3d(0, 56px, 0) scale(1)"
    : "translate3d(0, 0, 0) scale(1)";

  const envelopeOpacity = isExpanding ? 0 : 1;

  return (
    <div className="relative z-20 flex flex-col items-center justify-center min-h-screen w-full px-4 py-10 overflow-hidden">
      <div className="w-full max-w-md sm:max-w-lg text-center">
        {/* Top auspicious header — fades out softly once opening begins */}
        <p
          className={`font-display text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#F3D999]/90 mb-8 transition-all duration-500 ${
            stage === "idle"
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-3"
          }`}
        >
          Shubho Bibaho &bull; Reception Invitation
        </p>

        {/* Envelope Stage — all layers share the exact same inset-0 coordinate space */}
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label="Open Tirtharaj and Deeplina wedding reception invitation"
          className={`relative mx-auto w-full aspect-[4/3] sm:aspect-[16/11] select-none focus:outline-none transition-transform duration-300 ${
            stage === "idle"
              ? "cursor-pointer group hover:scale-[1.015]"
              : "cursor-default pointer-events-none"
          }`}
        >
          {/* 1. BACK INTERIOR WALL OF ENVELOPE (z-10) */}
          <div
            className="absolute inset-0 z-10 rounded-b-2xl rounded-t-[2px] shadow-[0_32px_90px_rgba(0,0,0,0.72)] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: envelopeTransform,
              opacity: envelopeOpacity,
              background:
                "linear-gradient(180deg, #32030B 0%, #4A0612 45%, #37040C 100%)",
            }}
          >
            {/* Subtle interior shadow at top crease for real hollow depth */}
            <div
              className="absolute inset-x-0 top-0 h-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 100%)",
              }}
            />
            <MandalaWatermark className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 text-[#F3D999] opacity-[0.09]" />
          </div>

          {/* 2. TOP TRIANGULAR FLAP WRAPPER (same inset-0 box so hinge stays pixel-locked!) */}
          {/* z-40 while closed/opening, drops to z-15 once open so the card slides cleanly IN FRONT of it */}
          <div
            className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
            style={{
              zIndex: isCardRising ? 15 : 40,
              transform: envelopeTransform,
              opacity: envelopeOpacity,
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-[56%]"
              style={{ perspective: "1300px" }}
            >
              <div
                className="preserve-3d relative w-full h-full origin-top transition-transform duration-750 ease-[cubic-bezier(0.4,0,0.2,1)]"
                style={{
                  transform: isFlapOpen ? "rotateX(180deg)" : "rotateX(0deg)",
                }}
              >
                {/* Exterior Front Face of Flap (visible when closed) */}
                <div
                  className="backface-hidden absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(180deg, #981A2E 0%, #740F20 62%, #590815 100%)",
                  }}
                >
                  {/* Soft crease highlight along top fold + gold V-trim */}
                  <svg
                    viewBox="0 0 400 200"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="1"
                      x2="400"
                      y2="1"
                      stroke="#E5C16B"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                    />
                    <polyline
                      points="1,0 200,197 399,0"
                      fill="none"
                      stroke="url(#flapGoldEdge)"
                      strokeWidth="2.4"
                    />
                    <defs>
                      <linearGradient
                        id="flapGoldEdge"
                        x1="0"
                        y1="0"
                        x2="400"
                        y2="0"
                      >
                        <stop stopColor="#8C6218" />
                        <stop offset="0.5" stopColor="#F6E1A4" />
                        <stop offset="1" stopColor="#8C6218" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Kalash emblem on closed flap */}
                  <div className="absolute top-3.5 left-1/2 -translate-x-1/2 opacity-90">
                    <KalashCrest className="w-11 h-8" />
                  </div>
                </div>

                {/* Interior Back Face of Flap (visible once folded open upward!) */}
                {/* rotateY(180deg) flips the facing direction without inverting the triangle vertically */}
                <div
                  className="backface-hidden absolute inset-0"
                  style={{
                    transform: "rotateY(180deg)",
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    background:
                      "linear-gradient(180deg, #3A040D 0%, #580816 55%, #730E1F 100%)",
                  }}
                >
                  <svg
                    viewBox="0 0 400 200"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full opacity-55"
                    aria-hidden="true"
                  >
                    <polyline
                      points="10,4 200,190 390,4"
                      fill="none"
                      stroke="#E5C16B"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* 3. REALISTIC INVITATION CARD TUCKED INSIDE ENVELOPE (z-20 -> z-50) */}
          {/* Narrower inset-x-6 sm:inset-x-8 so it visibly clears the envelope sides as it slides out! */}
          <div
            className="absolute inset-x-6 sm:inset-x-8 top-4 bottom-3 transition-all ease-[cubic-bezier(0.25,0.85,0.25,1)]"
            style={{
              zIndex: isExpanding ? 50 : 20,
              transitionDuration: isExpanding ? "680ms" : "980ms",
              transform: isExpanding
                ? "translate3d(0, -6%, 0) scale(1.12)"
                : isCardRising
                ? "translate3d(0, -54%, 0) scale(1)"
                : "translate3d(0, 6%, 0) scale(0.96)",
              opacity: isExpanding ? 0.98 : 1,
            }}
          >
            <div className="royal-card-surface relative w-full h-full rounded-2xl border border-[#C89B3C] p-3.5 sm:p-5 flex flex-col items-center justify-start overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.58)]">
              <div className="absolute inset-2 rounded-xl border border-[#C89B3C]/40 pointer-events-none" />
              <AlponaCorner className="absolute top-1.5 left-1.5 w-10 h-10 opacity-85" />
              <AlponaCorner
                className="absolute top-1.5 right-1.5 w-10 h-10 opacity-85"
                flipX
              />

              <KalashCrest className="w-9 h-7 mt-0.5" />
              <p className="font-display text-[8px] sm:text-[10px] tracking-[0.28em] uppercase text-[#7A0E1E] font-semibold mt-1">
                Shubho Reception Ceremony
              </p>

              {/* Couple thumbnail preview rising smoothly out of the envelope */}
              <div className="mt-2 w-18 h-22 sm:w-24 sm:h-28 royal-arch-frame p-1 bg-gradient-to-b from-[#D7AD52] via-[#F3D999] to-[#8C6218] shadow-md">
                <div className="w-full h-full royal-arch-frame overflow-hidden">
                  <img
                    src="/images/couple.jpg"
                    alt="Tirtharaj and Deeplina"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <p className="font-script text-2xl sm:text-4xl crimson-gold-text leading-tight mt-1.5">
                Tirtharaj &amp; Deeplina
              </p>
              <LotusDivider className="mt-0.5 scale-75" />
              <p className="font-display text-[8px] sm:text-[9px] tracking-[0.25em] text-[#7A0E1E] font-semibold mt-0.5">
                28 &bull; 01 &bull; 2027
              </p>
            </div>
          </div>

          {/* 4. FRONT POCKET OF ENVELOPE (z-30 — sits IN FRONT of the card, with NO top border!) */}
          <div
            className="absolute inset-0 z-30 rounded-b-2xl overflow-hidden pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: envelopeTransform,
              opacity: envelopeOpacity,
            }}
          >
            {/* Left side fold */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0, 51% 52%, 0 100%)",
                background:
                  "linear-gradient(120deg, #831426 0%, #630A18 70%, #4B0611 100%)",
              }}
            />
            {/* Right side fold */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(100% 0, 49% 52%, 100% 100%)",
                background:
                  "linear-gradient(240deg, #831426 0%, #630A18 70%, #4B0611 100%)",
              }}
            />
            {/* Bottom overlapping triangular pocket with realistic top-edge shadow */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 100%, 50% 44%, 100% 100%)",
                background:
                  "linear-gradient(180deg, #8F172A 0%, #6A0C1B 52%, #4E0612 100%)",
              }}
            />

            {/* Realistic fold crease shadows + fine gold V-piping (NO horizontal top line!) */}
            <svg
              viewBox="0 0 400 275"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {/* Subtle shadow along left & right inner pocket edges */}
              <line
                x1="0"
                y1="0"
                x2="200"
                y2="143"
                stroke="rgba(0,0,0,0.32)"
                strokeWidth="3"
              />
              <line
                x1="400"
                y1="0"
                x2="200"
                y2="143"
                stroke="rgba(0,0,0,0.32)"
                strokeWidth="3"
              />
              {/* Soft shadow cast by bottom triangular flap onto side folds */}
              <polyline
                points="0,275 200,120 400,275"
                fill="none"
                stroke="rgba(0,0,0,0.38)"
                strokeWidth="4"
              />
              {/* Gold foil trim along bottom V-seam */}
              <polyline
                points="0,275 200,122 400,275"
                fill="none"
                stroke="#E5C16B"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
            </svg>

            {/* Corner filigree on front pocket */}
            <AlponaCorner
              className="absolute bottom-2.5 left-2.5 w-14 h-14 opacity-75"
              flipY
            />
            <AlponaCorner
              className="absolute bottom-2.5 right-2.5 w-14 h-14 opacity-75"
              flipX
              flipY
            />

            {/* Gold embossed names on lower envelope front */}
            <div className="absolute inset-x-0 bottom-4 sm:bottom-5 px-4 text-center">
              <p className="font-script text-3xl sm:text-4xl gold-shimmer-text leading-tight">
                Tirtharaj &amp; Deeplina
              </p>
              <p className="font-display text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#F3D999]/80 mt-0.5">
                28 &bull; 01 &bull; 2027 &bull; Kalyani, Nadia
              </p>
            </div>

            {/* Outer gold border on LEFT, RIGHT, and BOTTOM ONLY — NO top border across the card! */}
            <div className="absolute inset-0 rounded-b-2xl border-x border-b border-[#D7AD52]/65" />
          </div>

          {/* 5. GOLDEN WAX SEAL (z-50 — sits on top of closed flap tip) */}
          <div className="absolute top-[53%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
            {/* Golden sparkle burst particles when unsealing */}
            {isFlapOpen &&
              BURST_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="animate-sparkle-burst absolute top-1/2 left-1/2 rounded-full bg-[#F8E5B0]"
                  style={
                    {
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      boxShadow: "0 0 10px 2px rgba(248,229,176,0.9)",
                      "--bx": p.bx,
                      "--by": p.by,
                    } as React.CSSProperties
                  }
                />
              ))}

            <div
              className={`w-22 h-22 sm:w-26 sm:h-26 rounded-full flex flex-col items-center justify-center border-2 border-[#F6E1A4] transition-all duration-350 ${
                isFlapOpen
                  ? "scale-125 opacity-0 -translate-y-3"
                  : "animate-seal-pulse group-hover:scale-110"
              }`}
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, #F8E5B0 0%, #CFA243 48%, #8F641A 100%)",
              }}
            >
              <div className="w-[84%] h-[84%] rounded-full border border-[#5A0815]/45 flex flex-col items-center justify-center">
                <span className="font-script text-2xl sm:text-3xl text-[#4E0713] leading-none pt-1">
                  T &amp; D
                </span>
                <span className="font-display text-[7px] sm:text-[8px] tracking-[0.22em] uppercase text-[#4E0713]/90 mt-0.5 font-semibold">
                  Open
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action below envelope */}
        <div
          className={`mt-8 transition-all duration-500 ${
            stage === "idle"
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={handleOpen}
            className="font-display inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm tracking-[0.22em] uppercase font-semibold text-[#3C050E] bg-gradient-to-r from-[#D9AE56] via-[#F5DF9F] to-[#C89B3C] shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_38px_rgba(243,217,153,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <span>Tap to Open Invitation</span>
          </button>
          <p className="font-serif-body italic text-sm text-[#F3D999]/75 mt-3">
            Mr. Tarun Bhadra &amp; Mrs. Shyamali Bhadra invite you
          </p>
        </div>
      </div>
    </div>
  );
}
