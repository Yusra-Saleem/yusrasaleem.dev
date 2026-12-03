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

export default function TopNavbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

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
          const isPast = scrollY > 24;
          if (isPast !== lastScrolled) {
            lastScrolled = isPast;
            setScrolled(isPast);
          }

          if (progressBarRef.current) {
            const totalHeight =
              document.documentElement.scrollHeight - window.innerHeight;
            const progress =
              totalHeight > 0
                ? Math.min(1, Math.max(0, scrollY / totalHeight))
                : 0;
            progressBarRef.current.style.transform = `scaleX(${progress})`;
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
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#04100E] border-b border-[#7FAEA6]/20 shadow-[0_10px_32px_rgba(0,0,0,0.55)] py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      {/* Subtle bottom GPU scroll progress line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent overflow-hidden pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-gradient-to-r from-[#7FAEA6] via-[#E09A8D] to-[#7FAEA6] origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between gap-4">
        {/* 1. LEFT: SIGNATURE Y CREST + BRAND */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-3 group select-none cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-[6px] border border-[#7FAEA6]/40 group-hover:border-[#E09A8D] bg-[#061816] transition-colors flex items-center justify-center shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="w-4.5 h-4.5 text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors fill-none stroke-current stroke-[1.9] stroke-linecap-round stroke-linejoin-round"
            >
              <path d="M7 5.5L12 13L17 5.5" />
              <path d="M12 13V19.5" />
              <path d="M9.5 5.5L12 10.5L14.5 5.5" strokeWidth="1" opacity="0.55" />
            </svg>
          </div>

          <span className="h-4 w-[1px] bg-[#7FAEA6]/30" />

          <span className="font-space font-extrabold text-[13.5px] tracking-[0.32em] text-[#E5EBEA] uppercase group-hover:text-[#7FAEA6] transition-colors">
            YUSRA
          </span>
        </a>

        {/* 2. CENTER: FLOATING ARCHITECTURAL NAV RAIL (Matches Hero Bar & Services Cards) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 relative isolate bg-[#061816]/95 border border-[#7FAEA6]/25 rounded-[6px] p-1 shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
        >
          {/* Top metallic hairline shimmer */}
          <div className="pointer-events-none absolute top-0 inset-x-5 h-[1px] bg-gradient-to-r from-transparent via-[#7FAEA6]/45 to-transparent" />

          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-4 py-1.5 text-[13px] font-space font-semibold tracking-[0.01em] rounded-[4px] transition-colors duration-200 select-none cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#E5EBEA]"
                    : "text-[#E5EBEA]/70 hover:text-[#7FAEA6]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="topActiveTab"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 z-0 bg-[#0F2C29] border border-[#7FAEA6]/40 rounded-[4px] flex justify-center items-end overflow-hidden shadow-xs"
                  >
                    <span className="w-5 h-[2px] bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                  </motion.div>
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* 3. RIGHT: MATCHING CORAL CTA BUTTON */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-[5px] bg-[#E09A8D] hover:bg-[#eab1a6] px-4.5 py-2 text-[12px] font-space font-bold uppercase tracking-[0.12em] text-[#04100E] transition-colors duration-200 flex items-center gap-1.5 group select-none cursor-pointer shadow-[0_4px_16px_rgba(224,154,141,0.22)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>

        {/* MOBILE & TABLET CONTROLS */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-[5px] bg-[#E09A8D] px-3.5 py-1.5 text-[11px] font-space font-bold uppercase tracking-[0.1em] text-[#04100E] flex items-center gap-1 select-none"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-[6px] border border-[#7FAEA6]/35 bg-[#061816] flex flex-col items-center justify-center gap-1.5 text-[#7FAEA6] hover:border-[#E09A8D] hover:text-[#E09A8D] transition-colors cursor-pointer"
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
            className="lg:hidden bg-[#04100E] border-t border-white/10 border-b border-[#7FAEA6]/25 px-5 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.75)] mt-2"
          >
            <div className="max-w-md mx-auto flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2.5 rounded-[5px] font-space text-[13px] font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-[#0F2C29] border border-[#7FAEA6]/35 text-[#E09A8D]"
                        : "text-[#E5EBEA]/80 hover:text-[#7FAEA6] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-5 h-[2px] rounded-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
