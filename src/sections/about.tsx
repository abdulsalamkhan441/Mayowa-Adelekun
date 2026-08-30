"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";

// --- Content ---
const HIGHLIGHTS = [
  {
    id: "experience",
    kind: "stat" as const,
    value: 17,
    suffix: "+",
    label: "Years of Sales & Customer Service Experience",
  },
  {
    id: "construction",
    kind: "text" as const,
    headline: "Residential Construction",
    label: "Hands-on experience in the building process",
  },
  {
    id: "markets",
    kind: "text" as const,
    headline: "Winnipeg & Rural Manitoba",
    label: "Deep familiarity with the local market",
  },
  {
    id: "community",
    kind: "text" as const,
    headline: "Oakbank & Area",
    label: "Proudly living in and serving her home community",
  },
] as const;

const COMMUNITY_INVOLVEMENT = [
  "Community Boards",
  "Local Fundraisers",
  "Youth Sports Coaching",
] as const;

// --- Animation Variants ---
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const barVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Counts a number up from 0 to `value` once it scrolls into view.
 * Falls back to rendering the final value immediately when the user
 * has "reduce motion" enabled.
 */
function CountUpStat({
  value,
  suffix,
  className,
}: {
  value: number;
  suffix: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1] as const,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span className="tabular-nums">{display}</span>
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section className="relative w-full overflow-hidden bg-deep-forest text-warm-ivory py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-16">
      {/* Ambient accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-terracotta/20 blur-3xl animate-glow-drift-a"
      />

      <motion.div
        className="relative max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* --- LEFT COLUMN: Eyebrow, Header, Paragraph & Community Row --- */}
        <div className="lg:col-span-6 flex flex-col gap-10 sm:gap-12 lg:pr-10 lg:border-r lg:border-warm-ivory/10">
          <div className="space-y-4 sm:space-y-5">
            <motion.span
              variants={itemVariants}
              className="block text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-terracotta"
            >
              About Kim
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-normal tracking-tight leading-tight text-warm-ivory"
            >
              Rooted in Manitoba real estate
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-forest-mist-light leading-relaxed max-w-xl"
            >
              Kim Harmatiuk is a REALTOR&reg; with Royal LePage, originally
              from Beausejour and now living in Oakbank with her husband and
              two children. Having lived across Winnipeg and rural Manitoba,
              she brings first-hand familiarity with the communities she
              serves &mdash; along with strong negotiation skills and a
              friendly, reliable approach to every client.
            </motion.p>
          </div>

          {/* Community Involvement Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            {COMMUNITY_INVOLVEMENT.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest text-warm-ivory/60 uppercase transition-colors hover:text-terracotta"
              >
                <span
                  aria-hidden
                  className="w-1.5 h-1.5 rounded-full bg-terracotta opacity-80"
                />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* --- RIGHT COLUMN: 2x2 Highlights Grid --- */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-10 sm:gap-y-12">
          {HIGHLIGHTS.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group flex flex-col gap-3"
            >
              <motion.span
                variants={barVariants}
                style={{ originX: 0 }}
                className="h-[3px] w-8 rounded-full bg-terracotta transition-all duration-300 group-hover:w-12"
              />
              {item.kind === "stat" ? (
                <CountUpStat
                  value={item.value}
                  suffix={item.suffix}
                  className="text-4xl sm:text-5xl lg:text-6xl font-heading font-normal tracking-tight text-terracotta"
                />
              ) : (
                <span className="text-2xl sm:text-3xl lg:text-4xl font-heading font-normal tracking-tight text-warm-ivory leading-tight">
                  {item.headline}
                </span>
              )}
              <span className="text-xs sm:text-sm text-forest-mist-light leading-snug max-w-[220px]">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}