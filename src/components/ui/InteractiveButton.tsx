"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface InteractiveButtonProps {
  id?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  label: string;
  hoverLabel?: string;
  variant?: "primary" | "secondary";
  className?: string;
  icon?: React.ReactNode;
}

export default function InteractiveButton({
  id,
  href,
  target,
  rel,
  onClick,
  label,
  hoverLabel,
  variant = "primary",
  className = "",
  icon,
}: InteractiveButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 20, mass: 0.1 });
  const y = useSpring(rawY, { stiffness: 220, damping: 20, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { clientX, clientY } = e;
    const rect = containerRef.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxPull = 8;
    const pullFactor = 0.2;

    rawX.set(Math.min(Math.max((clientX - centerX) * pullFactor, -maxPull), maxPull));
    rawY.set(Math.min(Math.max((clientY - centerY) * pullFactor, -maxPull), maxPull));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isPrimary = variant === "primary";

  const colors = {
    staticBg: "bg-[#0B1F1D]/95 border border-current",
    text: isPrimary
      ? "text-accent hover:text-white"
      : "text-secondary hover:text-white",
    stroke: isPrimary
      ? "stroke-accent group-hover:stroke-white"
      : "stroke-secondary group-hover:stroke-white",
    brackets: isPrimary
      ? "border-accent group-hover:border-white"
      : "border-secondary group-hover:border-white",
  };

  const baseStyles = `relative inline-flex items-center justify-center font-space text-[10.5px] font-bold uppercase tracking-[0.2em] rounded-[3px] select-none cursor-pointer transition-colors duration-200 group overflow-visible ${colors.staticBg} ${colors.text} ${
    className.includes("px-") ? "" : "px-6"
  } ${
    className.includes("py-") ? "" : "py-3"
  } ${
    className.includes("min-w-") ? "" : "min-w-[145px]"
  }`;

  const buttonContent = (
    <>
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-[inherit] ${
          isPrimary ? "bg-accent/22" : "bg-secondary/22"
        } z-0`}
      />

      <div className="absolute inset-0 pointer-events-none rounded-[inherit] z-10">
        <span className={`absolute w-1.5 h-1.5 border-t-1.5 border-l-1.5 ${colors.brackets} opacity-0 group-hover:opacity-100 top-0 left-0 -translate-x-[3px] -translate-y-[3px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 ease-out`} />
        <span className={`absolute w-1.5 h-1.5 border-t-1.5 border-r-1.5 ${colors.brackets} opacity-0 group-hover:opacity-100 top-0 right-0 translate-x-[3px] -translate-y-[3px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 ease-out`} />
        <span className={`absolute w-1.5 h-1.5 border-b-1.5 border-l-1.5 ${colors.brackets} opacity-0 group-hover:opacity-100 bottom-0 left-0 -translate-x-[3px] translate-y-[3px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 ease-out`} />
        <span className={`absolute w-1.5 h-1.5 border-b-1.5 border-r-1.5 ${colors.brackets} opacity-0 group-hover:opacity-100 bottom-0 right-0 translate-x-[3px] translate-y-[3px] group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 ease-out`} />
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-[inherit] z-20" fill="none">
        <rect
          x="0.75"
          y="0.75"
          width="calc(100% - 1.5px)"
          height="calc(100% - 1.5px)"
          rx="3"
          className={`${colors.stroke} opacity-40 group-hover:opacity-100 transition-opacity duration-200`}
          strokeWidth="1.5"
          strokeDasharray="40 160"
        />
      </svg>

      <span className="relative z-10 flex items-center gap-2 overflow-hidden pointer-events-none">
        <span className="relative block overflow-hidden">
          <span className="block transition-transform duration-300 group-hover:-translate-y-full">
            {label}
          </span>
          <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-white font-bold">
            {hoverLabel || label}
          </span>
        </span>

        {icon && (
          <span className="inline-block transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200 font-sans text-xs">
            {icon}
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x, y }}
        className="inline-block overflow-visible"
      >
        <a
          id={id}
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          className={`${baseStyles} ${className}`}
        >
          {buttonContent}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className="inline-block overflow-visible"
    >
      <button
        id={id}
        type="button"
        onClick={onClick}
        className={`${baseStyles} ${className}`}
      >
        {buttonContent}
      </button>
    </motion.div>
  );
}
