"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import InteractiveButton from "@/components/ui/InteractiveButton";
import { InfiniteSlider } from "@/components/ui/InfiniteSlider";

interface BuildCapability {
  id: string;
  title: string;
  aiFirst?: boolean;
  accent: string;
  description: string;
}

const capabilities: BuildCapability[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI Development",
    aiFirst: true,
    accent: "#E09A8D",
    description:
      "I build AI agents that reply to new leads, qualify real buyers, and handle routine follow-ups so your team never loses an inquiry.",
  },
  {
    id: "ai-workflow",
    title: "AI Workflow Automation",
    aiFirst: true,
    accent: "#7FAEA6",
    description:
      "I connect your forms, spreadsheets, emails, and tools so daily busywork runs automatically in the background without manual typing.",
  },
  {
    id: "ai-interfaces",
    title: "AI-Powered Web Interfaces",
    aiFirst: true,
    accent: "#7FAEA6",
    description:
      "I turn your company manuals, guides, and PDFs into a fast AI assistant so clients and staff get exact answers in seconds.",
  },
  {
    id: "ecommerce-dev",
    title: "E-Commerce Web Development",
    accent: "#E09A8D",
    description:
      "When your AI workflow also needs a client portal, booking page, or storefront, I build that supporting web layer cleanly.",
  },
];

// Exact tech stack from Yusra-Saleem GitHub profile README (AI & Agentic first)
const TECH_ROW_1: string[] = [
  "OpenAI Agents SDK",
  "Model Context Protocol (MCP)",
  "Multi-Agent Swarms",
  "Qdrant Vector DB",
  "FastEmbed",
  "RAG",
];

const TECH_ROW_2: string[] = [
  "Python",
  "FastAPI",
  "Uvicorn",
  "Pydantic",
  "Node.js",
  "PostgreSQL",
  "Neon Postgres",
  "Supabase",
  "Prisma",
  "SQLAlchemy",
  "Alembic",
  "Zod",
  "Docker",
  "AWS",
  "Vercel",
  "GitHub Actions",
  "Git",
];

const TECH_ROW_3: string[] = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "JavaScript",
  "SQL",
  "Tailwind CSS",
  "Framer Motion",
  "Shadcn UI",
  "React Hook Form",
  "Docusaurus",
  "Sanity",
  "JWT Auth",
  "NextAuth.js",
  "Better Auth",
  "Streamlit",
  "Pandas",
  "NumPy",
];

export default function WhatIBuild() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="what-i-build" className="w-full relative py-14 md:py-20 px-4 md:px-6 max-w-6xl mx-auto text-foreground font-sans">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">

        {/* LEFT COLUMN: EXECUTIVE HEADING & GITHUB TECH STACK */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#E09A8D]" />
            <span className="text-[11px] font-space font-bold uppercase tracking-[0.3em] text-[#E09A8D]">
              CAPABILITY MATRIX
            </span>
            <div className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#E09A8D]" />
          </div>

          <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase font-space leading-tight">
            <span className="text-foreground">WHAT I </span>
            <span className="text-[#E09A8D]">BUILD </span>
            <span className="text-foreground">&amp; </span>
            <span className="text-[#7FAEA6]">DEPLOY</span>
          </h2>

          <p className="text-xs md:text-sm text-foreground/75 font-sans leading-relaxed max-w-md">
            Custom AI agents and automated workflows built to take daily busywork off your team, with clean web tools when needed.
          </p>

          <div className="pt-1">
            <InteractiveButton
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              label="Discuss Architecture"
              hoverLabel="Discuss Architecture ↗"
              variant="primary"
              icon={<ArrowUpRight className="w-4 h-4 stroke-[2.5]" />}
              className="px-6 py-2.5 text-xs min-w-[190px]"
            />
          </div>

          {/* TECH STACK & SKILLS SLIDING MATRIX (EXACT GITHUB README STACK) */}
          <div className="pt-4 border-t border-white/10 space-y-2 w-full max-w-md relative overflow-hidden">
            {/* Left & Right Soft Feather Overlays */}
            <div className="pointer-events-none absolute left-0 inset-y-0 w-12 bg-gradient-to-r from-[#0B1F1D] to-transparent z-20" />
            <div className="pointer-events-none absolute right-0 inset-y-0 w-12 bg-gradient-to-l from-[#0B1F1D] to-transparent z-20" />

            <div className="flex items-center mb-1.5 px-0.5 relative z-10">
              <span className="text-[10.5px] font-space font-semibold uppercase tracking-[0.2em] text-[#7FAEA6] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7FAEA6]/70 border border-[#7FAEA6]" />
                GITHUB TECH STACK
              </span>
            </div>

            {/* Row 1: AI & Agentic Systems */}
            <div className="relative w-full overflow-hidden">
              <InfiniteSlider gap={8} duration={55} className="w-full py-0.5">
                {TECH_ROW_1.map((tech, idx) => (
                  <span
                    key={`r1-${idx}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] bg-[#071917]/90 hover:bg-[#0E2825] border border-white/[0.08] hover:border-[#7FAEA6]/40 text-[11px] sm:text-[11.5px] font-sans font-medium text-foreground/85 hover:text-white transition-colors duration-150 shrink-0 cursor-default select-none tracking-normal"
                  >
                    {tech}
                  </span>
                ))}
              </InfiniteSlider>
            </div>

            {/* Row 2: Backend, Databases & Cloud */}
            <div className="relative w-full overflow-hidden">
              <InfiniteSlider gap={8} duration={85} reverse className="w-full py-0.5">
                {TECH_ROW_2.map((tech, idx) => (
                  <span
                    key={`r2-${idx}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] bg-[#071917]/90 hover:bg-[#0E2825] border border-white/[0.08] hover:border-[#7FAEA6]/40 text-[11px] sm:text-[11.5px] font-sans font-medium text-foreground/85 hover:text-white transition-colors duration-150 shrink-0 cursor-default select-none tracking-normal"
                  >
                    {tech}
                  </span>
                ))}
              </InfiniteSlider>
            </div>

            {/* Row 3: Frontend & Platforms */}
            <div className="relative w-full overflow-hidden">
              <InfiniteSlider gap={8} duration={80} className="w-full py-0.5">
                {TECH_ROW_3.map((tech, idx) => (
                  <span
                    key={`r3-${idx}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] bg-[#071917]/90 hover:bg-[#0E2825] border border-white/[0.08] hover:border-[#7FAEA6]/40 text-[11px] sm:text-[11.5px] font-sans font-medium text-foreground/85 hover:text-white transition-colors duration-150 shrink-0 cursor-default select-none tracking-normal"
                  >
                    {tech}
                  </span>
                ))}
              </InfiniteSlider>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RELEVANT JSX-TAGGED CAPABILITY ACCORDION */}
        <div className="lg:col-span-7 space-y-2.5">
          {capabilities.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.id}
                className={`relative bg-[#040E0D] border rounded-[6px] transition-colors duration-200 shadow-lg overflow-hidden ${
                  isOpen
                    ? "border-white/30 bg-[#061816] ring-1 ring-white/10"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                {/* LEFT ACCENT BAR */}
                <div
                  className="absolute top-0 left-0 bottom-0 w-[3px] rounded-l-[6px] transition-opacity duration-200"
                  style={{
                    backgroundColor: item.accent,
                    opacity: isOpen ? 1 : 0.35,
                  }}
                />

                {/* ACCORDION HEADER BUTTON */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="space-y-1.5 pr-4">
                    {item.aiFirst && (
                      <span
                        className="inline-block font-mono text-[9px] font-bold uppercase tracking-[0.22em] px-2 py-0.5 rounded border"
                        style={{
                          color: item.accent,
                          borderColor: `${item.accent}45`,
                          backgroundColor: `${item.accent}12`,
                        }}
                      >
                        AI-FIRST
                      </span>
                    )}

                    <h3 className="text-sm sm:text-base md:text-[17px] font-mono font-bold text-foreground group-hover:text-white transition-colors tracking-tight">
                      <span style={{ color: item.accent }}>&lt;</span>
                      {item.title}
                      <span style={{ color: item.accent }}> /&gt;</span>
                    </h3>
                  </div>

                  <div
                    className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      borderColor: isOpen ? `${item.accent}60` : undefined,
                      color: isOpen ? item.accent : "rgba(229,235,234,0.65)",
                      backgroundColor: isOpen ? `${item.accent}15` : undefined,
                    }}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* ACCORDION EXPANDABLE BODY */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-white/10 bg-black/35"
                    >
                      <div className="px-5 py-4">
                        <p className="text-[13px] text-foreground/85 leading-relaxed font-sans">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
}
