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
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalHeight)) : 0;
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const yOffset = -76;
      const y = targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#04100E]/96 border-b border-[#7FAEA6]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          : "bg-[#0B1F1D]/80 border-b border-white/[0.06]"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-4">

        {/* 1. LEFT: ARCHITECTURAL MONOGRAM BOX + BRAND NAME */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-3 group select-none cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-[5px] border border-[#7FAEA6]/40 group-hover:border-[#E09A8D] transition-colors flex items-center justify-center bg-[#061816]">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors fill-none stroke-current stroke-[2] stroke-linecap-round stroke-linejoin-round"
            >
              <path d="M7 5.5L12 13L17 5.5" />
              <path d="M12 13V19.5" />
            </svg>
          </div>

          <span className="font-space font-extrabold text-[13px] tracking-[0.34em] text-[#E5EBEA] uppercase group-hover:text-[#7FAEA6] transition-colors">
            YUSRA
          </span>
        </a>

        {/* 2. CENTER: SLEEK ARCHITECTURAL RAIL WITH GLIDING UNDERLINE */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#061715]/90 border border-white/[0.08] rounded-[6px] px-2 py-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 py-1.5 text-[11px] font-space font-bold uppercase tracking-[0.16em] rounded-[4px] transition-colors duration-200 select-none cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#E09A8D] bg-[#E09A8D]/10"
                    : "text-[#E5EBEA]/75 hover:text-[#E5EBEA] hover:bg-white/[0.04]"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="navActiveUnderline"
                    className="absolute bottom-0 inset-x-2.5 h-[2px] bg-gradient-to-r from-[#7FAEA6] to-[#E09A8D] rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* 3. RIGHT: SHARP CTA BUTTON */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-[5px] border border-[#E09A8D]/50 bg-[#E09A8D]/10 hover:bg-[#E09A8D] px-4 py-2 text-[11px] font-space font-bold uppercase tracking-[0.18em] text-[#E09A8D] hover:text-[#04100E] transition-colors duration-200 flex items-center gap-1.5 group select-none cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-[5px] border border-[#E09A8D]/45 bg-[#E09A8D]/10 px-3.5 py-1.5 text-[10.5px] font-space font-bold uppercase tracking-[0.15em] text-[#E09A8D] flex items-center gap-1"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
          </a>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-[5px] border border-[#7FAEA6]/35 bg-[#061816] flex flex-col items-center justify-center gap-1.5 text-[#7FAEA6] hover:border-[#E09A8D] hover:text-[#E09A8D] transition-colors cursor-pointer"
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
            className="lg:hidden max-w-sm mx-auto px-4 pt-2 pb-3"
          >
            <div className="bg-[#04100E]/98 border border-[#7FAEA6]/25 rounded-[8px] p-2 shadow-2xl flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2.5 text-[12px] font-space font-bold uppercase tracking-[0.15em] rounded-[5px] transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-[#E09A8D]/15 text-[#E09A8D] border-l-2 border-[#E09A8D]"
                        : "text-[#E5EBEA]/80 hover:text-[#7FAEA6] hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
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
