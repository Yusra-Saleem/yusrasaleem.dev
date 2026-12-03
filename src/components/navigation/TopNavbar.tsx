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
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const yOffset = -84;
      const y =
        targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none pt-3.5 px-4 sm:px-6 md:px-10">
      <div
        className={`pointer-events-auto relative max-w-6xl mx-auto rounded-2xl border overflow-hidden transition-all duration-300 ${
          scrolled
            ? "bg-[#04100E] border-[#7FAEA6]/25 shadow-[0_14px_38px_rgba(0,0,0,0.6)]"
            : "bg-[#061816]/94 border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
        }`}
      >
        {/* Ultra-thin scroll progress hairline tucked cleanly along bottom */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-transparent overflow-hidden pointer-events-none">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-[#7FAEA6] via-[#E09A8D] to-[#7FAEA6] origin-left will-change-transform opacity-80"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="px-4 sm:px-6 h-14 sm:h-[60px] flex items-center justify-between gap-4">
          {/* 1. LEFT: CLEAN EXECUTIVE MONOGRAM */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="flex items-center gap-2.5 group select-none cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0B221F] border border-[#7FAEA6]/30 group-hover:border-[#E09A8D]/70 transition-colors duration-200 flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-none stroke-current stroke-[2.1] text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors duration-200"
              >
                <path
                  d="M6.5 6.5L12 13.5L17.5 6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 13.5V19"
                  strokeLinecap="round"
                  className="stroke-[#E09A8D]"
                />
              </svg>
            </div>
            <span className="font-space font-bold text-[15px] tracking-[-0.01em] text-[#E5EBEA] group-hover:text-[#7FAEA6] transition-colors">
              Yusra Saleem
            </span>
          </a>

          {/* 2. CENTER: OPEN AIRY LINKS WITH FLUSH TOP SPOTLIGHT */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-stretch h-full gap-1 relative isolate"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 flex items-center text-[13px] font-space font-medium tracking-[0.01em] transition-colors duration-200 select-none cursor-pointer shrink-0 ${
                    isActive
                      ? "text-[#E5EBEA]"
                      : "text-[#E5EBEA]/65 hover:text-[#E5EBEA]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBeam"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-x-1 top-0 bottom-1 z-0 pointer-events-none flex flex-col items-center"
                    >
                      <span className="w-8 h-[2px] rounded-b-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                      <span className="w-full flex-1 bg-gradient-to-b from-[#E09A8D]/16 via-[#7FAEA6]/[0.05] to-transparent" />
                    </motion.div>
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* 3. RIGHT: CRISP HIGH-CONTRAST PILL CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="rounded-xl bg-[#E09A8D] hover:bg-[#e8afa4] px-4 py-2 text-[12.5px] font-space font-bold tracking-[0.01em] text-[#04100E] transition-all duration-200 flex items-center gap-1.5 group select-none cursor-pointer shadow-[0_2px_12px_rgba(224,154,141,0.22)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>

          {/* MOBILE & TABLET COMPACT CONTROLS */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="rounded-xl bg-[#E09A8D] px-3.5 py-1.5 text-[12px] font-space font-bold text-[#04100E] flex items-center gap-1"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-9 h-9 rounded-xl border border-white/15 bg-[#0B221F] flex flex-col items-center justify-center gap-1.5 text-[#E5EBEA] hover:border-[#7FAEA6]/50 transition-colors cursor-pointer"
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
      </div>

      {/* CLEAN MOBILE MENU CARD */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto lg:hidden max-w-6xl mx-auto pt-2"
          >
            <div className="bg-[#04100E] border border-[#7FAEA6]/25 rounded-2xl p-2 shadow-[0_18px_40px_rgba(0,0,0,0.75)] flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2.5 rounded-xl font-space text-[13.5px] font-medium transition-colors flex items-center justify-between ${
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
