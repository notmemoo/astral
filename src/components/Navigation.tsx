"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-void/90 backdrop-blur-sm border-b border-ivory-500/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span className="font-display text-2xl font-light tracking-wide text-ivory-100">
              Astral
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            <Link
              href="#features"
              className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
            >
              Features
            </Link>
            <Link
              href="#philosophy"
              className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
            >
              Philosophy
            </Link>
            <Link
              href="#pricing"
              className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
            >
              Pricing
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/login"
              className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-xs tracking-widest uppercase text-ivory-100 border border-ivory-500/30 px-6 py-3 hover:bg-ivory-100 hover:text-void transition-all duration-500"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-ivory-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px bg-current transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-8 border-t border-ivory-500/10">
            <div className="flex flex-col gap-6">
              <Link
                href="#features"
                className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
              >
                Features
              </Link>
              <Link
                href="#philosophy"
                className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
              >
                Philosophy
              </Link>
              <Link
                href="#pricing"
                className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
              >
                Pricing
              </Link>
              <hr className="border-ivory-500/10" />
              <Link
                href="/login"
                className="text-xs tracking-widest uppercase text-ivory-400 hover:text-ivory-100 transition-colors duration-300"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="text-xs tracking-widest uppercase text-ivory-100 border border-ivory-500/30 px-6 py-3 text-center hover:bg-ivory-100 hover:text-void transition-all duration-500"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

