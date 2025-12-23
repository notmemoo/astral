"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Explorer",
    price: "Free",
    period: "",
    description: "Begin your journey",
    features: [
      "Natal chart (Tropical)",
      "Sun, Moon & Rising analysis",
      "Daily horoscope",
      "Basic transit alerts",
    ],
    cta: "Start Free",
    href: "/signup",
    featured: false,
  },
  {
    name: "Practitioner",
    price: "$14",
    period: "/month",
    description: "For the dedicated student",
    features: [
      "Everything in Explorer",
      "Draconic chart analysis",
      "Full asteroid integration",
      "Advanced transit timeline",
      "Unlimited synastry charts",
      "Progressed charts",
      "PDF report exports",
    ],
    cta: "Begin Analysis",
    href: "/signup?plan=practitioner",
    featured: true,
  },
  {
    name: "Professional",
    price: "$29",
    period: "/month",
    description: "For practicing astrologers",
    features: [
      "Everything in Practitioner",
      "Client chart management",
      "Davison relationship charts",
      "Solar Arc directions",
      "Custom orb settings",
      "API access",
      "Priority support",
    ],
    cta: "Go Professional",
    href: "/signup?plan=professional",
    featured: false,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="pricing" 
      ref={sectionRef}
      className="py-32 px-6 lg:px-12 border-t border-ivory-500/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p 
            className={`text-xs tracking-ultra uppercase text-ivory-500 mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Pricing
          </p>
          <h2 
            className={`font-display text-4xl md:text-5xl font-light mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            Choose your path
          </h2>
          <p 
            className={`text-ivory-400 max-w-xl mx-auto mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            Start free, upgrade when you&apos;re ready. No commitments, 
            cancel anytime.
          </p>

          {/* Billing toggle */}
          <div 
            className={`flex items-center justify-center gap-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <span className={`text-sm transition-colors duration-300 ${!annual ? "text-ivory-100" : "text-ivory-500"}`}>
              Monthly
            </span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`
                relative w-14 h-7 rounded-full transition-all duration-300
                ${annual ? "bg-accent-gold" : "bg-void-600"}
                hover:scale-105
              `}
              aria-label="Toggle annual billing"
            >
              <span
                className={`
                  absolute top-1 w-5 h-5 bg-ivory-100 rounded-full transition-all duration-300 shadow-lg
                  ${annual ? "translate-x-8" : "translate-x-1"}
                `}
              />
            </button>
            <span className={`text-sm transition-colors duration-300 ${annual ? "text-ivory-100" : "text-ivory-500"}`}>
              Annual
              <span className="ml-2 text-xs text-accent-gold">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`
                relative p-8 transition-all duration-500 cursor-pointer
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
                ${
                  plan.featured
                    ? "bg-void-800 border border-accent-gold/30"
                    : "bg-void-900 border border-ivory-500/10"
                }
                ${
                  hoveredCard === index
                    ? "scale-105 border-accent-gold/50 shadow-2xl shadow-accent-gold/10 -translate-y-2"
                    : hoveredCard !== null && hoveredCard !== index
                      ? "scale-95 opacity-60"
                      : ""
                }
              `}
              style={{ transitionDelay: isVisible ? `${400 + index * 100}ms` : "0ms" }}
            >
              {/* Featured badge - FIXED */}
              {plan.featured && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase bg-accent-gold text-void-950 px-6 py-1.5">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <p className="text-xs tracking-widest uppercase text-ivory-500 mb-3 mt-2">
                {plan.name}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-display text-5xl font-light text-ivory-100">
                  {plan.price === "Free" 
                    ? "Free" 
                    : annual 
                      ? `$${Math.round(parseInt(plan.price.slice(1)) * 0.8)}`
                      : plan.price
                  }
                </span>
                {plan.period && (
                  <span className="text-sm text-ivory-500">{plan.period}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-ivory-500 mb-8">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li 
                    key={feature} 
                    className={`flex items-start gap-3 text-sm transition-all duration-300`}
                    style={{ 
                      transitionDelay: hoveredCard === index ? `${featureIndex * 30}ms` : "0ms",
                      transform: hoveredCard === index ? "translateX(4px)" : "translateX(0)"
                    }}
                  >
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 transition-colors duration-300 ${
                        plan.featured || hoveredCard === index ? "text-accent-gold" : "text-ivory-500"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-ivory-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.href}
                className={`
                  block text-center py-4 text-xs tracking-widest uppercase transition-all duration-300
                  ${
                    plan.featured || hoveredCard === index
                      ? "bg-accent-gold text-void-950 hover:bg-ivory-100"
                      : "border border-ivory-500/30 text-ivory-300 hover:bg-ivory-100 hover:text-void hover:border-ivory-100"
                  }
                `}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p 
          className={`text-center text-xs text-ivory-600 mt-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "800ms" }}
        >
          All plans include encrypted data storage and GDPR compliance.
          <br />
          Questions? <Link href="/contact" className="text-ivory-400 hover:text-accent-gold transition-colors">Get in touch</Link>
        </p>
      </div>
    </section>
  );
}

