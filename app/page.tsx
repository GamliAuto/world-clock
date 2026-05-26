"use client";

import { useEffect, useState } from "react";

const ZONES = [
  { city: "London",        tz: "Europe/London" },
  { city: "Paris",         tz: "Europe/Paris" },
  { city: "Cairo",         tz: "Africa/Cairo" },
  { city: "Dubai",         tz: "Asia/Dubai" },
  { city: "Karachi",       tz: "Asia/Karachi" },
  { city: "Dhaka",         tz: "Asia/Dhaka" },
  { city: "Bangkok",       tz: "Asia/Bangkok" },
  { city: "Singapore",     tz: "Asia/Singapore" },
  { city: "Tokyo",         tz: "Asia/Tokyo" },
  { city: "Sydney",        tz: "Australia/Sydney" },
  { city: "Auckland",      tz: "Pacific/Auckland" },
  { city: "Honolulu",      tz: "Pacific/Honolulu" },
  { city: "Anchorage",     tz: "America/Anchorage" },
  { city: "Los Angeles",   tz: "America/Los_Angeles" },
  { city: "Denver",        tz: "America/Denver" },
  { city: "Chicago",       tz: "America/Chicago" },
  { city: "New York",      tz: "America/New_York" },
  { city: "São Paulo",     tz: "America/Sao_Paulo" },
  { city: "Reykjavik",     tz: "Atlantic/Reykjavik" },
  { city: "Nuuk",          tz: "America/Nuuk" },
  { city: "Azores",        tz: "Atlantic/Azores" },
  { city: "Kabul",         tz: "Asia/Kabul" },
  { city: "Colombo",       tz: "Asia/Colombo" },
  { city: "Yangon",        tz: "Asia/Yangon" },
  { city: "Kathmandu",     tz: "Asia/Kathmandu" },
  { city: "Tehran",        tz: "Asia/Tehran" },
  { city: "Moscow",        tz: "Europe/Moscow" },
  { city: "Nairobi",       tz: "Africa/Nairobi" },
  { city: "Novosibirsk",   tz: "Asia/Novosibirsk" },
  { city: "Vladivostok",   tz: "Asia/Vladivostok" },
];

function formatTime(tz: string, now: Date) {
  return now.toLocaleTimeString("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function formatOffset(tz: string, now: Date) {
  const s = now.toLocaleString("en-GB", { timeZone: tz, timeZoneName: "shortOffset" });
  const match = s.match(/GMT[+-]\d+(?::\d+)?|GMT/);
  return match ? match[0] : "";
}

function AnalogClock({ tz, now }: { tz: string; now: Date }) {
  const parts = now
    .toLocaleString("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    .split(":");

  const h = parseInt(parts[0]) % 12;
  const m = parseInt(parts[1]);
  const s = parseInt(parts[2]);

  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hrDeg = h * 30 + m * 0.5;

  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto">
      <circle cx="50" cy="50" r="48" fill="#1e293b" stroke="#334155" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 50 + 40 * Math.sin(angle);
        const y1 = 50 - 40 * Math.cos(angle);
        const x2 = 50 + 44 * Math.sin(angle);
        const y2 = 50 - 44 * Math.cos(angle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748b" strokeWidth="2" />;
      })}
      <line
        x1="50" y1="50"
        x2={50 + 26 * Math.sin((hrDeg * Math.PI) / 180)}
        y2={50 - 26 * Math.cos((hrDeg * Math.PI) / 180)}
        stroke="white" strokeWidth="3" strokeLinecap="round"
      />
      <line
        x1="50" y1="50"
        x2={50 + 36 * Math.sin((minDeg * Math.PI) / 180)}
        y2={50 - 36 * Math.cos((minDeg * Math.PI) / 180)}
        stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"
      />
      <line
        x1="50" y1="50"
        x2={50 + 38 * Math.sin((secDeg * Math.PI) / 180)}
        y2={50 - 38 * Math.cos((secDeg * Math.PI) / 180)}
        stroke="#f97316" strokeWidth="1" strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="3" fill="#f97316" />
    </svg>
  );
}

export default function Home() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  return (
    <main className="min-h-screen bg-slate-900 text-white px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-2 tracking-tight">World Clock</h1>
      <p className="text-slate-400 text-center text-sm mb-10">Major cities across every timezone</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 max-w-screen-2xl mx-auto">
        {ZONES.map(({ city, tz }) => (
          <div
            key={tz}
            className="bg-slate-800 rounded-2xl p-4 flex flex-col items-center gap-3 border border-slate-700 hover:border-slate-500 transition-colors"
          >
            <AnalogClock tz={tz} now={now} />
            <div className="text-center">
              <div className="font-mono text-lg font-semibold tabular-nums">
                {formatTime(tz, now)}
              </div>
              <div className="text-slate-300 text-sm font-medium mt-0.5">{city}</div>
              <div className="text-slate-500 text-xs mt-0.5">{formatOffset(tz, now)}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
