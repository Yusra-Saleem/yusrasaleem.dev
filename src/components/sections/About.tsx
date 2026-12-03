"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SandboxMode = "traditional" | "healing" | "multiagent";

const About = () => {
  const [activeMode, setActiveMode] = useState<SandboxMode>("healing");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Reset hovered node when switching modes
  useEffect(() => {
    setHoveredNode(null);
  }, [activeMode]);

  const getPathStatus = (from: string, to: string) => {
    if (!hoveredNode) return "normal";
    if (hoveredNode === from || hoveredNode === to) return "highlighted";
    return "faded";
  };

  const getPathStyles = (status: "normal" | "highlighted" | "faded", colorType: "teal" | "accent" | "green") => {
    const colors = {
      teal: { stroke: "#7FAEA6", highlight: "#7FAEA6" },
      accent: { stroke: "#E09A8D", highlight: "#E09A8D" },
      green: { stroke: "#52D3A2", highlight: "#52D3A2" },
    };
    
    const activeColor = colors[colorType];
    
    if (status === "highlighted") {
      return {
        stroke: activeColor.highlight,
        strokeWidth: 2.2,
        strokeOpacity: 1.0,
      };
    } else if (status === "faded") {
      return {
        stroke: activeColor.stroke,
        strokeWidth: 1.0,
        strokeOpacity: 0.12,
      };
    } else {
      return {
        stroke: activeColor.stroke,
        strokeWidth: 1.5,
        strokeOpacity: 0.5,
      };
    }
  };

  const getPathOpacity = (from: string, to: string) => {
    if (!hoveredNode) return 0.75;
    if (hoveredNode === from || hoveredNode === to) return 1.0;
    return 0.12;
  };

  const getNodeClasses = (id: string, activeColor: "teal" | "accent" | "green") => {
    const isHovered = hoveredNode === id;
    const isAnyHovered = hoveredNode !== null;
    const isDimmed = isAnyHovered && !isHovered;
    
    let borderStyle = "border-secondary/35 font-mono";
    let glowStyle = "shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]";
    
    if (isHovered) {
      if (activeColor === "teal") {
        borderStyle = "border-secondary";
        glowStyle = "shadow-[0_0_15px_rgba(127,174,166,0.3)]";
      } else if (activeColor === "accent") {
        borderStyle = "border-accent";
        glowStyle = "shadow-[0_0_15px_rgba(224,154,141,0.3)]";
      } else {
        borderStyle = "border-[#52D3A2]";
        glowStyle = "shadow-[0_0_15px_rgba(82,211,162,0.3)]";
      }
    }
    
    return `w-full h-full rounded-lg bg-[#0F2826]/95 border flex items-center gap-2 px-2.5 py-1.5 overflow-hidden transition-all duration-300 ${borderStyle} ${glowStyle} ${
      isDimmed ? "opacity-35" : "opacity-100"
    }`;
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-16 relative text-left font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* ==================== LEFT COLUMN: BIOGRAPHY & STACK ==================== */}
        <div className="lg:col-span-5 space-y-8">


          {/* Persona Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#E09A8D]" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-[#E09A8D]">
                WHY WORK WITH ME
              </span>
              <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#E09A8D]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase font-space text-foreground leading-[1.15]">
              Yusra Saleem
            </h2>
            <p className="text-sm font-mono font-bold tracking-wider text-secondary uppercase">
              AI Agents &amp; Business Automation Developer
            </p>
          </div>

          {/* Design Philosophy Quote */}
          <div className="relative pl-4 border-l-2 border-accent/40 py-1">
            <p className="text-sm italic font-sans text-foreground/90 leading-relaxed">
              &ldquo;You do not need another complicated tool to check every morning. You need AI that finishes the daily busywork for you.&rdquo;
            </p>
          </div>

          {/* Biography */}
          <p className="text-[13.5px] text-foreground/90 leading-relaxed font-sans font-normal">
            Most teams lose hours every week sorting inquiries by hand, chasing follow-ups, and digging through files for simple answers. Certified in Agentic and Generative AI through GIAIC, I build <span className="text-secondary font-bold">reliable AI agents and automated workflows</span> that handle routine messages, answer client questions from your own documents, and keep work moving cleanly.
          </p>

          {/* Key Proof Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/[0.06]">
            <div className="px-4 py-3 bg-[#0B1F1D]/95 border border-secondary/35 rounded-[6px]">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-secondary/90 block font-bold mb-1">
                Certified AI
              </span>
              <span className="text-[13px] font-space font-extrabold text-foreground tracking-tight">
                GIAIC Program
              </span>
            </div>

            <div className="px-4 py-3 bg-[#0B1F1D]/95 border border-accent/35 rounded-[6px]">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent/90 block font-bold mb-1">
                Open Source
              </span>
              <span className="text-[13px] font-space font-extrabold text-foreground tracking-tight">
                40+ Projects
              </span>
            </div>

            <div className="px-4 py-3 bg-[#0B1F1D]/95 border border-white/15 rounded-[6px]">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-foreground/60 block font-bold mb-1">
                Work Style
              </span>
              <span className="text-[13px] font-space font-extrabold text-foreground tracking-tight">
                Direct &amp; Remote
              </span>
            </div>
          </div>

        </div>

        {/* ==================== RIGHT COLUMN: INTERACTIVE AGENT SANDBOX ==================== */}
        <div className="lg:col-span-7 space-y-8 relative pl-2 lg:pl-6">
          
          {/* Header */}
          <div className="space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-secondary block font-bold">
              SYSTEM ORCHESTRATION
            </span>
            <h3 className="text-xl font-bold uppercase font-space text-foreground">
              Autonomous Workflows
            </h3>
            <p className="text-xs text-foreground/90 leading-relaxed font-normal">
              Pick a mode below to see how safe AI workflows, multi-agent task handoffs, and web apps handle your work cleanly.
            </p>
          </div>

          {/* Mode Switcher Pill */}
          <div className="inline-flex flex-nowrap items-center border border-secondary/15 rounded-full p-1 bg-[#0C2220]/95 w-fit max-w-full relative z-10 gap-1 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveMode("healing")}
              className={`py-1.5 px-3 sm:px-4 rounded-full text-[9.5px] sm:text-[10.5px] font-mono tracking-[0.04em] sm:tracking-wider uppercase whitespace-nowrap transition-all duration-300 relative cursor-pointer text-center shrink-0 ${
                activeMode === "healing" ? "text-[#0B1F1D] font-extrabold" : "text-foreground/85 hover:text-foreground font-bold"
              }`}
            >
              {activeMode === "healing" && (
                <motion.div
                  layoutId="sandboxToggle"
                  className="absolute inset-0 bg-accent rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              Validated AI
            </button>
            <button
              onClick={() => setActiveMode("multiagent")}
              className={`py-1.5 px-3 sm:px-4 rounded-full text-[9.5px] sm:text-[10.5px] font-mono tracking-[0.04em] sm:tracking-wider uppercase whitespace-nowrap transition-all duration-300 relative cursor-pointer text-center shrink-0 ${
                activeMode === "multiagent" ? "text-[#0B1F1D] font-extrabold" : "text-foreground/85 hover:text-foreground font-bold"
              }`}
            >
              {activeMode === "multiagent" && (
                <motion.div
                  layoutId="sandboxToggle"
                  className="absolute inset-0 bg-[#52D3A2] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              Multi-Agent Teams
            </button>
            <button
              onClick={() => setActiveMode("traditional")}
              className={`py-1.5 px-3 sm:px-4 rounded-full text-[9.5px] sm:text-[10.5px] font-mono tracking-[0.04em] sm:tracking-wider uppercase whitespace-nowrap transition-all duration-300 relative cursor-pointer text-center shrink-0 ${
                activeMode === "traditional" ? "text-[#0B1F1D] font-extrabold" : "text-foreground/85 hover:text-foreground font-bold"
              }`}
            >
              {activeMode === "traditional" && (
                <motion.div
                  layoutId="sandboxToggle"
                  className="absolute inset-0 bg-secondary rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              Full-Stack SaaS
            </button>
          </div>

          {/* ==================== CANVAS SIMULATOR (UNIFIED VECTOR SPACE) ==================== */}
          <div className="w-full h-[290px] md:h-[350px] bg-[#0C211F]/90 border border-secondary/15 rounded-xl relative overflow-hidden flex items-center justify-center pt-9 pb-3 px-3 sm:px-4">
            
            {/* Top-Right Interactive Hint Badge */}
            <div className="absolute top-2.5 right-3 z-30 px-2 py-0.5 rounded bg-[#071816]/95 border border-secondary/20 pointer-events-none">
              <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-widest text-secondary font-bold">
                HOVER NODES TO TRACE FLOW
              </span>
            </div>

            {/* Lightweight radial gradient backdrop */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-25 transition-opacity duration-500"
              style={{
                background: activeMode === "traditional"
                  ? "radial-gradient(circle at center, rgba(224,154,141,0.35) 0%, transparent 65%)"
                  : activeMode === "healing"
                  ? "radial-gradient(circle at center, rgba(127,174,166,0.35) 0%, transparent 65%)"
                  : "radial-gradient(circle at center, rgba(82,211,162,0.35) 0%, transparent 65%)"
              }}
            />

            {/* SVG drawing containing ALL elements (paths, text labels, and glass nodes) */}
            <svg 
              className="w-full h-full relative z-10 overflow-visible" 
              viewBox="0 0 500 250" 
              preserveAspectRatio="xMidYMid meet"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#7FAEA6" />
                </marker>
                <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#E09A8D" />
                </marker>
                <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#52D3A2" />
                </marker>
              </defs>

              <AnimatePresence mode="wait">
                
                {/* MODE 1: STANDARD SOFTWARE (FULL-STACK SAAS BILLING WORKFLOW) */}
                {activeMode === "traditional" && (
                  <motion.g
                    key="traditional"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Architectural Flow Lines */}
                    <line 
                      x1="170" y1="50" x2="324" y2="50" 
                      markerEnd="url(#arrow-teal)"
                      style={getPathStyles(getPathStatus("client", "fastapi"), "teal")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="100" y1="72" x2="100" y2="152" 
                      markerEnd="url(#arrow-accent)"
                      style={getPathStyles(getPathStatus("client", "stripe"), "accent")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="170" y1="168" x2="324" y2="62" 
                      markerEnd="url(#arrow-green)"
                      style={getPathStyles(getPathStatus("stripe", "fastapi"), "green")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="400" y1="72" x2="400" y2="152" 
                      markerEnd="url(#arrow-teal)"
                      style={getPathStyles(getPathStatus("fastapi", "postgres"), "teal")}
                      className="transition-all duration-300"
                    />
                    
                    {/* Pathway Labels */}
                    <g opacity={getPathOpacity("client", "fastapi")} className="transition-opacity duration-300">
                      <rect x="220" y="43" width="54" height="14" rx="2" fill="#0D2220" />
                      <text x="247" y="53" textAnchor="middle" className="text-[8.5px] font-mono fill-secondary font-bold uppercase tracking-[0.04em]">Request</text>
                    </g>
                    
                    <g opacity={getPathOpacity("client", "stripe")} className="transition-opacity duration-300">
                      <rect x="64" y="104" width="72" height="14" rx="2" fill="#0D2220" />
                      <text x="100" y="114" textAnchor="middle" className="text-[8.5px] font-mono fill-accent font-bold uppercase tracking-[0.04em]">1. Checkout</text>
                    </g>
                    
                    <g opacity={getPathOpacity("stripe", "fastapi")} className="transition-opacity duration-300">
                      <rect x="213" y="106" width="68" height="14" rx="2" fill="#0D2220" />
                      <text x="247" y="116" textAnchor="middle" className="text-[8.5px] font-mono fill-[#52D3A2] font-bold uppercase tracking-[0.04em]">2. Confirm</text>
                    </g>
                    
                    <g opacity={getPathOpacity("fastapi", "postgres")} className="transition-opacity duration-300">
                      <rect x="371" y="104" width="58" height="14" rx="2" fill="#0D2220" />
                      <text x="400" y="114" textAnchor="middle" className="text-[8.5px] font-mono fill-secondary font-bold uppercase tracking-[0.04em]">3. Save</text>
                    </g>

                    {/* Glowing Pulses along hovered pathways */}
                    {getPathStatus("client", "fastapi") === "highlighted" && (
                      <circle r={3.5} fill="#7FAEA6">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 170 50 L 324 50" />
                      </circle>
                    )}
                    {getPathStatus("client", "stripe") === "highlighted" && (
                      <circle r={3.5} fill="#E09A8D">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 100 72 L 100 152" />
                      </circle>
                    )}
                    {getPathStatus("stripe", "fastapi") === "highlighted" && (
                      <circle r={3.5} fill="#52D3A2">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 170 168 L 324 62" />
                      </circle>
                    )}
                    {getPathStatus("fastapi", "postgres") === "highlighted" && (
                      <circle r={3.5} fill="#7FAEA6">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 400 72 L 400 152" />
                      </circle>
                    )}

                    {/* Node 1: Client Page */}
                    <foreignObject 
                      x="26" y="28" width="144" height="44"
                      onMouseEnter={() => setHoveredNode("client")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("client", "teal")}>
                        <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.003 9.003 0 008.354-5.646 9.003 9.003 0 00-8.354.004M12 3a9 9 0 00-9 9 9 9 0 009 9M12 3v18m-9-9h18" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-secondary/75 uppercase block font-medium truncate">Front End</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Client Page</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 2: Order Flow */}
                    <foreignObject 
                      x="330" y="28" width="144" height="44"
                      onMouseEnter={() => setHoveredNode("fastapi")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("fastapi", "teal")}>
                        <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3V7.5a3 3 0 013-3h13.5a3 3 0 013 3v3.75a3 3 0 01-3 3m-13.5 0v3.75a3 3 0 003 3h13.5a3 3 0 003-3v-3.75m-16.5-3H3m18 0h3M12 4.5v15m0-15a3 3 0 01-3 3m3-3a3 3 0 003 3" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-secondary/75 uppercase block font-medium truncate">Backend</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Order Flow</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 3: Payments */}
                    <foreignObject 
                      x="26" y="158" width="144" height="44"
                      onMouseEnter={() => setHoveredNode("stripe")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("stripe", "accent")}>
                        <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-5.625-12h17.25c.621 0 1.125.504 1.125 1.125v13.5c0 .621-.504 1.125-1.125 1.125H3.375a1.125 1.125 0 01-1.125-1.125V3.75c0-.621.504-1.125 1.125-1.125z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-accent/85 uppercase block font-medium truncate">Billing</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Payments</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 4: Saved Record */}
                    <foreignObject 
                      x="330" y="158" width="144" height="44"
                      onMouseEnter={() => setHoveredNode("postgres")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("postgres", "teal")}>
                        <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694 4.125-8.25 4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125M20.25 13.875v3.75m-16.5-3.75v3.75" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-secondary/75 uppercase block font-medium truncate">Storage</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Saved Record</span>
                        </div>
                      </div>
                    </foreignObject>
                  </motion.g>
                )}

                {/* MODE 2: SELF-HEALING AI (EXCEPTION GUARDRAIL LOOP) */}
                {activeMode === "healing" && (
                  <motion.g
                    key="healing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Input to Rule Check */}
                    <line 
                      x1="146" y1="115" x2="180" y2="62" 
                      markerEnd="url(#arrow-teal)" 
                      style={getPathStyles(getPathStatus("trigger", "exception"), "teal")}
                      className="transition-all duration-300"
                    />
                    
                    {/* Loops (Down and Up) */}
                    <line 
                      x1="258" y1="74" x2="258" y2="174" 
                      markerEnd="url(#arrow-accent)" 
                      style={getPathStyles(getPathStatus("exception", "healer"), "accent")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="242" y1="176" x2="242" y2="76" 
                      markerEnd="url(#arrow-green)" 
                      style={getPathStyles(getPathStatus("healer", "exception"), "green")}
                      className="transition-all duration-300"
                    />
                    
                    {/* Rule Check to Clean Output */}
                    <line 
                      x1="316" y1="58" x2="350" y2="115" 
                      markerEnd="url(#arrow-green)" 
                      style={getPathStyles(getPathStatus("exception", "success"), "green")}
                      className="transition-all duration-300"
                    />

                    {/* Visual Flow Labels */}
                    <g opacity={getPathOpacity("trigger", "exception")} className="transition-opacity duration-300">
                      <rect x="112" y="83" width="76" height="14" rx="2" fill="#0D2220" />
                      <text x="150" y="93" textAnchor="middle" className="text-[8.5px] font-mono fill-secondary/85 font-bold uppercase tracking-[0.04em]">Ingest Data</text>
                    </g>
                    
                    {/* Side-by-side loop labels */}
                    <text 
                      x="268" y="128" textAnchor="start" 
                      opacity={getPathOpacity("exception", "healer")}
                      className="text-[8.5px] font-mono fill-accent font-bold uppercase tracking-[0.04em] transition-opacity duration-300"
                    >
                      Check Fails
                    </text>
                    <text 
                      x="232" y="128" textAnchor="end" 
                      opacity={getPathOpacity("healer", "exception")}
                      className="text-[8.5px] font-mono fill-[#52D3A2] font-bold uppercase tracking-[0.04em] transition-opacity duration-300"
                    >
                      Auto-Fix
                    </text>
                    
                    <g opacity={getPathOpacity("exception", "success")} className="transition-opacity duration-300">
                      <rect x="304" y="81" width="66" height="14" rx="2" fill="#0D2220" />
                      <text x="337" y="91" textAnchor="middle" className="text-[8.5px] font-mono fill-[#52D3A2] font-bold uppercase tracking-[0.04em]">Save Data</text>
                    </g>

                    {/* SVG Pulses traveling along hovered paths */}
                    {getPathStatus("trigger", "exception") === "highlighted" && (
                      <circle r={3.8} fill="#7FAEA6">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 146 115 L 180 62" />
                      </circle>
                    )}
                    {getPathStatus("exception", "healer") === "highlighted" && (
                      <circle r={3.8} fill="#E09A8D">
                        <animateMotion dur="1.2s" repeatCount="indefinite" path="M 258 74 L 258 174" />
                      </circle>
                    )}
                    {getPathStatus("healer", "exception") === "highlighted" && (
                      <circle r={3.8} fill="#52D3A2">
                        <animateMotion dur="1.2s" repeatCount="indefinite" path="M 242 176 L 242 76" />
                      </circle>
                    )}
                    {getPathStatus("exception", "success") === "highlighted" && (
                      <circle r={3.8} fill="#52D3A2">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 316 58 L 350 115" />
                      </circle>
                    )}

                    {/* Node 1: Raw Input */}
                    <foreignObject 
                      x="10" y="103" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("trigger")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("trigger", "teal")}>
                        <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-secondary/75 uppercase block font-medium truncate">Intake</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Raw Input</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 2: Rule Check */}
                    <foreignObject 
                      x="182" y="28" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("exception")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("exception", "accent")}>
                        <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-accent/80 uppercase block font-medium truncate">Guard</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Rule Check</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 3: Auto Fix */}
                    <foreignObject 
                      x="182" y="178" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("healer")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("healer", "green")}>
                        <svg className="w-3.5 h-3.5 text-[#52D3A2] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21m0 0l-1.813-5.096m1.813 5.096h12.5M14.5 12h.007v.007H14.5V12zm0 3.5h.007v.007H14.5v-.007zm-7.5-6h.007v.007H7V9.5zm0 3.5h.007v.007H7V13zm0 3.5h.007v.007H7v-.007zm14.5-7h.007v.007H21.5V9.5zm0 3.5h.007v.007H21.5V13zm-3.5-3.5h.007v.007h-.007V9.5zm0 3.5h.007v.007h-.007V13z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-[#52D3A2]/80 uppercase block font-medium truncate">Retry</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Auto Fix</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Node 4: Clean Output */}
                    <foreignObject 
                      x="354" y="103" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("success")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("success", "green")}>
                        <svg className="w-3.5 h-3.5 text-[#52D3A2] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-[#52D3A2]/80 uppercase block font-medium truncate">Result</span>
                          <span className="text-[10px] font-space font-bold text-[#52D3A2] tracking-[0.02em] uppercase block whitespace-nowrap truncate">Clean Output</span>
                        </div>
                      </div>
                    </foreignObject>
                  </motion.g>
                )}

                {/* MODE 3: AI AGENT TEAMS (SPACIOUS HORIZONTAL BRANCHING ARCHITECTURE) */}
                {activeMode === "multiagent" && (
                  <motion.g
                    key="multiagent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Coordinator paths to helpers */}
                    <line 
                      x1="154" y1="112" x2="204" y2="58" 
                      markerEnd="url(#arrow-teal)" 
                      style={getPathStyles(getPathStatus("supervisor", "researcher"), "teal")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="154" y1="125" x2="342" y2="125" 
                      markerEnd="url(#arrow-accent)" 
                      style={getPathStyles(getPathStatus("supervisor", "coder"), "accent")}
                      className="transition-all duration-300"
                    />
                    <line 
                      x1="154" y1="138" x2="204" y2="192" 
                      markerEnd="url(#arrow-green)" 
                      style={getPathStyles(getPathStatus("supervisor", "verifier"), "green")}
                      className="transition-all duration-300"
                    />

                    {/* Visual Task Labels */}
                    <g opacity={getPathOpacity("supervisor", "researcher")} className="transition-opacity duration-300">
                      <rect x="135" y="79" width="68" height="14" rx="2" fill="#0D2220" />
                      <text x="169" y="89" textAnchor="middle" className="text-[8.5px] font-mono fill-secondary/90 font-bold uppercase tracking-[0.04em]">1. Lookup</text>
                    </g>
                    <g opacity={getPathOpacity("supervisor", "coder")} className="transition-opacity duration-300">
                      <rect x="210" y="118" width="76" height="14" rx="2" fill="#0D2220" />
                      <text x="248" y="128" textAnchor="middle" className="text-[8.5px] font-mono fill-accent font-bold uppercase tracking-[0.04em]">2. Prepare</text>
                    </g>
                    <g opacity={getPathOpacity("supervisor", "verifier")} className="transition-opacity duration-300">
                      <rect x="135" y="159" width="68" height="14" rx="2" fill="#0D2220" />
                      <text x="169" y="169" textAnchor="middle" className="text-[8.5px] font-mono fill-[#52D3A2] font-bold uppercase tracking-[0.04em]">3. Check</text>
                    </g>

                    {/* Data Pulses traveling along hovered paths */}
                    {getPathStatus("supervisor", "researcher") === "highlighted" && (
                      <circle r={3.8} fill="#7FAEA6">
                        <animateMotion dur="1.2s" repeatCount="indefinite" path="M 154 112 L 204 58 L 154 112" />
                      </circle>
                    )}
                    {getPathStatus("supervisor", "coder") === "highlighted" && (
                      <circle r={3.8} fill="#E09A8D">
                        <animateMotion dur="1.0s" repeatCount="indefinite" path="M 154 125 L 342 125 L 154 125" />
                      </circle>
                    )}
                    {getPathStatus("supervisor", "verifier") === "highlighted" && (
                      <circle r={3.8} fill="#52D3A2">
                        <animateMotion dur="1.4s" repeatCount="indefinite" path="M 154 138 L 204 192 L 154 138" />
                      </circle>
                    )}

                    {/* Hub Node: Coordinator */}
                    <foreignObject 
                      x="14" y="103" width="140" height="44"
                      onMouseEnter={() => setHoveredNode("supervisor")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("supervisor", "green")}>
                        <svg className="w-3.5 h-3.5 text-[#52D3A2] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94-3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-[#52D3A2]/80 uppercase block font-medium truncate">Lead</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Coordinator</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Sub Node A: Find Info */}
                    <foreignObject 
                      x="208" y="28" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("researcher")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("researcher", "teal")}>
                        <svg className="w-3.5 h-3.5 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-secondary/75 uppercase block font-medium truncate">Helper 1</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Find Info</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Sub Node B: Draft Reply */}
                    <foreignObject 
                      x="348" y="103" width="138" height="44"
                      onMouseEnter={() => setHoveredNode("coder")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("coder", "accent")}>
                        <svg className="w-3.5 h-3.5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-accent/80 uppercase block font-medium truncate">Helper 2</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Draft Reply</span>
                        </div>
                      </div>
                    </foreignObject>

                    {/* Sub Node C: Final Check */}
                    <foreignObject 
                      x="208" y="178" width="136" height="44"
                      onMouseEnter={() => setHoveredNode("verifier")}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="cursor-pointer"
                    >
                      <div className={getNodeClasses("verifier", "green")}>
                        <svg className="w-3.5 h-3.5 text-[#52D3A2] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                        </svg>
                        <div className="text-left leading-tight min-w-0">
                          <span className="text-[7.5px] font-mono text-[#52D3A2]/80 uppercase block font-medium truncate">Helper 3</span>
                          <span className="text-[10px] font-space font-bold text-foreground tracking-[0.02em] uppercase block whitespace-nowrap truncate">Final Check</span>
                        </div>
                      </div>
                    </foreignObject>
                  </motion.g>
                )}

              </AnimatePresence>

            </svg>

          </div>

          {/* ==================== OUTCOME DESCRIPTION BOX ==================== */}
          <div className="relative pl-6 text-left min-h-[105px] flex flex-col justify-center overflow-hidden py-2 bg-gradient-to-r from-accent/[0.02] via-accent/[0.005] to-transparent">
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/60 via-accent/15 to-transparent" />
            
            <AnimatePresence mode="wait">
              {activeMode === "traditional" && (
                <motion.div
                  key="desc-traditional"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2 font-sans relative z-10"
                >
                  {/* Floating index background (moved to the left) */}
                  <span className="text-[75px] font-space font-black text-accent/[0.03] absolute right-20 -bottom-6 select-none pointer-events-none tracking-tighter">
                    01
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <svg className="w-2.5 h-2.5 text-accent/70 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2-7.2-2.4 7.2-2.4z" />
                    </svg>
                    <span className="text-[9.5px] font-mono uppercase tracking-[0.32em] text-accent block font-extrabold">
                      SaaS Engineering
                    </span>
                  </div>
                  <p className="text-[13px] text-foreground/80 leading-[1.7] font-light pr-8">
                    <span className="text-foreground font-semibold border-b border-accent/25 pb-[1px]">Clean web and payment flow</span> when your AI agents also need a customer dashboard, order page, or simple booking portal.
                  </p>
                </motion.div>
              )}

              {activeMode === "healing" && (
                <motion.div
                  key="desc-healing"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2 font-sans relative z-10"
                >
                  {/* Floating index background (moved to the left) */}
                  <span className="text-[75px] font-space font-black text-accent/[0.03] absolute right-20 -bottom-6 select-none pointer-events-none tracking-tighter">
                    02
                  </span>

                  <div className="flex items-center gap-2">
                    <svg className="w-2.5 h-2.5 text-accent/70 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2-7.2-2.4 7.2-2.4z" />
                    </svg>
                    <span className="text-[9.5px] font-mono uppercase tracking-[0.32em] text-accent block font-extrabold">
                      Resilient Automation
                    </span>
                  </div>
                  <p className="text-[13px] text-foreground/80 leading-[1.7] font-light pr-8">
                    <span className="text-accent font-semibold border-b border-accent/25 pb-[1px]">Built-in safety checks</span> stop bad AI replies before they reach your customers. If an answer looks off, automatic validation catches it and fixes the output right away.
                  </p>
                </motion.div>
              )}

              {activeMode === "multiagent" && (
                <motion.div
                  key="desc-multiagent"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-2 font-sans relative z-10"
                >
                  {/* Floating index background (moved to the left) */}
                  <span className="text-[75px] font-space font-black text-[#52D3A2]/[0.03] absolute right-20 -bottom-6 select-none pointer-events-none tracking-tighter">
                    03
                  </span>

                  <div className="flex items-center gap-2">
                    <svg className="w-2.5 h-2.5 text-[#52D3A2]/70 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2-7.2-2.4 7.2-2.4z" />
                    </svg>
                    <span className="text-[9.5px] font-mono uppercase tracking-[0.32em] text-[#52D3A2] block font-extrabold">
                      Coordinated Agents
                    </span>
                  </div>
                  <p className="text-[13px] text-foreground/80 leading-[1.7] font-light pr-8">
                    <span className="text-[#52D3A2] font-semibold border-b border-[#52D3A2]/25 pb-[1px]">Teamwork between focused agents</span>. One reads your incoming request, another drafts the exact response, and a final check confirms <span className="text-foreground font-semibold border-b border-white/20 pb-[1px]">everything is right</span> before sending.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};

export default About;
