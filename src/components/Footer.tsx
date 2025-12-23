"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const linkGroups = [
    {
      title: "Product",
      links: [
        { href: "/charts", label: "Natal Charts" },
        { href: "/draconic", label: "Draconic Analysis" },
        { href: "/synastry", label: "Synastry" },
        { href: "/transits", label: "Transits" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/learn", label: "Learn" },
        { href: "/glossary", label: "Glossary" },
        { href: "/blog", label: "Journal" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
      ],
    },
  ];

  return (
    <footer ref={footerRef} className="border-t border-ivory-500/10 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div 
            className={`md:col-span-1 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link href="/" className="inline-block mb-6 group">
              <span className="font-display text-xl font-light tracking-wide text-ivory-100 group-hover:text-accent-gold transition-colors duration-300">
                Astral
              </span>
            </Link>
            <p className="text-xs text-ivory-500 leading-relaxed">
              Precision astrology for
              <br />
              the modern practitioner.
            </p>
          </div>

          {/* Link groups */}
          {linkGroups.map((group, groupIndex) => (
            <div 
              key={group.title}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${(groupIndex + 1) * 100}ms` }}
            >
              <h4 className="text-xs tracking-widest uppercase text-ivory-400 mb-6">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory-500 hover:text-accent-gold transition-colors duration-300 relative group"
                    >
                      <span>{link.label}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-gold transition-all duration-300 group-hover:w-full" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div 
          className={`pt-8 border-t border-ivory-500/10 flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <p className="text-xs text-ivory-600">
            © {new Date().getFullYear()} Astral. All rights reserved.
          </p>
          <p className="text-xs text-ivory-600">
            Data accuracy powered by Swiss Ephemeris
          </p>
        </div>
      </div>
    </footer>
  );
}

