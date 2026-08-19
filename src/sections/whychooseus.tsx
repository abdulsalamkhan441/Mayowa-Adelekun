"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

interface Differentiator {
  id: string;
  number: string;
  title: string;
  description: string;
  details?: string;
  highlighted?: boolean;
}

const differentiators: Differentiator[] = [
  {
    id: "step-1",
    number: "01",
    title: "Winnipeg Buyer Guidance",
    description:
      "Practical support as you learn about Winnipeg neighbourhoods, pricing, and the buying process.",
    details:
      "Talk through the areas and homes that fit your priorities, budget, and plans for ownership.",
  },
  {
    id: "step-2",
    number: "02",
    title: "First-Time Buyer Focus",
    description:
      "A search shaped around what you need from your first home and your day-to-day life.",
    details:
      "Understand the practical details that matter, from layout and location to ownership costs.",
    highlighted: true,
  },
  {
    id: "step-3",
    number: "03",
    title: "Direct Communication",
    description:
      "A clear point of contact for questions, updates, showings, and next steps.",
    details:
      "Receive straightforward support from your first conversation through negotiation and possession.",
  },
  {
    id: "step-4",
    number: "04",
    title: "Approachable Guidance",
    description:
      "Honest, transparent advice without pressure while you make an important decision.",
    details:
      "The goal is to help you understand your choices and decide with confidence.",
  },
  {
    id: "step-5",
    number: "05",
    title: "Seamless Experience",
    description:
      "Support through the major steps of a first purchase, from search to key handoff.",
    details:
      "A clear process for coordinating the professionals and milestones involved in closing.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function WhyChooseUs() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Auto-cycle one-by-one every 5 seconds (pauses on hover or manual interaction)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % differentiators.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="w-full bg-deep-forest text-warm-ivory py-8 lg:py-10 px-6 lg:px-12 border-warm-ivory/10 relative isolate overflow-visible">
      {/* Ambient atmosphere */}
      <div className="absolute top-1/4 -left-24 w-80 h-80 bg-sage/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-terracotta/10 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-16 relative z-10">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="space-y-4 max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-forest-mist-light">
            Why Work Together
          </span>

          <div className="w-12 h-[2px] bg-sage rounded-full" />

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tight text-warm-ivory leading-tight pt-2">
            Why Work With a Winnipeg Realtor
          </h2>
          <p className="font-body text-xs sm:text-sm text-forest-mist-light">
            Click any card to pause auto-play and expand details.
          </p>
        </motion.div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Path track node line (Desktop) */}
          <div className="hidden lg:grid grid-cols-5 gap-6 relative mb-8 h-3">
            <div className="absolute top-1/2 left-[10%] right-[10%] h-px bg-warm-ivory/10 -translate-y-1/2" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
              className="absolute top-1/2 left-[10%] right-[10%] h-px bg-gradient-to-r from-sage via-sage to-terracotta -translate-y-1/2 origin-left"
            />
            {differentiators.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={item.number} className="relative flex justify-start">
                  <button
                    onClick={() => {
                      setActiveIndex(index);
                      setIsPaused(true);
                    }}
                    className="focus:outline-none group/node"
                    aria-label={`Select ${item.title}`}
                  >
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{
                        duration: 0.5,
                        delay: 0.3 + index * 0.12,
                        ease: EASE,
                      }}
                      className={`block z-10 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "bg-terracotta border-terracotta scale-125 shadow-[0_0_14px_rgba(184,111,85,0.8)]"
                          : "bg-deep-forest border-sage/60 group-hover/node:border-sage group-hover/node:scale-110"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Interactive Card Grid with Dynamic Height (items-start prevents stretched cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-start">
            {differentiators.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={item.number}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{
                    layout: { duration: 0.4, ease: EASE },
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: EASE,
                  }}
                  onClick={() => {
                    setActiveIndex(index);
                    setIsPaused(true);
                  }}
                  className={`relative flex flex-col cursor-pointer p-6 rounded-brand transition-colors duration-300 border ${
                    isActive
                      ? "bg-terracotta/[0.08] border-terracotta/50 ring-1 ring-terracotta/30 shadow-lg"
                      : "bg-warm-ivory/[0.02] border-warm-ivory/10 hover:bg-warm-ivory/[0.05] hover:border-warm-ivory/20"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Row: Number + Active Indicator */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`font-heading text-5xl sm:text-6xl font-normal leading-none tracking-tight select-none transition-colors duration-300 ${
                          isActive
                            ? "text-terracotta"
                            : "text-warm-ivory/20 group-hover:text-sage"
                        }`}
                      >
                        {item.number}
                      </div>
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="w-5 h-5 rounded-full bg-terracotta text-warm-ivory flex items-center justify-center shadow-sm"
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </motion.div>
                      )}
                    </div>

                    {/* Title */}
                    <h3
                      className={`font-heading text-lg font-normal leading-snug pt-1 transition-colors duration-300 ${
                        isActive ? "text-warm-ivory" : "text-warm-ivory/80"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {/* Default Short Description */}
                    <p className="font-body text-xs sm:text-sm text-forest-mist-light font-normal leading-relaxed">
                      {item.description}
                    </p>

                    {/* Smooth Dynamic Expansion: Increases height ONLY when clicked */}
                    <AnimatePresence initial={false}>
                      {isActive && item.details && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="pt-3 border-t border-terracotta/20 overflow-hidden"
                        >
                          <p className="font-body text-xs text-sage-light leading-relaxed">
                            {item.details}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Active Bottom Bar */}
                  <div className="pt-4 mt-auto">
                    <div
                      className={`h-0.5 w-full rounded-full transition-all duration-500 ${
                        isActive ? "bg-terracotta" : "bg-transparent"
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}