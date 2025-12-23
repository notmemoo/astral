"use client";

import Link from "next/link";
import ZodiacSelector from "./ZodiacSelector";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 lg:px-12 pt-20 pb-12">
      {/* Subtle gradient accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-gold/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Overline with subtle animation */}
        <div className="overflow-hidden mb-8">
          <p 
            className="text-xs tracking-ultra uppercase text-ivory-500 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Precision Astrology for the Modern Era
          </p>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-8">
          <span className="block overflow-hidden">
            <span className="block animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              The cosmos doesn&apos;t
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              speak in <span className="italic text-accent-gold">generalities</span>
            </span>
          </span>
        </h1>

        {/* Divider */}
        <div 
          className="w-16 h-px bg-ivory-500/30 mx-auto mb-8 animate-fade-in" 
          style={{ animationDelay: "0.4s" }} 
        />

        {/* Subheadline - warmer, more personality */}
        <p 
          className="text-lg md:text-xl text-ivory-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light animate-fade-in-up" 
          style={{ animationDelay: "0.5s" }}
        >
          You&apos;re more than your sun sign. Astral calculates your complete 
          natal chart, Draconic blueprint, and karmic connections—with the precision 
          your journey deserves.
        </p>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-fade-in-up" 
          style={{ animationDelay: "0.6s" }}
        >
          <Link href="/signup" className="btn-primary">
            Create Your Chart
          </Link>
          <Link href="#features" className="btn-secondary">
            Explore Features
          </Link>
        </div>

        {/* Interactive Zodiac Selector */}
        <div 
          className="animate-fade-in-up" 
          style={{ animationDelay: "0.8s" }}
        >
          <ZodiacSelector />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1s" }}>
          <span className="text-[10px] tracking-widest uppercase text-ivory-600">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-ivory-500/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}

