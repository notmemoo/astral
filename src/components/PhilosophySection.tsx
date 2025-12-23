"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function PhilosophySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="philosophy" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-12 border-t border-ivory-500/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Text */}
          <div>
            <p className="text-xs tracking-ultra uppercase text-ivory-500 mb-4">
              Philosophy
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8">
              Astrology is a language.
              <br />
              <span className="italic text-accent-gold">We teach fluency.</span>
            </h2>
            <div className="space-y-6 text-ivory-400 leading-relaxed">
              <p>
                Most apps treat astrology as entertainment—vague affirmations 
                or anxiety-inducing predictions with no explanation. We believe 
                you deserve better.
              </p>
              <p>
                Astral is built for those who see astrology as a framework: 
                a symbolic language for understanding cycles, patterns, and 
                the architecture of time itself.
              </p>
              <p className="text-ivory-300">
                We show you the data. We explain the interpretation. 
                We trust your intelligence.
              </p>
            </div>
            <div className="mt-10">
              <Link
                href="/signup"
                className="inline-flex items-center gap-3 text-xs tracking-widest uppercase text-ivory-100 group"
              >
                <span className="group-hover:text-accent-gold transition-colors duration-300">
                  Start your analysis
                </span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column - Animated orbital visualization */}
          <div className="relative">
            <div className="aspect-square relative">
              {/* Animated orbital rings */}
              <div 
                className={`absolute inset-0 border border-ivory-500/10 rounded-full transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`} 
                style={{ transitionDelay: "0ms" }}
              />
              <div 
                className={`absolute inset-8 border border-ivory-500/10 rounded-full transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: "100ms" }}
              />
              <div 
                className={`absolute inset-16 border border-ivory-500/10 rounded-full transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: "200ms" }}
              />
              <div 
                className={`absolute inset-24 border border-ivory-500/10 rounded-full transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: "300ms" }}
              />
              <div 
                className={`absolute inset-32 border border-accent-gold/20 rounded-full transition-all duration-1000 ${
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
                style={{ transitionDelay: "400ms" }}
              />

              {/* Center sun */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className={`w-3 h-3 bg-accent-gold rounded-full transition-all duration-1000 ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                  }`}
                  style={{ 
                    transitionDelay: "500ms",
                    boxShadow: "0 0 20px rgba(201, 165, 92, 0.5), 0 0 40px rgba(201, 165, 92, 0.2)"
                  }}
                />
              </div>

              {/* Orbiting planets */}
              <div 
                className={`absolute top-1/2 left-0 -translate-y-1/2 transition-all duration-1000 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: "600ms" }}
              >
                <div className="w-2 h-2 bg-ivory-300 rounded-full animate-pulse" />
              </div>
              
              <div 
                className={`absolute top-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: "700ms" }}
              >
                <div className="w-1.5 h-1.5 bg-ivory-400 rounded-full" />
              </div>

              <div 
                className={`absolute top-1/4 right-12 transition-all duration-1000 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: "800ms" }}
              >
                <div className="w-1 h-1 bg-ivory-500 rounded-full" />
              </div>

              <div 
                className={`absolute bottom-1/4 left-16 transition-all duration-1000 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: "900ms" }}
              >
                <div className="w-1.5 h-1.5 bg-accent-gold/60 rounded-full" />
              </div>

              {/* Labels */}
              <div 
                className={`absolute bottom-4 right-4 text-right transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "1000ms" }}
              >
                <p className="text-[10px] tracking-widest uppercase text-ivory-400 mb-1">
                  Natal
                </p>
                <p className="text-[10px] tracking-widest uppercase text-ivory-500 mb-1">
                  Draconic
                </p>
                <p className="text-[10px] tracking-widest uppercase text-ivory-600">
                  Progressed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

