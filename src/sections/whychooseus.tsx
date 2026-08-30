"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/* Counts up a verified numeric stat. Used only for the one figure we can
   actually stand behind: years of experience. */
function StatBlock({
  value,
  suffix = "",
  decimals = 0,
  label,
  ruleColor = "bg-terracotta",
  numberClass = "text-terracotta",
  labelClass = "text-forest-mist-light",
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  ruleColor?: string;
  numberClass?: string;
  labelClass?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [isInView, value, prefersReducedMotion]);

  return (
    <div ref={ref} className="relative pt-4 inline-block">
      <motion.div
        className={`absolute top-0 left-0 h-[2px] ${ruleColor} origin-left`}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ width: "100%" }}
      />
      <div className={`font-heading text-3xl sm:text-4xl font-normal tabular-nums ${numberClass}`}>
        {display.toFixed(decimals)}
        {suffix}
      </div>
      <div className={`text-xs sm:text-sm font-semibold tracking-wide ${labelClass}`}>{label}</div>
    </div>
  );
}

/* Same visual language as StatBlock (rule + heading + label), but for a
   qualitative highlight rather than a number we don't have. */
function TextHighlight({
  headline,
  label,
  ruleColor = "bg-terracotta",
  headlineClass = "text-terracotta",
  labelClass = "text-forest-mist-light",
}: {
  headline: string;
  label: string;
  ruleColor?: string;
  headlineClass?: string;
  labelClass?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="relative pt-4 inline-block">
      <motion.div
        className={`absolute top-0 left-0 h-[2px] ${ruleColor} origin-left`}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ width: "100%" }}
      />
      <div className={`font-heading text-2xl sm:text-3xl font-normal leading-tight ${headlineClass}`}>
        {headline}
      </div>
      <div className={`text-xs sm:text-sm font-semibold tracking-wide ${labelClass}`}>{label}</div>
    </div>
  );
}

export default function WhyUsSection() {
  return (
    <section className="w-full bg-deep-forest text-warm-ivory py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-16 font-sans overflow-hidden relative">
      {/* Ambient glowing accent matching your About section */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-terracotta/15 blur-3xl animate-glow-drift-b"
      />

      <div className="relative max-w-[1400px] mx-auto">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Eyebrow */}
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-terracotta mb-4 flex items-center justify-center gap-3">
            <span className="w-6 h-px bg-terracotta/60" />
            Why Kim Harmatiuk
            <span className="w-6 h-px bg-terracotta/60" />
          </p>

          {/* Main Title */}
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-warm-ivory mb-4">
            Trusted guidance for Winnipeg &amp; rural buyers &amp; sellers
          </h2>

          <p className="text-base sm:text-lg text-forest-mist-light max-w-xl mx-auto leading-relaxed">
            Honest advice, practical building knowledge, and dependable real
            estate representation grounded in community care.
          </p>

          {/* Divider Line */}
          <div className="w-24 h-px bg-warm-ivory/15 mx-auto mt-8" />
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6">
            {/* Top Highlight Card */}
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-brand bg-deep-forest border border-deep-forest-muted flex flex-col justify-between h-[220px]"
            >
              <p className="text-xs sm:text-sm text-forest-mist-light leading-relaxed">
                Clients count on transparent, reliable communication and
                dedicated personal care from first conversation to closing
                day.
              </p>
              <TextHighlight headline="Strong Negotiation" label="Skills Clients Can Rely On" />
            </motion.div>

            {/* Bottom Image Card */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-brand overflow-hidden border border-deep-forest-muted h-[280px]"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"
                alt="Manitoba property interior detail"
                className="w-full h-full object-cover filter brightness-90 contrast-[1.05] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/60 via-transparent to-transparent" />
            </motion.div>
          </div>

          {/* CENTER COLUMN (Featured Card) */}
          <motion.div
            variants={fadeInUp}
            className="relative rounded-brand overflow-hidden border border-deep-forest-muted flex flex-col justify-between p-8 min-h-[520px] group"
          >
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop"
              alt="Residential construction detail"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.5] contrast-[1.1] group-hover:scale-105 transition-transform duration-700"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-deep-forest/80 via-deep-forest/30 to-deep-forest/90" />

            {/* Top Highlight */}
            <div className="relative z-10">
              <TextHighlight
                headline="Construction Background"
                label="Practical Building Knowledge"
                ruleColor="bg-terracotta"
                headlineClass="text-warm-ivory text-3xl sm:text-4xl"
                labelClass="text-forest-mist-light"
              />
            </div>

            {/* Bottom Subtext */}
            <div className="relative z-10">
              <p className="text-xs sm:text-sm text-warm-ivory/90 leading-relaxed max-w-xs">
                Hands-on residential construction experience, paired with
                local expertise across Winnipeg and rural Manitoba, to keep
                every purchase or sale moving forward with confidence.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-6">
            {/* Top Image Card */}
            <motion.div
              variants={fadeInUp}
              className="relative rounded-brand overflow-hidden border border-deep-forest-muted h-[280px]"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop"
                alt="Manitoba home architectural detail"
                className="w-full h-full object-cover filter brightness-90 contrast-[1.05] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/60 via-transparent to-transparent" />
            </motion.div>

            {/* Bottom Stat Card — the one verified figure */}
            <motion.div
              variants={fadeInUp}
              className="p-8 rounded-brand bg-deep-forest border border-deep-forest-muted flex flex-col justify-between h-[220px]"
            >
              <StatBlock value={17} suffix="+" label="Years Experience" />
              <p className="text-xs sm:text-sm text-forest-mist-light leading-relaxed mt-3">
                Extensive sales, customer service, and hands-on residential
                construction knowledge, brought to your corner.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-warm-ivory hover:text-terracotta transition-colors duration-300"
          >
            Start Your Conversation
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 text-terracotta" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}