"use client";

import React, { useState, useEffect } from "react";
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
      const yOffset = -68;
      const y =
        targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-250 ${
        scrolled
          ? "bg-[#04100E] border-b border-[#7FAEA6]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          : "bg-transparent border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-16 flex items-center justify-between gap-4">
        {/* 1. LEFT: CLEAN MONOGRAM + NAME */}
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

        {/* 2. CENTER: CLEAN NAVIGATION LINKS */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-2 relative isolate"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 py-2 text-[13.5px] font-space font-medium transition-colors duration-200 select-none cursor-pointer shrink-0 ${
                  isActive
                    ? "text-[#E5EBEA]"
                    : "text-[#E5EBEA]/65 hover:text-[#E5EBEA]"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="topNavUnderline"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute bottom-0.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* 3. RIGHT: SINGLE CLEAN CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-lg border border-[#E09A8D]/50 bg-[#E09A8D]/10 hover:bg-[#E09A8D] px-4 py-2 text-[12.5px] font-space font-bold text-[#E09A8D] hover:text-[#04100E] transition-colors duration-200 flex items-center gap-1.5 group select-none cursor-pointer"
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
            className="rounded-lg bg-[#E09A8D] px-3.5 py-1.5 text-[12px] font-space font-bold text-[#04100E] flex items-center gap-1 select-none"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.4]" />
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-lg border border-white/15 bg-[#091D1B] flex flex-col items-center justify-center gap-1.5 text-[#E5EBEA] hover:border-[#7FAEA6]/50 transition-colors cursor-pointer"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
