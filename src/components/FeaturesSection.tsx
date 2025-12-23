"use client";

import { useState, useEffect, useRef } from "react";

const features = [
  {
    number: "01",
    title: "Natal Precision",
    description:
      "High-fidelity chart calculations using Swiss Ephemeris data. Accurate to the arc-second across 13,000 years of astronomical history.",
    detail: "We don't round. We don't estimate. Every degree, every minute, every second matters.",
  },
  {
    number: "02",
    title: "Draconic Analysis",
    description:
      "Access your soul's chart—the Draconic system reveals your higher purpose and karmic trajectory beyond the tropical wheel.",
    detail: "Your Draconic chart is calculated by zeroing your North Node. It's who you are before you were born.",
  },
  {
    number: "03",
    title: "Karmic Synastry",
    description:
      "Nodal contacts, Vertex alignments, Davison composites. Understand the karmic architecture of your relationships.",
    detail: "Some connections transcend this lifetime. We help you understand why certain people feel fated.",
  },
  {
    number: "04",
    title: "Asteroid Integration",
    description:
      "Chiron, Juno, Vesta, Pallas, Ceres. The full celestial picture, not just the classical seven.",
    detail: "The asteroids add nuance. Chiron shows your wound. Juno shows your commitment style. We include them all.",
  },
  {
    number: "05",
    title: "Transit Intelligence",
    description:
      "Daily and monthly forecasts based on your complete chart. No generic sun-sign predictions—ever.",
    detail: "When Saturn crosses your Moon, you'll know exactly when, and exactly what it means for you.",
  },
  {
    number: "06",
    title: "Educational Depth",
    description:
      "Every interpretation explains the reasoning. Learn the astrological language, not just the conclusions.",
    detail: "We don't hide the math. Toggle between simple mode and full data whenever you want.",
  },
];

export default function FeaturesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(features.length).fill(false));
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    itemRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisibleItems(prev => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }
          },
          { threshold: 0.2 }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  return (
    <section 
      id="features" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-12 border-t border-ivory-500/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-20">
          <p 
            className={`text-xs tracking-ultra uppercase text-ivory-500 mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Capabilities
          </p>
          <h2 
            className={`font-display text-4xl md:text-5xl font-light leading-tight mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            Professional tools,
            <br />
            <span className="italic text-ivory-400">human experience</span>
          </h2>
          <p 
            className={`text-ivory-400 leading-relaxed transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            The depth of desktop software like Solar Fire, with an interface 
            that actually respects your time. Finally.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-1">
          {features.map((feature, index) => (
            <div 
              key={feature.number}
              ref={el => { itemRefs.current[index] = el; }}
              className={`
                group py-8 border-b border-ivory-500/10 cursor-pointer
                transition-all duration-700
                ${visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
              `}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              {/* Number */}
              <span className={`
                text-xs tracking-widest transition-colors duration-300
                ${expandedIndex === index ? "text-accent-gold" : "text-ivory-600 group-hover:text-accent-gold"}
              `}>
                {feature.number}
              </span>

              {/* Title with arrow */}
              <div className="flex items-center justify-between mt-3 mb-4">
                <h3 className={`
                  font-display text-xl font-normal transition-all duration-300
                  ${expandedIndex === index ? "text-accent-gold" : "text-ivory-100 group-hover:text-accent-gold"}
                `}>
                  {feature.title}
                </h3>
                <svg
                  className={`w-4 h-4 transition-all duration-300 ${
                    expandedIndex === index 
                      ? "rotate-45 text-accent-gold" 
                      : "text-ivory-500 group-hover:text-accent-gold"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </div>

              {/* Description */}
              <p className="text-sm text-ivory-500 leading-relaxed group-hover:text-ivory-400 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Expanded detail */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  expandedIndex === index ? "max-h-32 opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-ivory-300 italic border-l-2 border-accent-gold/50 pl-4">
                  {feature.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

