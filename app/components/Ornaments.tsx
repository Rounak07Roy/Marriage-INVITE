"use client";

import React from "react";

export function AlponaCorner({
  className = "",
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      aria-hidden="true"
    >
      {/* Outer royal corner lines */}
      <path
        d="M6 104V14C6 9.58172 9.58172 6 14 6H104"
        stroke="url(#goldStroke)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 96V20C14 16.6863 16.6863 14 20 14H96"
        stroke="url(#goldStroke)"
        strokeWidth="0.9"
        strokeDasharray="3 3"
        opacity="0.85"
      />
      {/* Traditional Bengali Kalka / Lotus swirl */}
      <path
        d="M16 58C16 36 36 16 58 16C45 22 38 32 36 46C34 36 27 29 18 27C25 36 25 46 16 58Z"
        fill="url(#goldFill)"
        fillOpacity="0.22"
        stroke="url(#goldStroke)"
        strokeWidth="1.1"
      />
      <path
        d="M22 22C34 22 42 30 42 42C30 42 22 34 22 22Z"
        fill="#7A0E1E"
        fillOpacity="0.16"
        stroke="url(#goldStroke)"
        strokeWidth="1"
      />
      {/* Alpona dots */}
      <circle cx="24" cy="24" r="2.2" fill="#C89B3C" />
      <circle cx="48" cy="24" r="1.6" fill="#C89B3C" />
      <circle cx="24" cy="48" r="1.6" fill="#C89B3C" />
      <circle cx="68" cy="14" r="1.5" fill="#7A0E1E" fillOpacity="0.65" />
      <circle cx="14" cy="68" r="1.5" fill="#7A0E1E" fillOpacity="0.65" />
      <circle cx="82" cy="14" r="1.2" fill="#C89B3C" />
      <circle cx="14" cy="82" r="1.2" fill="#C89B3C" />
      <defs>
        <linearGradient
          id="goldStroke"
          x1="6"
          y1="6"
          x2="104"
          y2="104"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#8C6218" />
          <stop offset="0.5" stopColor="#D7AD52" />
          <stop offset="1" stopColor="#8C6218" />
        </linearGradient>
        <linearGradient
          id="goldFill"
          x1="16"
          y1="16"
          x2="58"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F3D999" />
          <stop offset="1" stopColor="#C89B3C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MandalaWatermark({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="160"
        cy="160"
        r="146"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="4 4"
      />
      <circle cx="160" cy="160" r="132" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="160" cy="160" r="92" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="160" cy="160" r="52" stroke="currentColor" strokeWidth="0.8" />
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 160 160)`}>
          <path
            d="M160 22C170 46 172 72 160 92C148 72 150 46 160 22Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <circle cx="160" cy="14" r="2.2" fill="currentColor" />
        </g>
      ))}
      {innerPetals.map((angle) => (
        <g key={`in-${angle}`} transform={`rotate(${angle} 160 160)`}>
          <path
            d="M160 72C174 96 174 128 160 152C146 128 146 96 160 72Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
        </g>
      ))}
      <circle cx="160" cy="160" r="16" stroke="currentColor" strokeWidth="1" />
      <circle cx="160" cy="160" r="6" fill="currentColor" />
    </svg>
  );
}

export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#C89B3C] to-[#8C6218]" />
      <svg
        viewBox="0 0 64 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-6 text-[#C89B3C] shrink-0"
      >
        <path
          d="M32 3C36 10 38 16 32 23C26 16 28 10 32 3Z"
          fill="#7A0E1E"
          fillOpacity="0.85"
          stroke="#C89B3C"
          strokeWidth="1.2"
        />
        <path
          d="M32 22C24 19 18 14 14 8C21 9 27 13 32 22Z"
          fill="#C89B3C"
          fillOpacity="0.35"
          stroke="#C89B3C"
          strokeWidth="1.1"
        />
        <path
          d="M32 22C40 19 46 14 50 8C43 9 37 13 32 22Z"
          fill="#C89B3C"
          fillOpacity="0.35"
          stroke="#C89B3C"
          strokeWidth="1.1"
        />
        <path
          d="M32 23C21 24 12 22 5 17C14 16 22 18 32 23Z"
          stroke="#C89B3C"
          strokeWidth="1"
        />
        <path
          d="M32 23C43 24 52 22 59 17C50 16 42 18 32 23Z"
          stroke="#C89B3C"
          strokeWidth="1"
        />
        <circle cx="32" cy="14" r="1.8" fill="#F3D999" />
      </svg>
      <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#C89B3C] to-[#8C6218]" />
    </div>
  );
}

export function KalashCrest({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mango leaves fanning out */}
      <path
        d="M40 24C34 15 26 11 18 12C23 19 30 23 40 24Z"
        fill="#C89B3C"
        fillOpacity="0.45"
        stroke="#8C6218"
        strokeWidth="1"
      />
      <path
        d="M40 24C46 15 54 11 62 12C57 19 50 23 40 24Z"
        fill="#C89B3C"
        fillOpacity="0.45"
        stroke="#8C6218"
        strokeWidth="1"
      />
      <path
        d="M40 22C34 12 31 6 33 3C37 8 40 14 40 22Z"
        fill="#C89B3C"
        fillOpacity="0.55"
        stroke="#8C6218"
        strokeWidth="1"
      />
      <path
        d="M40 22C46 12 49 6 47 3C43 8 40 14 40 22Z"
        fill="#C89B3C"
        fillOpacity="0.55"
        stroke="#8C6218"
        strokeWidth="1"
      />
      {/* Coconut */}
      <ellipse
        cx="40"
        cy="17"
        rx="6.5"
        ry="8"
        fill="#7A0E1E"
        stroke="#C89B3C"
        strokeWidth="1.2"
      />
      {/* Sacred Pot (Mangal Ghat / Kalash) */}
      <path
        d="M31 24H49L46.5 29C52 32 54 38 51.5 44C49.5 48.5 45 51 40 51C35 51 30.5 48.5 28.5 44C26 38 28 32 33.5 29L31 24Z"
        fill="url(#kalashGold)"
        stroke="#8C6218"
        strokeWidth="1.3"
      />
      <path
        d="M31.5 36.5C35.5 39 44.5 39 48.5 36.5"
        stroke="#7A0E1E"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="40" cy="42.5" r="2" fill="#7A0E1E" />
      {/* Base */}
      <path
        d="M32 51.5H48"
        stroke="#8C6218"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="kalashGold"
          x1="28"
          y1="24"
          x2="52"
          y2="51"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F3D999" />
          <stop offset="0.5" stopColor="#D7AD52" />
          <stop offset="1" stopColor="#A67822" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function InterlockingRings({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="24"
        cy="22"
        r="12"
        stroke="#C89B3C"
        strokeWidth="2.2"
      />
      <circle
        cx="40"
        cy="22"
        r="12"
        stroke="#7A0E1E"
        strokeWidth="2.2"
      />
      {/* Diamond sparkle on top */}
      <path
        d="M32 4L34.2 8.8L39 11L34.2 13.2L32 18L29.8 13.2L25 11L29.8 8.8L32 4Z"
        fill="#D7AD52"
      />
    </svg>
  );
}

/* Crisp inline UI icons */
export function MapPinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function CalendarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

export function ExternalLinkIcon({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  );
}

export function ChevronLeftIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function DownloadIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}
