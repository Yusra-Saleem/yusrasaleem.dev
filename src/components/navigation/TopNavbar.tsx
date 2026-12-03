"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Overview" },
  { id: "solutions", label: "About" },
  { id: "services", label: "Services" },
  { id: "build", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Reviews" },
];

const RING_RADIUS = 16;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function TopNavbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const ringCircleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.05 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    let ticking = false;
    let lastScrolled = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const isPast = scrollY > 28;
          if (isPast !== lastScrolled) {
            lastScrolled = isPast;
            setScrolled(isPast);
          }

          if (ringCircleRef.current) {
            const totalHeight =
              document.documentElement.scrollHeight - window.innerHeight;
            const progress =
              totalHeight > 0
                ? Math.min(1, Math.max(0, scrollY / totalHeight))
                : 0;
            const offset = RING_CIRCUMFERENCE * (1 - progress);
            ringCircleRef.current.style.strokeDashoffset = `${offset}`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (id === "hero" && window.scrollY < 40) return;
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const yOffset = -72;
      const y =
        targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-[#04100E] border-b border-[#7FAEA6]/25 shadow-[0_10px_32px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 sm:h-[68px] flex items-center justify-between gap-4">
        {/* 1. LEFT: LIVE PROGRESS MONOGRAM + WORDMARK */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-3 group select-none cursor-pointer shrink-0"
        >
          <div className="relative w-9 h-9 rounded-full flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 38 38"
              className="absolute inset-0 w-9 h-9 -rotate-90 pointer-events-none"
            >
              <circle
                cx="19"
                cy="19"
                r={RING_RADIUS}
                className="fill-[#071917] stroke-white/12"
                strokeWidth="1.8"
              />
              <circle
                ref={ringCircleRef}
                cx="19"
                cy="19"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#topNavRingGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />
              <defs>
                <linearGradient
                  id="topNavRingGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#E09A8D" />
                  <stop offset="100%" stopColor="#7FAEA6" />
                </linearGradient>
              </defs>
            </svg>

            <svg
              viewBox="0 0 24 24"
              className="relative z-10 w-3.5 h-3.5 fill-none stroke-current stroke-[2.2] text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors duration-200"
            >
              <path
                d="M7 7l5 6.5L17 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 13.5V18.5"
                strokeLinecap="round"
                className="stroke-[#E09A8D]"
              />
            </svg>
          </div>

          <span className="font-space font-bold text-[15px] tracking-[-0.01em] text-[#E5EBEA] group-hover:text-[#7FAEA6] transition-colors">
            Yusra Saleem
          </span>
        </a>

        {/* 2. CENTER: BORDERLESS SWISS EDITORIAL NAVIGATION WITH TILTED HAIRLINES */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center relative isolate"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-2 text-[13px] font-space font-medium tracking-[0.01em] transition-all duration-200 select-none cursor-pointer shrink-0 hover:-translate-y-[1px] ${
                    isActive
                      ? "text-[#E5EBEA]"
                      : "text-[#E5EBEA]/65 hover:text-[#E5EBEA]"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="topAtelierUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute bottom-0.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]"
                    />
                  )}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-[1px] h-3 bg-white/15 rotate-[18deg] mx-0.5 shrink-0"
                  />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* 3. RIGHT: SOCIALS + CLEAN CTA */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <div className="flex items-center gap-4 text-[12px] font-space font-medium text-[#7FAEA6]/75">
            <a
              href="https://github.com/Yusra-Saleem"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E5EBEA] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yusra-saleem-dev"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E5EBEA] transition-colors"
            >
              LinkedIn
            </a>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-full border border-[#E09A8D]/50 bg-[#E09A8D]/10 hover:bg-[#E09A8D] px-4 py-1.5 text-[12px] font-space font-bold text-[#E09A8D] hover:text-[#04100E] transition-colors duration-200 flex items-center gap-1.5 group select-none cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>

        {/* MOBILE & TABLET CONTROLS */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-full bg-[#E09A8D] px-3.5 py-1.5 text-[11.5px] font-space font-bold text-[#04100E] flex items-center gap-1 select-none"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-full border border-white/15 bg-[#071917] flex flex-col items-center justify-center gap-1.5 text-[#E5EBEA] hover:border-[#7FAEA6]/50 transition-colors cursor-pointer"
            aria-label="Toggle Navigation"
          >
            <span
              className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                isMobileMenuOpen ? "rotate-45 translate-y-[3px]" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-[3px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN PANEL */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden bg-[#04100E] border-t border-white/10 border-b border-[#7FAEA6]/25 px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
          >
            <div className="max-w-md mx-auto flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-3.5 py-2.5 rounded-lg font-space text-[13.5px] font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-[#0F2826] text-[#E09A8D]"
                        : "text-[#E5EBEA]/80 hover:text-[#E5EBEA] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-5 h-[2px] rounded-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-center gap-6 text-[12px] font-space text-[#7FAEA6]">
                <a
                  href="https://github.com/Yusra-Saleem"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E5EBEA]"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/yusra-saleem-dev"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E5EBEA]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
