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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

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
          const isPast = window.scrollY > 24;
          if (isPast !== lastScrolled) {
            lastScrolled = isPast;
            setScrolled(isPast);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (id === "hero" && window.scrollY < 40) return;
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const yOffset = -68;
      const y =
        targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-250 ${
        scrolled
          ? "bg-[#04100E] border-b border-[#7FAEA6]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-4">
        {/* LEFT: MINIMAL LUXURY MONOGRAM + WORDMARK */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-2.5 group select-none cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-[#091D1B] border border-[#7FAEA6]/30 group-hover:border-[#E09A8D] transition-colors flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-none stroke-current stroke-[2.2] text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors"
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

        {/* RIGHT: CLEAN CTA + MENU TRIGGER */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-lg border border-[#E09A8D]/50 bg-[#E09A8D]/10 hover:bg-[#E09A8D] px-3.5 sm:px-4 py-2 text-[12px] sm:text-[12.5px] font-space font-bold text-[#E09A8D] hover:text-[#04100E] transition-colors duration-200 flex items-center gap-1.5 group select-none cursor-pointer"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle Menu"
            className={`rounded-lg border px-3 sm:px-3.5 py-2 flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-space font-medium transition-colors duration-200 cursor-pointer select-none ${
              isMenuOpen
                ? "bg-[#0F2826] border-[#7FAEA6]/55 text-[#E5EBEA]"
                : "bg-[#091D1B] border-white/15 hover:border-[#7FAEA6]/45 text-[#E5EBEA]/90 hover:text-[#E5EBEA]"
            }`}
          >
            <span className="hidden sm:inline">
              {isMenuOpen ? "Close" : "Menu"}
            </span>
            <span className="flex flex-col items-end justify-center gap-[4px] w-4">
              <span
                className={`h-[1.5px] bg-current transition-all duration-200 ${
                  isMenuOpen
                    ? "w-4 rotate-45 translate-y-[2.75px]"
                    : "w-4"
                }`}
              />
              <span
                className={`h-[1.5px] bg-current transition-all duration-200 ${
                  isMenuOpen
                    ? "w-4 -rotate-45 -translate-y-[2.75px]"
                    : "w-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* FLOATING LUXURY DROPDOWN PANEL */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative pointer-events-none">
            <motion.nav
              aria-label="Primary"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-auto ml-auto mt-2 w-full sm:w-[290px] bg-[#04100E] border border-[#7FAEA6]/30 rounded-xl p-2 shadow-[0_22px_50px_rgba(0,0,0,0.75)]"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`group px-4 py-2.5 rounded-lg font-space text-[13.5px] font-medium transition-colors duration-150 flex items-center justify-between ${
                        isActive
                          ? "bg-[#0F2826] text-[#E09A8D]"
                          : "text-[#E5EBEA]/80 hover:text-[#E5EBEA] hover:bg-white/[0.04]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`h-[2px] rounded-full transition-all duration-200 bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6] ${
                          isActive ? "w-5" : "w-0 group-hover:w-3"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
