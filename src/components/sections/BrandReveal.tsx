"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function BrandReveal() {
  return (
    <section
      className="w-full relative bg-[#EAF1ED] text-[#0B1F1D] overflow-hidden select-none border-y border-[#7FAEA6]/30"
    >
      {/* Editorial Subtitle */}
      <div className="w-full text-center py-4 sm:py-5 border-b border-[#0B1F1D]/10 relative z-20 bg-[#EAF1ED]">
        <ScrollReveal delay={0} distance={10} duration={0.45}>
          <p className="text-[11px] sm:text-xs md:text-sm font-mono font-bold tracking-[0.25em] text-[#0B1F1D]/80 uppercase max-w-4xl mx-auto px-4 not-italic">
            TURNING COMPLEX PROBLEMS INTO CLEAN, HIGH-PERFORMANCE DIGITAL SOLUTIONS
          </p>
        </ScrollReveal>
      </div>

      {/* Main Presentation Canvas (Light Theme): Compact Spacing, Crisp Silhouette, Giant Green Outline Text */}
      <div
        className="relative w-full min-h-[340px] sm:min-h-[400px] md:min-h-[460px] lg:min-h-[500px] flex items-center justify-center overflow-hidden py-10 sm:py-14"
      >
        {/* Subtle Ambient Emerald Backlight Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(127,174,166,0.22)_0%,transparent_70%)] pointer-events-none z-10" />

        {/* FAINT SILHOUETTE */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-10">
          <Image
            src="/yusra_profile1.webp"
            alt="Silhouette"
            width={540}
            height={540}
            quality={75}
            loading="lazy"
            className="w-[300px] sm:w-[400px] md:w-[480px] lg:w-[540px] h-auto object-contain opacity-25 grayscale select-none"
          />
        </div>

        {/* PRIMARY HEADLINE: OPPOSING EDITORIAL GLIDE & SUBTLE HOVER TINT */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-6xl mx-auto w-full">
          <div className="space-y-0 sm:space-y-1 select-none w-full">
            <motion.h2
              initial={{ opacity: 0, x: -36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[112px] 2xl:text-[132px] font-black font-space tracking-tight uppercase leading-[0.88] block not-italic text-transparent hover:text-[#164E43]/15 transition-colors duration-300"
              style={{
                WebkitTextStroke: "2.8px #164E43",
              }}
            >
              BUILT TO SCALE
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[112px] 2xl:text-[132px] font-black font-space tracking-tight uppercase leading-[0.88] block not-italic text-transparent hover:text-[#164E43]/15 transition-colors duration-300"
              style={{
                WebkitTextStroke: "2.8px #164E43",
              }}
            >
              BUILT TO LAST
            </motion.h2>
          </div>

          {/* Clean Flat Editorial Sub-Line */}
          <ScrollReveal delay={0.18} distance={12} duration={0.5}>
            <div className="mt-5 sm:mt-7 flex items-center justify-center gap-3 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-[#164E43]" />
              <p className="text-[10px] sm:text-xs md:text-sm font-mono font-bold tracking-[0.25em] text-[#164E43] uppercase not-italic">
                FAST EXECUTION • CLEAN ARCHITECTURE • REAL RESULTS
              </p>
              <span className="w-1.5 h-1.5 rounded-full bg-[#164E43]" />
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
