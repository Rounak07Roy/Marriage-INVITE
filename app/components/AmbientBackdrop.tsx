"use client";

import React from "react";
import { MandalaWatermark } from "./Ornaments";

const PETALS = [
  { left: "4%", size: 12, duration: "15s", delay: "0s", drift: "38px", color: "#E9A44C" },
  { left: "12%", size: 10, duration: "19s", delay: "3.2s", drift: "-30px", color: "#D94B5B" },
  { left: "21%", size: 14, duration: "16.5s", delay: "6.4s", drift: "44px", color: "#F3D999" },
  { left: "32%", size: 9, duration: "18s", delay: "1.8s", drift: "-26px", color: "#E9A44C" },
  { left: "44%", size: 13, duration: "21s", delay: "8.5s", drift: "52px", color: "#C93446" },
  { left: "58%", size: 11, duration: "15.8s", delay: "4.1s", drift: "-36px", color: "#F3D999" },
  { left: "69%", size: 14, duration: "17.4s", delay: "0.9s", drift: "30px", color: "#E9A44C" },
  { left: "79%", size: 10, duration: "20s", delay: "5.7s", drift: "-42px", color: "#D94B5B" },
  { left: "88%", size: 12, duration: "16s", delay: "2.6s", drift: "28px", color: "#F3D999" },
  { left: "95%", size: 11, duration: "18.6s", delay: "7.3s", drift: "-34px", color: "#E9A44C" },
];

const SPARKLES = [
  { top: "9%", left: "10%", size: 5, duration: "3.2s", delay: "0.2s" },
  { top: "18%", left: "86%", size: 6, duration: "4.1s", delay: "1.1s" },
  { top: "30%", left: "6%", size: 4, duration: "3.6s", delay: "2.0s" },
  { top: "46%", left: "93%", size: 5, duration: "3.8s", delay: "0.6s" },
  { top: "64%", left: "8%", size: 6, duration: "4.4s", delay: "1.7s" },
  { top: "77%", left: "89%", size: 4, duration: "3.3s", delay: "2.5s" },
  { top: "88%", left: "15%", size: 5, duration: "3.9s", delay: "0.9s" },
  { top: "12%", left: "52%", size: 4, duration: "4.2s", delay: "1.5s" },
  { top: "92%", left: "72%", size: 5, duration: "3.5s", delay: "2.8s" },
];

export function AmbientBackdrop() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Subtle radial glow behind card */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-[920px] h-[92vw] max-h-[920px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(243,217,153,0.38) 0%, rgba(200,155,60,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Slowly spinning ornate mandala watermarks in corners */}
      <MandalaWatermark className="animate-slow-spin absolute -top-28 -left-28 w-72 h-72 sm:w-96 sm:h-96 text-[#F3D999] opacity-[0.09]" />
      <MandalaWatermark className="animate-slow-spin absolute -bottom-32 -right-32 w-80 h-80 sm:w-[26rem] sm:h-[26rem] text-[#F3D999] opacity-[0.09]" />

      {/* Twinkling golden sparkles */}
      {SPARKLES.map((s, idx) => (
        <span
          key={`sparkle-${idx}`}
          className="animate-sparkle absolute rounded-full bg-[#F6E1A4]"
          style={
            {
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              boxShadow: "0 0 12px 2px rgba(246, 225, 164, 0.75)",
              "--duration": s.duration,
              "--delay": s.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Drifting marigold & rose petals */}
      {PETALS.map((p, idx) => (
        <span
          key={`petal-${idx}`}
          className="animate-petal absolute -top-6 block"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.35}px`,
              background: `radial-gradient(circle at 30% 30%, ${p.color}, rgba(122, 14, 30, 0.75))`,
              borderRadius: "75% 25% 70% 30% / 65% 35% 65% 35%",
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.25))",
              "--duration": p.duration,
              "--delay": p.delay,
              "--drift-x": p.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
