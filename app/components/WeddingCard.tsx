"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CountdownTimer } from "./CountdownTimer";
import {
  AlponaCorner,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  InterlockingRings,
  KalashCrest,
  LotusDivider,
  MandalaWatermark,
  MapPinIcon,
  PhoneIcon,
} from "./Ornaments";

const PAGES = [
  { id: "cover", label: "Cover" },
  { id: "invitation", label: "Invitation" },
  { id: "couple", label: "Bride & Groom" },
  { id: "countdown", label: "Save the Date" },
  { id: "venue", label: "Venue & Map" },
] as const;

const VENUE_ADDRESS = "A-2/111, A-Block, Kalyani, Nadia";
const VENUE_LANDMARK = "A-2 Land Registry Office";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${VENUE_ADDRESS}, Near ${VENUE_LANDMARK}, West Bengal`
)}`;

const CONTACTS = [
  { display: "9433118165", href: "tel:+919433118165" },
  { display: "9748225543", href: "tel:+919748225543" },
  { display: "9231578540", href: "tel:+919231578540" },
];

interface LightboxState {
  src: string;
  alt: string;
  caption?: string;
}

export function WeddingCard() {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<"initial" | "next" | "prev">("initial");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goToPage = useCallback(
    (target: number) => {
      if (target < 0 || target >= PAGES.length || target === page) return;
      setDirection(target > page ? "next" : "prev");
      setPage(target);
    },
    [page]
  );

  const handleNext = useCallback(() => {
    if (page < PAGES.length - 1) {
      setDirection("next");
      setPage((p) => p + 1);
    }
  }, [page]);

  const handlePrev = useCallback(() => {
    if (page > 0) {
      setDirection("prev");
      setPage((p) => p - 1);
    }
  }, [page]);

  // Scroll smoothly to the top whenever the page changes (great for mobile)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev, lightbox]);

  // Touch swipe navigation for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-6 py-5 sm:py-8">
      {/* Top Royal Navigation Pills */}
      <nav
        aria-label="Invitation pages"
        className="w-full max-w-2xl mb-4 flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap"
      >
        {PAGES.map((item, idx) => {
          const active = idx === page;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goToPage(idx)}
              className={`font-sans-clean text-[10px] sm:text-xs tracking-[0.12em] uppercase px-3 sm:px-4 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-[#D7AD52] via-[#F3D999] to-[#C89B3C] text-[#3C050E] font-semibold border-[#F6E1A4] shadow-[0_6px_18px_rgba(0,0,0,0.35)] scale-105"
                  : "bg-[#430610]/70 text-[#F3D999]/85 border-[#C89B3C]/35 hover:border-[#F3D999]/75 hover:text-[#FBF5E9]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Main Interactive Digital Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-2xl"
      >
        <article
          key={page}
          className={`royal-card-surface relative w-full min-h-[600px] sm:min-h-[640px] rounded-[24px] overflow-hidden flex flex-col justify-between p-6 sm:p-10 md:p-12 ${
            direction === "initial"
              ? "animate-card-enter"
              : direction === "next"
              ? "animate-page-next"
              : "animate-page-prev"
          }`}
        >
          {/* Subtle paper grain */}
          <div
            className="paper-grain absolute inset-0 opacity-45 pointer-events-none"
            aria-hidden="true"
          />

          {/* Subtle center mandala watermark */}
          <MandalaWatermark className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] text-[#C89B3C] opacity-[0.08] pointer-events-none" />

          {/* Ornate Bengali Alpona Corners */}
          <AlponaCorner className="absolute top-2.5 left-2.5 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none" />
          <AlponaCorner
            className="absolute top-2.5 right-2.5 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none"
            flipX
          />
          <AlponaCorner
            className="absolute bottom-2.5 left-2.5 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none"
            flipY
          />
          <AlponaCorner
            className="absolute bottom-2.5 right-2.5 w-16 h-16 sm:w-20 sm:h-20 pointer-events-none"
            flipX
            flipY
          />

          {/* Inner double gold hairline frame */}
          <div
            className="absolute inset-4 sm:inset-5 rounded-[16px] border border-[#C89B3C]/35 pointer-events-none"
            aria-hidden="true"
          />

          {/* ================= PAGE CONTENT ================= */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-2">
            {/* ---------- PAGE 1: ROYAL COVER ---------- */}
            {page === 0 && (
              <div className="w-full flex flex-col items-center">
                <div className="reveal-1 flex flex-col items-center">
                  <KalashCrest className="w-14 h-10 mb-1.5" />
                  <p className="font-display text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#7A0E1E] font-semibold">
                    Shubho Reception Ceremony
                  </p>
                </div>

                {/* Royal Jharokha Arch Couple Portrait */}
                <div className="reveal-2 my-5 relative">
                  <div className="absolute -inset-2 royal-arch-frame bg-gradient-to-b from-[#E5C16B]/55 via-[#C89B3C]/30 to-[#7A0E1E]/25 blur-[2px]" />
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: "/images/couple.jpg",
                        alt: "Tirtharaj and Deeplina",
                        caption: "Tirtharaj & Deeplina",
                      })
                    }
                    className="group relative block w-48 h-60 sm:w-56 sm:h-68 royal-arch-frame p-1.5 bg-gradient-to-b from-[#D7AD52] via-[#F3D999] to-[#8C6218] shadow-[0_18px_40px_rgba(90,8,21,0.28)] cursor-pointer focus:outline-none"
                    aria-label="View couple photo full size"
                  >
                    <div className="w-full h-full royal-arch-frame overflow-hidden bg-[#2A1215]">
                      <img
                        src="/images/couple.jpg"
                        alt="Tirtharaj and Deeplina"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </button>
                </div>

                {/* Couple Names */}
                <div className="reveal-3">
                  <h1 className="font-script text-5xl sm:text-6xl md:text-7xl crimson-gold-text leading-[1.05] py-1">
                    Tirtharaj{" "}
                    <span className="text-[#C89B3C] text-4xl sm:text-5xl mx-1">
                      &amp;
                    </span>{" "}
                    Deeplina
                  </h1>
                </div>

                <LotusDivider className="my-3.5 reveal-4" />

                {/* Date Banner */}
                <div className="reveal-5 flex flex-col items-center">
                  <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#7A0E1E] text-[#FBF5E9] border border-[#D7AD52] shadow-md">
                    <span className="font-display text-xs sm:text-sm tracking-[0.26em] font-semibold">
                      28 &bull; 01 &bull; 2027
                    </span>
                  </div>
                  <p className="font-serif-body italic text-base sm:text-lg text-[#5C3A3E] mt-2.5">
                    Thursday, 28 January 2027 &bull; Kalyani, Nadia
                  </p>
                </div>
              </div>
            )}

            {/* ---------- PAGE 2: FORMAL INVITATION ---------- */}
            {page === 1 && (
              <div className="w-full max-w-lg mx-auto flex flex-col items-center px-1 sm:px-3">
                <div className="reveal-1 flex flex-col items-center">
                  <p className="font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#8C6218] font-semibold">
                    With Blessings of the Almighty
                  </p>
                  <LotusDivider className="mt-2.5 mb-5" />
                </div>

                <div className="reveal-2">
                  <h2 className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-[#6E0D1D] tracking-[0.06em] leading-snug">
                    Mr. Tarun Bhadra &amp; Mrs. Shyamali Bhadra
                  </h2>
                </div>

                <p className="reveal-3 font-serif-body italic text-lg sm:text-xl text-[#3E1F23] leading-relaxed mt-4 max-w-md">
                  Cordially request the honour of your gracious presence and
                  blessings on the auspicious occasion of the{" "}
                  <span className="not-italic font-semibold text-[#7A0E1E]">
                    Reception Ceremony
                  </span>{" "}
                  of their beloved son
                </p>

                {/* Highlighted Couple Names */}
                <div className="reveal-4 my-6 py-4 px-6 w-full rounded-2xl bg-[#7A0E1E]/[0.045] border border-[#C89B3C]/40">
                  <p className="font-script text-5xl sm:text-6xl crimson-gold-text leading-tight">
                    Tirtharaj
                  </p>
                  <p className="font-serif-body italic text-lg sm:text-xl text-[#8C6218] my-0.5">
                    with
                  </p>
                  <p className="font-script text-5xl sm:text-6xl crimson-gold-text leading-tight">
                    Deeplina
                  </p>
                </div>

                <div className="reveal-5">
                  <p className="font-serif-body text-base sm:text-lg text-[#5C3A3E]">
                    Daughter of
                  </p>
                  <p className="font-display text-base sm:text-lg font-semibold text-[#6E0D1D] tracking-[0.05em] mt-1">
                    Mr. Debkumar Pal &amp; Mrs. Dipika Pal
                  </p>
                  <LotusDivider className="mt-5" />
                </div>
              </div>
            )}

            {/* ---------- PAGE 3: THE GROOM & THE BRIDE ---------- */}
            {page === 2 && (
              <div className="w-full flex flex-col items-center">
                <div className="reveal-1">
                  <p className="font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#8C6218] font-semibold">
                    Two Hearts, One Forever
                  </p>
                  <h2 className="font-script text-4xl sm:text-5xl text-[#7A0E1E] mt-1">
                    The Groom &amp; The Bride
                  </h2>
                  <LotusDivider className="my-3" />
                </div>

                {/* Portraits Grid */}
                <div className="reveal-2 w-full grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-5 sm:gap-3 mt-2 max-w-xl">
                  {/* Groom Card */}
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: "/images/groom.jpg",
                          alt: "Tirtharaj — The Groom",
                          caption:
                            "Tirtharaj • Son of Mr. Tarun Bhadra & Mrs. Shyamali Bhadra",
                        })
                      }
                      className="group relative w-40 h-52 sm:w-44 sm:h-56 royal-arch-frame p-1.5 bg-gradient-to-b from-[#D7AD52] via-[#F3D999] to-[#8C6218] shadow-[0_14px_30px_rgba(90,8,21,0.24)] cursor-pointer focus:outline-none"
                      aria-label="View Tirtharaj's photo full size"
                    >
                      <div className="w-full h-full royal-arch-frame overflow-hidden bg-[#2A1215]">
                        <img
                          src="/images/groom.jpg"
                          alt="Tirtharaj — The Groom"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </button>
                    <span className="mt-3 font-display text-[10px] tracking-[0.26em] uppercase text-[#8C6218] font-semibold">
                      The Groom
                    </span>
                    <h3 className="font-script text-4xl text-[#7A0E1E] leading-tight mt-0.5">
                      Tirtharaj
                    </h3>
                    <p className="font-serif-body text-sm text-[#5C3A3E] leading-snug max-w-[200px]">
                      Son of Mr. Tarun Bhadra &amp; Mrs. Shyamali Bhadra
                    </p>
                  </div>

                  {/* Center Interlocking Rings */}
                  <div className="flex flex-col items-center justify-center my-0 sm:my-0">
                    <div className="animate-gentle-float">
                      <InterlockingRings className="w-14 h-9" />
                    </div>
                  </div>

                  {/* Bride Card */}
                  <div className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: "/images/bride.jpg",
                          alt: "Deeplina — The Bride",
                          caption:
                            "Deeplina • Daughter of Mr. Debkumar Pal & Mrs. Dipika Pal",
                        })
                      }
                      className="group relative w-40 h-52 sm:w-44 sm:h-56 royal-arch-frame p-1.5 bg-gradient-to-b from-[#D7AD52] via-[#F3D999] to-[#8C6218] shadow-[0_14px_30px_rgba(90,8,21,0.24)] cursor-pointer focus:outline-none"
                      aria-label="View Deeplina's photo full size"
                    >
                      <div className="w-full h-full royal-arch-frame overflow-hidden bg-[#2A1215]">
                        <img
                          src="/images/bride.jpg"
                          alt="Deeplina — The Bride"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </button>
                    <span className="mt-3 font-display text-[10px] tracking-[0.26em] uppercase text-[#8C6218] font-semibold">
                      The Bride
                    </span>
                    <h3 className="font-script text-4xl text-[#7A0E1E] leading-tight mt-0.5">
                      Deeplina
                    </h3>
                    <p className="font-serif-body text-sm text-[#5C3A3E] leading-snug max-w-[210px]">
                      Daughter of Mr. Debkumar Pal &amp; Mrs. Dipika Pal
                    </p>
                  </div>
                </div>

                <p className="reveal-4 font-serif-body italic text-base sm:text-lg text-[#5C3A3E] mt-5 max-w-md">
                  &ldquo;Two souls, one beautiful journey — united in love,
                  laughter, and timeless blessings.&rdquo;
                </p>
              </div>
            )}

            {/* ---------- PAGE 4: SAVE THE DATE & COUNTDOWN ---------- */}
            {page === 3 && (
              <div className="w-full max-w-lg mx-auto flex flex-col items-center">
                <div className="reveal-1 flex flex-col items-center">
                  <p className="font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#8C6218] font-semibold">
                    Mark Your Calendar
                  </p>
                  <h2 className="font-script text-4xl sm:text-5xl text-[#7A0E1E] mt-1">
                    Counting Down to the Celebration
                  </h2>
                  <LotusDivider className="my-3.5" />
                </div>

                {/* Date Showcase Card */}
                <div className="reveal-2 w-full rounded-2xl p-5 sm:p-6 bg-[#7A0E1E]/[0.05] border border-[#C89B3C]/50 mb-6">
                  <p className="font-display text-xs tracking-[0.26em] uppercase text-[#8C6218] font-semibold">
                    Reception Ceremony
                  </p>
                  <div className="mt-2.5 flex items-center justify-center gap-3 sm:gap-5">
                    <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-[#5C3A3E] border-y border-[#C89B3C]/60 py-1 px-2.5">
                      Thursday
                    </span>
                    <span className="font-display text-4xl sm:text-5xl font-bold text-[#7A0E1E] leading-none">
                      28
                    </span>
                    <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase text-[#5C3A3E] border-y border-[#C89B3C]/60 py-1 px-2.5">
                      Jan 2027
                    </span>
                  </div>
                  <p className="font-sans-clean text-xs tracking-[0.22em] text-[#7A0E1E]/80 mt-2.5 font-medium">
                    28 . 01 . 2027
                  </p>
                </div>

                {/* Live Countdown */}
                <div className="reveal-3 w-full">
                  <CountdownTimer />
                </div>

                {/* Small Couple Medallion */}
                <div className="reveal-4 mt-6 flex items-center gap-3 px-4 py-2 rounded-full bg-[#FBF5E9] border border-[#C89B3C]/45 shadow-sm">
                  <img
                    src="/images/couple.jpg"
                    alt="Tirtharaj & Deeplina"
                    className="w-10 h-10 rounded-full object-cover object-top border border-[#C89B3C]"
                  />
                  <span className="font-serif-body italic text-base text-[#5C3A3E]">
                    Your presence is our greatest gift
                  </span>
                </div>
              </div>
            )}

            {/* ---------- PAGE 5 (LAST PAGE): VENUE, CONTACTS & QR ---------- */}
            {page === 4 && (
              <div className="w-full max-w-lg mx-auto flex flex-col items-center">
                <div className="reveal-1">
                  <p className="font-display text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#8C6218] font-semibold">
                    Venue &amp; Directions
                  </p>
                  <h2 className="font-script text-4xl sm:text-5xl text-[#7A0E1E] mt-0.5">
                    Where We Celebrate
                  </h2>
                  <LotusDivider className="my-2.5" />
                </div>

                {/* Clickable Address Card */}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal-2 group w-full rounded-2xl p-4 sm:p-5 bg-[#7A0E1E]/[0.05] hover:bg-[#7A0E1E]/[0.09] border border-[#C89B3C]/55 hover:border-[#7A0E1E]/70 transition-all duration-300 shadow-sm hover:shadow-md text-center block"
                  aria-label="Open venue location in Google Maps"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#7A0E1E] text-[#F3D999] mb-2 shadow group-hover:scale-110 transition-transform">
                    <MapPinIcon className="w-5 h-5" />
                  </div>
                  <p className="font-display text-base sm:text-lg font-semibold text-[#6E0D1D] tracking-[0.03em] leading-snug">
                    {VENUE_ADDRESS}
                  </p>
                  <p className="font-serif-body text-base sm:text-lg text-[#4A252A] mt-1">
                    <span className="font-semibold text-[#8C6218]">
                      Landmark:
                    </span>{" "}
                    {VENUE_LANDMARK}
                  </p>
                  <span className="font-sans-clean inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#7A0E1E] mt-2.5 px-3 py-1 rounded-full bg-[#FBF5E9] border border-[#C89B3C]/60 group-hover:bg-[#7A0E1E] group-hover:text-[#FBF5E9] transition-colors">
                    <span>Tap to Open in Google Maps</span>
                    <ExternalLinkIcon className="w-3 h-3" />
                  </span>
                </a>

                {/* Small Location QR Code right below Location */}
                <div className="reveal-3 mt-4 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: "/images/location-qr.png",
                        alt: "Venue Location QR Code",
                        caption: "Scan for Venue Location — A-2/111, A-Block, Kalyani, Nadia",
                      })
                    }
                    className="group p-2 rounded-xl bg-white border-2 border-[#C89B3C] shadow-[0_8px_22px_rgba(90,8,21,0.16)] hover:scale-105 transition-transform cursor-pointer focus:outline-none"
                    aria-label="Enlarge location QR code"
                  >
                    <img
                      src="/images/location-qr.png"
                      alt="QR code for wedding venue map location"
                      className="w-24 h-24 sm:w-28 sm:h-28 object-contain block"
                    />
                  </button>
                  <p className="font-display text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#7A0E1E] font-semibold mt-2">
                    Scan for Location
                  </p>
                </div>

                {/* Clickable Contact Numbers */}
                <div className="reveal-4 mt-4 w-full">
                  <p className="font-display text-[10px] tracking-[0.26em] uppercase text-[#8C6218] font-semibold mb-2">
                    Contact Numbers
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {CONTACTS.map((c) => (
                      <a
                        key={c.display}
                        href={c.href}
                        className="font-sans-clean inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#7A0E1E] text-[#FBF5E9] border border-[#D7AD52]/60 hover:bg-[#5B0816] hover:scale-105 transition-all shadow-sm"
                      >
                        <PhoneIcon className="w-3.5 h-3.5 text-[#F3D999]" />
                        <span>{c.display}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Closing Blessing */}
                <p className="reveal-5 font-serif-body italic text-sm sm:text-base text-[#5C3A3E] mt-4">
                  With warm regards &mdash; Bhadra &amp; Pal Families
                </p>
              </div>
            )}
          </div>

          {/* ================= CARD FOOTER CONTROLS ================= */}
          <div className="relative z-10 pt-4 mt-2 border-t border-[#C89B3C]/30 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={page === 0}
              className={`font-sans-clean inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium tracking-wide border transition-all ${
                page === 0
                  ? "opacity-35 cursor-not-allowed border-[#C89B3C]/30 text-[#8C6218]"
                  : "cursor-pointer border-[#C89B3C] text-[#7A0E1E] bg-[#FBF5E9] hover:bg-[#7A0E1E] hover:text-[#FBF5E9]"
              }`}
            >
              <ChevronLeftIcon className="w-4 h-4" />
              <span>Prev</span>
            </button>

            {/* Progress Dots */}
            <div className="flex items-center gap-2" aria-label={`Page ${page + 1} of ${PAGES.length}`}>
              {PAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => goToPage(idx)}
                  aria-label={`Go to ${p.label}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === page
                      ? "w-7 bg-[#7A0E1E]"
                      : "w-2 bg-[#C89B3C]/55 hover:bg-[#C89B3C]"
                  }`}
                />
              ))}
            </div>

            {page < PAGES.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="font-sans-clean inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold tracking-wide bg-gradient-to-r from-[#7A0E1E] to-[#9A182D] text-[#FBF5E9] border border-[#D7AD52]/70 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Next</span>
                <ChevronRightIcon className="w-4 h-4 text-[#F3D999]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goToPage(0)}
                className="font-sans-clean inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-medium tracking-wide border border-[#C89B3C] text-[#7A0E1E] bg-[#FBF5E9] hover:bg-[#7A0E1E] hover:text-[#FBF5E9] transition-all cursor-pointer"
              >
                <span>Cover</span>
              </button>
            )}
          </div>
        </article>

        {/* Swipe / Keyboard hint */}
        <p className="font-sans-clean text-center text-[11px] text-[#F3D999]/65 mt-3 tracking-wide">
          Page {page + 1} of {PAGES.length} &bull; Swipe or tap Next to turn pages
        </p>
      </div>

      {/* ================= IMAGE / QR LIGHTBOX MODAL ================= */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          className="fixed inset-0 z-50 bg-[#1B0206]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-2xl p-3 bg-[#FBF5E9] border-2 border-[#D7AD52] shadow-2xl text-center"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-[#7A0E1E] text-[#FBF5E9] border border-[#F3D999] flex items-center justify-center font-sans-clean text-sm font-bold shadow-lg hover:scale-105 cursor-pointer"
            >
              ✕
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full max-h-[72vh] object-contain rounded-xl bg-white"
            />
            {lightbox.caption && (
              <p className="font-serif-body italic text-base text-[#5C3A3E] mt-2.5 px-2">
                {lightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
