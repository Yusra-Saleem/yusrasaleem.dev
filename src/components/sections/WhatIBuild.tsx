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
  tools: string[];
}

const capabilities: BuildCapability[] = [
  {
    id: "agentic-ai",
    title: "Agentic AI Development",
    aiFirst: true,
    accent: "#E09A8D",
    description:
      "I design and deploy autonomous AI agents that work 24/7 — hunting leads, qualifying prospects, nurturing conversations, and triggering actions without human intervention. Using n8n, OpenAI Agents SDK, and MCP, I build multi-step pipelines that think, decide, and act on your behalf.",
    tools: ["OpenAI Agents SDK", "MCP", "n8n", "Python", "FastAPI"],
  },
  {
    id: "ai-workflow",
    title: "AI Workflow Automation",
    aiFirst: true,
    accent: "#7FAEA6",
    description:
      "I architect end-to-end automated operations connecting your databases, webhooks, emails, and RAG retrieval services — eliminating manual copy-pasting and executing multi-step tasks reliably in production.",
    tools: ["FastAPI", "Pydantic", "Qdrant Vector DB", "n8n", "PostgreSQL"],
  },
  {
    id: "frontend-dev",
    title: "Front End Development",
    accent: "#7FAEA6",
    description:
      "Engineering responsive, high-speed React 19 and Next.js 15 interfaces with modular TypeScript architecture, Shadcn UI design systems, and GPU-composited animations tuned for 60/120fps scrolling.",
    tools: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Shadcn UI", "Framer Motion"],
  },
  {
    id: "ecommerce-dev",
    title: "E-Commerce Web Development",
    accent: "#E09A8D",
    description:
      "Building conversion-driven retail storefronts, multi-category marketplaces, and booking platforms backed by Sanity CMS content pipelines, real-time inventory state, and Stripe checkout transactions.",
    tools: ["Next.js 15", "Sanity CMS", "Stripe", "PostgreSQL", "Prisma ORM"],
  },
  {
    id: "ai-interfaces",
    title: "AI-Powered Web Interfaces",
    aiFirst: true,
    accent: "#7FAEA6",
    description:
      "Integrating citation-verified Qdrant RAG chat assistants, OCR document intelligence, and Gemini-powered web workflows directly into interactive dashboards and Docusaurus knowledge portals.",
    tools: ["Qdrant DB", "FastEmbed", "Docusaurus", "Gemini API", "Streamlit"],
  },
  {
    id: "landing-branding",
    title: "Landing Pages & Branding Websites",
    accent: "#E09A8D",
    description:
      "Designing crisp, high-contrast editorial landing pages, agency sites, and developer consoles with structured SEO metadata, custom typography, and clear conversion paths deployed on Vercel.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
];

// Verified tech stack directly matching Yusra-Saleem GitHub repositories & profile README
const TECH_ROW_1: string[] = [
  "OpenAI Agents SDK",
  "Model Context Protocol (MCP)",
  "Multi-Agent Swarms",
  "Deterministic RAG",
  "Qdrant Vector DB",
  "FastEmbed",
  "n8n Workflows",
  "Gemini API",
  "OCR Document AI",
  "OpenAI API",
];

const TECH_ROW_2: string[] = [
  "Next.js 15 (App Router)",
  "React 19",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Shadcn UI",
  "Framer Motion",
  "React Hook Form",
  "Docusaurus",
  "Sanity CMS",
  "Stripe Payments",
  "Streamlit",
];

const TECH_ROW_3: string[] = [
  "Python",
  "FastAPI",
  "Uvicorn",
  "Pydantic",
  "Node.js",
  "PostgreSQL",
  "Neon Postgres",
  "Supabase",
  "Prisma ORM",
  "SQLAlchemy",
  "Alembic",
  "Zod",
  "JWT & Better Auth",
  "NextAuth.js",
  "Docker",
  "AWS (EC2, S3)",
  "Vercel",
  "GitHub Actions CI/CD",
  "Pandas & NumPy",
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
            Production autonomous AI agents, workflow automation, RAG engines, and full-stack Next.js platforms backed by my verified GitHub stack.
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

          {/* TECH STACK & SKILLS SLIDING MATRIX (VERIFIED GITHUB STACK) */}
          <div className="pt-4 border-t border-white/10 space-y-2 w-full max-w-md relative overflow-hidden">
            {/* Left & Right Soft Seamless Feather Overlays */}
            <div className="pointer-events-none absolute left-0 inset-y-0 w-12 bg-gradient-to-r from-[#0B1F1D] to-transparent z-20" />
            <div className="pointer-events-none absolute right-0 inset-y-0 w-12 bg-gradient-to-l from-[#0B1F1D] to-transparent z-20" />

            <div className="flex items-center mb-1.5 px-0.5 relative z-10">
              <span className="text-[10.5px] font-space font-semibold uppercase tracking-[0.2em] text-[#7FAEA6] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7FAEA6]/70 border border-[#7FAEA6]" />
                GITHUB TECH STACK
              </span>
            </div>

            {/* Row 1: Agentic AI, Automation & RAG */}
            <div className="relative w-full overflow-hidden">
              <InfiniteSlider gap={8} duration={75} className="w-full py-0.5">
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

            {/* Row 2: Frontend, UI & E-Commerce */}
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

            {/* Row 3: Backend, Databases & Cloud */}
            <div className="relative w-full overflow-hidden">
              <InfiniteSlider gap={8} duration={95} className="w-full py-0.5">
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

        {/* RIGHT COLUMN: JSX-TAGGED CAPABILITY ACCORDION (+ / − STYLE) */}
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
                      <div className="px-5 py-4 space-y-3">
                        <p className="text-[13px] text-foreground/85 leading-relaxed font-sans">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-1 rounded-[4px] bg-[#0B1F1D] border border-white/10 text-[10.5px] font-mono text-secondary/90 font-medium"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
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
