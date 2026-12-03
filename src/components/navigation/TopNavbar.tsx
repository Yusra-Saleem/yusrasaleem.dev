"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";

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
  const [isPastHero, setIsPastHero] = useState(false);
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
    let lastPast = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const past = scrollY > 180;
          if (past !== lastPast) {
            lastPast = past;
            setIsPastHero(past);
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
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (id === "hero" && window.scrollY < 40) return;
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const yOffset = -32;
      const y =
        targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  return (
    <>
      {/* 1. OPEN BORDERLESS TOP HEADER (Leaves Hero 100% spacious & clean) */}
      <header className="absolute top-0 left-0 right-0 z-40 w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 h-20 flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="flex items-center gap-3 group select-none cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full border border-[#7FAEA6]/35 group-hover:border-[#E09A8D] bg-[#071A18] transition-colors duration-200 flex items-center justify-center">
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

          <div className="flex items-center gap-5 sm:gap-7 text-[12px] font-space font-medium text-[#7FAEA6]/80">
            <a
              href="https://github.com/Yusra-Saleem"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-block hover:text-[#E5EBEA] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yusra-saleem-dev"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-block hover:text-[#E5EBEA] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="text-[#E09A8D] hover:text-[#E5EBEA] transition-colors duration-200 flex items-center gap-1 group select-none cursor-pointer font-semibold"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </header>

      {/* 2. FLOATING BOTTOM PILL DOCK */}
      <div className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-24px)] pointer-events-none">
        {/* Mobile upward navigation sheet */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-auto md:hidden mb-3 mx-auto w-[260px] bg-[#04100E] border border-[#7FAEA6]/30 rounded-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`px-3.5 py-2.5 rounded-xl font-space text-[13px] font-medium transition-colors flex items-center justify-between ${
                        isActive
                          ? "bg-[#0F2C28] text-[#E09A8D] border border-[#7FAEA6]/25"
                          : "text-[#E5EBEA]/80 hover:text-[#E5EBEA] hover:bg-white/[0.04]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-4 h-[2px] rounded-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Dock Capsule */}
        <nav
          aria-label="Primary Bottom Navigation"
          className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full bg-[#04100E] border border-[#7FAEA6]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_42px_rgba(0,0,0,0.65)]"
        >
          {/* Left: Interactive Home Anchor with Live SVG Scroll Progress Ring */}
          <button
            type="button"
            onClick={(e) => handleNavClick(e, "hero")}
            aria-label="Back to top"
            title={isPastHero ? "Scroll to top" : "Yusra Saleem"}
            className="relative w-9 h-9 rounded-full flex items-center justify-center shrink-0 group cursor-pointer select-none"
          >
            <svg
              viewBox="0 0 38 38"
              className="absolute inset-0 w-9 h-9 -rotate-90 pointer-events-none"
            >
              <circle
                cx="19"
                cy="19"
                r={RING_RADIUS}
                className="fill-[#081C1A] stroke-white/10"
                strokeWidth="2"
              />
              <circle
                ref={ringCircleRef}
                cx="19"
                cy="19"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#dockRingGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />
              <defs>
                <linearGradient
                  id="dockRingGrad"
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
              className="relative z-10 w-3.5 h-3.5 fill-none stroke-current stroke-[2.2] text-[#7FAEA6] group-hover:text-[#E09A8D] transition-colors"
            >
              {isPastHero ? (
                <path
                  d="M12 18V6M7 11l5-5 5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <>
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
                </>
              )}
            </svg>
          </button>

          {/* Subtle Divider */}
          <span
            aria-hidden="true"
            className="hidden md:block w-px h-4 bg-white/12 mx-0.5"
          />

          {/* Desktop Section Links */}
          <div className="hidden md:flex items-center gap-0.5 relative isolate">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[12.5px] font-space font-medium tracking-[0.01em] transition-colors duration-200 select-none cursor-pointer shrink-0 ${
                    isActive
                      ? "text-[#E5EBEA]"
                      : "text-[#E5EBEA]/65 hover:text-[#E5EBEA]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="bottomDockActive"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 z-0 rounded-full bg-[#0F2C28] border border-[#7FAEA6]/35 flex justify-center items-end overflow-hidden"
                    >
                      <span className="w-5 h-[2px] rounded-t-full bg-gradient-to-r from-[#E09A8D] to-[#7FAEA6]" />
                    </motion.div>
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Mobile Active Section + Drawer Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0F2C28] border border-[#7FAEA6]/30 text-[#E5EBEA] font-space text-[12px] font-medium cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#E09A8D]" />
            <span>{activeItem.label}</span>
          </button>

          {/* Right: Integrated CTA Pill */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="rounded-full bg-[#E09A8D] hover:bg-[#eab1a6] px-3.5 sm:px-4 py-1.5 text-[12px] font-space font-bold text-[#04100E] transition-colors duration-200 flex items-center gap-1 group select-none cursor-pointer shrink-0"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </nav>
      </div>
    </>
  );
}
