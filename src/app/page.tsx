import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import TopNavbar from "@/components/navigation/TopNavbar";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhatIBuild from "@/components/sections/WhatIBuild";
import Projects from "@/components/sections/Projects";
import BrandReveal from "@/components/sections/BrandReveal";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground relative w-full overflow-x-hidden pb-0">
      
      {/* 1. DUAL NAV WORKSPACE */}
      <TopNavbar />
      <Navbar />

      {/* 2. MAIN CONTAINER */}
      <main className="relative z-10 w-full pt-14">
        
        {/* Section 1: Hero (Overview Intro) */}
        <section id="hero" className="w-full flex items-center justify-center pt-2 pb-0 px-6 md:px-12 border-b border-secondary/5">
          <Hero />
        </section>

        {/* Section 1.5: The Manifesto / Scroll Sequence Hero Transition */}
        <section id="manifesto" className="w-full">
          <Manifesto />
        </section>

        {/* Section 2: Sandbox (Interactive Agents Sandbox) */}
        <section id="solutions" className="min-h-[85vh] w-full flex items-center justify-center py-20 px-6 md:px-12 border-b border-secondary/5">
          <About />
        </section>

        {/* Section 3: Solutions Provided */}
        <section id="services" className="w-full">
          <Services />
        </section>

        {/* Section 4: What I Build & Deploy Matrix */}
        <section id="build" className="w-full flex items-center justify-center py-16 px-6 md:px-12 border-b border-secondary/5">
          <WhatIBuild />
        </section>

        {/* Section 5: Featured Systems (Projects & Case Study Drawer) */}
        <section id="projects" className="min-h-[85vh] w-full flex items-center justify-center py-20 px-6 md:px-12 border-b border-secondary/5">
          <Projects />
        </section>

        {/* Section 5.5: Brand Reveal Showcase (Helmut Inspired) */}
        <section id="reveal" className="w-full">
          <BrandReveal />
        </section>

        {/* Section 6: Verified Client Testimonials & Impact */}
        <section id="testimonials" className="w-full flex items-center justify-center py-10 md:py-14 px-4 md:px-12 border-b border-secondary/5">
          <Testimonials />
        </section>

        {/* Section 7: Direct Contact & Discussion Console */}
        <section id="contact" className="w-full flex items-center justify-center py-16 px-6 md:px-12">
          <Contact />
        </section>

      </main>

      {/* Architectural Studio Footer (Plannior-inspired depth & watermark without nav links) */}
      <footer className="relative w-full bg-[#030B0A] overflow-hidden pt-12 pb-8 px-6 md:px-12">
        {/* Top Glowing Gradient Hairline Divider */}
        <div
          aria-hidden="true"
          className="max-w-4xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#7FAEA6]/45 via-[#E09A8D]/40 to-transparent mb-12"
        />

        {/* Subtle Atmospheric Top Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[220px] opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(127, 174, 166, 0.25) 0%, rgba(224, 154, 141, 0.08) 45%, transparent 75%)",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10">
          {/* Left: Brand Signature + Short Line */}
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 fill-none stroke-current stroke-[2.2] text-[#7FAEA6] shrink-0"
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
              <span aria-hidden="true" className="h-4 w-[1.5px] bg-[#7FAEA6]/35" />
              <span className="font-space font-semibold text-[16px] tracking-[-0.02em] text-[#E5EBEA]">
                Yusra Saleem
              </span>
            </div>

            <p className="text-[13px] text-[#E5EBEA]/60 leading-relaxed font-sans">
              Reliable AI agents and automated workflows built to take daily busywork off your team.
            </p>
          </div>

          {/* Right: Crisp Squared Social Icon Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/Yusra-Saleem"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg bg-[#081917] border border-[#7FAEA6]/25 hover:border-[#7FAEA6] text-[#E5EBEA]/75 hover:text-[#7FAEA6] transition-colors flex items-center justify-center"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/yusra-saleem-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-[#081917] border border-[#7FAEA6]/25 hover:border-[#7FAEA6] text-[#E5EBEA]/75 hover:text-[#7FAEA6] transition-colors flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:yusrasaleem679@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-lg bg-[#081917] border border-[#E09A8D]/30 hover:border-[#E09A8D] text-[#E5EBEA]/75 hover:text-[#E09A8D] transition-colors flex items-center justify-center"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Giant Atmospheric Background Wordmark */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden flex justify-center items-end select-none pointer-events-none pt-2 pb-1"
        >
          <span className="font-space font-black uppercase tracking-[-0.03em] leading-[0.82] text-[12.5vw] sm:text-[10.5vw] md:text-[9.5vw] text-[#7FAEA6]/[0.07] whitespace-nowrap">
            YUSRA SALEEM
          </span>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="relative z-10 max-w-6xl mx-auto pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] font-mono text-[#7FAEA6]/65 sm:pr-12">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} Yusra Saleem &bull; Built by{" "}
            <span className="text-[#E09A8D] font-semibold">Yusra Saleem</span>{" "}
            &bull; All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
