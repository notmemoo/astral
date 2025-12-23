"use client";

import { useState } from "react";

const zodiacSigns = [
  { symbol: "♈", name: "Aries", dates: "Mar 21 – Apr 19" },
  { symbol: "♉", name: "Taurus", dates: "Apr 20 – May 20" },
  { symbol: "♊", name: "Gemini", dates: "May 21 – Jun 20" },
  { symbol: "♋", name: "Cancer", dates: "Jun 21 – Jul 22" },
  { symbol: "♌", name: "Leo", dates: "Jul 23 – Aug 22" },
  { symbol: "♍", name: "Virgo", dates: "Aug 23 – Sep 22" },
  { symbol: "♎", name: "Libra", dates: "Sep 23 – Oct 22" },
  { symbol: "♏", name: "Scorpio", dates: "Oct 23 – Nov 21" },
  { symbol: "♐", name: "Sagittarius", dates: "Nov 22 – Dec 21" },
  { symbol: "♑", name: "Capricorn", dates: "Dec 22 – Jan 19" },
  { symbol: "♒", name: "Aquarius", dates: "Jan 20 – Feb 18" },
  { symbol: "♓", name: "Pisces", dates: "Feb 19 – Mar 20" },
];

export default function ZodiacSelector() {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const activeSign = hovered !== null ? hovered : selected;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Label */}
      <p className="text-xs tracking-widest uppercase text-ivory-500 text-center mb-6">
        Select your sun sign
      </p>

      {/* Zodiac wheel */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {zodiacSigns.map((sign, index) => (
          <button
            key={sign.name}
            onClick={() => setSelected(index)}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className={`
              w-12 h-12 rounded-full border transition-all duration-500
              flex items-center justify-center text-xl
              ${
                activeSign === index
                  ? "border-accent-gold text-accent-gold scale-110 bg-accent-gold/10"
                  : "border-ivory-500/20 text-ivory-500 hover:border-ivory-500/40 hover:text-ivory-300"
              }
            `}
            aria-label={sign.name}
          >
            {sign.symbol}
          </button>
        ))}
      </div>

      {/* Selected sign info */}
      <div className="h-16 flex flex-col items-center justify-center">
        {activeSign !== null && (
          <div className="text-center animate-fade-in">
            <p className="font-display text-2xl text-ivory-100 mb-1">
              {zodiacSigns[activeSign].name}
            </p>
            <p className="text-xs text-ivory-500 tracking-wide">
              {zodiacSigns[activeSign].dates}
            </p>
          </div>
        )}
        {activeSign === null && (
          <p className="text-sm text-ivory-600 italic">
            Your sun sign is just the beginning...
          </p>
        )}
      </div>
    </div>
  );
}

