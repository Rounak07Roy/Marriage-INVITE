"use client";

import React, { useEffect, useState } from "react";
import { CalendarIcon, DownloadIcon } from "./Ornaments";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

// Target: 28 January 2027, 00:00:00 IST (+05:30)
const TARGET_TIMESTAMP = new Date("2027-01-28T00:00:00+05:30").getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_TIMESTAMP - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft());
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleDownloadIcs = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Tirtharaj & Deeplina//Reception Invitation//EN",
      "BEGIN:VEVENT",
      "DTSTART;VALUE=DATE:20270128",
      "DTEND;VALUE=DATE:20270129",
      "SUMMARY:Reception Ceremony of Tirtharaj & Deeplina",
      "DESCRIPTION:Mr. Tarun Bhadra & Mrs. Shyamali Bhadra cordially request your gracious presence and blessings on the auspicious occasion of the Reception Ceremony of Tirtharaj with Deeplina (Daughter of Mr. Debkumar Pal & Mrs. Dipika Pal). Landmark: A-2 Land Registry Office. Contact: 9433118165 / 9748225543 / 9231578540.",
      "LOCATION:A-2/111, A-Block, Kalyani, Nadia (Near A-2 Land Registry Office)",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Tirtharaj-Deeplina-Reception-28-01-2027.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent("Reception Ceremony — Tirtharaj & Deeplina") +
    "&dates=20270128/20270129" +
    "&details=" +
    encodeURIComponent(
      "Mr. Tarun Bhadra & Mrs. Shyamali Bhadra cordially invite you to the Reception Ceremony of Tirtharaj with Deeplina. Landmark: A-2 Land Registry Office. Contact: 9433118165 / 9748225543 / 9231578540."
    ) +
    "&location=" +
    encodeURIComponent(
      "A-2/111, A-Block, Kalyani, Nadia, Near A-2 Land Registry Office"
    );

  const units = [
    { label: "Days", value: timeLeft ? String(timeLeft.days) : "--" },
    {
      label: "Hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
    },
    {
      label: "Minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
    },
    {
      label: "Seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
    },
  ];

  return (
    <div className="w-full">
      {timeLeft?.isPast ? (
        <div className="py-5 px-4 rounded-xl bg-[#7A0E1E]/10 border border-[#C89B3C]/50 text-center">
          <p className="font-script text-3xl text-[#7A0E1E]">
            The Auspicious Day Has Arrived!
          </p>
          <p className="font-serif-body text-base text-[#5C3A3E] mt-1">
            We are delighted to celebrate with you today.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
          {units.map((u, idx) => (
            <div
              key={u.label}
              className="relative rounded-xl py-3 sm:py-4 px-1.5 sm:px-2 text-center border border-[#D7AD52]/65 shadow-[0_10px_24px_rgba(90,8,21,0.18)] overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(160deg, #7E1123 0%, #5B0816 65%, #440510 100%)",
              }}
            >
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F3D999]/12 to-transparent pointer-events-none" />
              <div
                className={`font-display text-2xl sm:text-3xl font-semibold text-[#F6E1A4] tabular-nums leading-none ${
                  idx === 3 ? "transition-transform duration-300" : ""
                }`}
              >
                {u.value}
              </div>
              <div className="font-sans-clean text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#F3D999]/80 mt-2">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Save the Date buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans-clean inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium tracking-wide bg-[#7A0E1E] text-[#FBF5E9] border border-[#C89B3C]/60 shadow-md hover:bg-[#5E0A16] hover:scale-[1.03] active:scale-95 transition-all"
        >
          <CalendarIcon className="w-3.5 h-3.5 text-[#F3D999]" />
          <span>Add to Google Calendar</span>
        </a>
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="font-sans-clean inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium tracking-wide bg-[#FBF5E9] text-[#6E0D1D] border border-[#C89B3C] hover:bg-[#F3E5C8] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
        >
          <DownloadIcon className="w-3.5 h-3.5 text-[#8C6218]" />
          <span>Save Date (.ics)</span>
        </button>
      </div>
    </div>
  );
}
