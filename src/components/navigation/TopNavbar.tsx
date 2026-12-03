"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InteractiveButton from "@/components/ui/InteractiveButton";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "solutions", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
];

const ALL_SECTIONS = [...NAV_ITEMS, { id: "contact", label: "Work Together" }];

export default function TopNavbar() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === "hero" ? "" : entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.05 }
    );

    const heroEl = document.getElementById("hero");
    if (heroEl) observer.observe(heroEl);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    const contactEl = document.getElementById("contact");
    if (contactEl) observer.observe(contactEl);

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
          ? "bg-[#04100E] border-b border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.4)]"
          : "bg-transparent border-b border-white/[0.06]"
      }`}
    >
      {/* Subtle 1px scroll progress hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-transparent overflow-hidden pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-gradient-to-r from-[#7FAEA6] to-[#E09A8D] origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* LEFT: BORDERLESS Y SIGN + | DIVIDER + EXECUTIVE WORDMARK */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "hero")}
          className="flex items-center gap-3 group select-none cursor-pointer shrink-0"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 fill-none stroke-current stroke-[2.2] text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors shrink-0"
          >
            <path
              d="M6 6L12 13.5L18 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 13.5V19.5"
              strokeLinecap="round"
              className="stroke-[#E09A8D]"
            />
          </svg>
          <span
            aria-hidden="true"
            className="h-4 w-[1.5px] bg-[#7FAEA6]/40 shrink-0"
          />
          <span className="font-space font-semibold text-[16px] tracking-[-0.02em] text-[#E5EBEA] group-hover:text-[#7FAEA6] transition-colors">
            Yusra Saleem
          </span>
        </a>

        {/* RIGHT (DESKTOP): CLEAN LINKS + | DIVIDER + THEME BORDERED BUTTON */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 relative isolate"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-[13.5px] font-sans font-medium transition-colors duration-200 select-none cursor-pointer ${
                  isActive
                    ? "text-[#E5EBEA]"
                    : "text-[#C9D8D5]/70 hover:text-[#E5EBEA]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="cleanNavUnderline"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#E09A8D]"
                  />
                )}
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="h-4 w-[1.5px] bg-[#7FAEA6]/35 shrink-0"
          />

          <InteractiveButton
            href="#contact"
            onClick={(e) => handleNavClick(e as React.MouseEvent<HTMLAnchorElement>, "contact")}
            label="Work Together"
            hoverLabel="Work Together ↗"
            variant="secondary"
            className="px-4 py-2 min-w-[140px]"
          />
        </nav>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden py-1.5 text-[13px] font-space font-medium text-[#E5EBEA]/85 hover:text-[#E09A8D] transition-colors cursor-pointer select-none flex items-center gap-2"
          aria-label="Toggle Navigation"
          aria-expanded={isMobileMenuOpen}
        >
          <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
          <span className="flex flex-col justify-center gap-[4px] w-4">
            <span
              className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                isMobileMenuOpen ? "rotate-45 translate-y-[2.75px]" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-current transition-transform duration-200 ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-[2.75px]" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* MOBILE CLEAN DROPDOWN */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="md:hidden bg-[#04100E] border-t border-white/10 border-b border-white/15 px-6 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
          >
            <div className="flex flex-col gap-1">
              {ALL_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`py-2.5 text-[14px] font-sans font-medium transition-colors flex items-center justify-between border-b border-white/[0.05] last:border-b-0 ${
                      isActive
                        ? "text-[#E09A8D]"
                        : "text-[#E5EBEA]/80 hover:text-[#E5EBEA]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
