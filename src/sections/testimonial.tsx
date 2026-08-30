"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Hammer, Handshake, MessageCircle, Users, Quote } from "lucide-react";

// --- Framer Motion Stagger Settings ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ApproachGrid() {
  return (
    <section
      id="approach"
      className="w-full bg-deep-forest text-warm-ivory py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-16 font-sans relative overflow-hidden"
    >
      {/* Ambient glowing accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-terracotta/15 blur-3xl animate-glow-drift-a"
      />

      <div className="relative max-w-[1400px] mx-auto space-y-12 sm:space-y-16">

        {/* Section Title */}
        <div className="text-center space-y-3">
          <span className="block text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-terracotta">
            HER APPROACH
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-normal tracking-tight text-warm-ivory">
            Experience, local roots, and trust
          </h2>
        </div>

        {/* --- BENTO MASONRY GRID --- */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* ========================================== */}
          {/* COLUMN 1 */}
          {/* ========================================== */}
          <div className="space-y-6">

            {/* Card 1: Local pricing knowledge */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-deep-forest p-6 rounded-brand shadow-xl relative border border-deep-forest-muted"
            >
              <div className="flex items-start justify-between gap-4">
                <MapPin className="w-8 h-8 text-terracotta shrink-0" />
              </div>
              <h3 className="text-base font-heading font-normal text-warm-ivory mt-4">
                Local Pricing Knowledge
              </h3>
              <p className="text-xs sm:text-sm text-forest-mist-light leading-relaxed mt-2">
                A genuine familiarity with both Winnipeg and rural Manitoba
                helps buyers and sellers price and negotiate with confidence.
              </p>
              <div className="mt-4 pt-3 border-t border-deep-forest-muted">
                <p className="text-[10px] font-semibold tracking-wider uppercase text-forest-mist-light">
                  Winnipeg &amp; Rural Manitoba
                </p>
              </div>
            </motion.div>

            {/* Card 2: Residential construction background */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-deep-forest p-6 rounded-brand shadow-xl space-y-4 border border-deep-forest-muted"
            >
              <p className="text-xs sm:text-sm text-forest-mist-light leading-relaxed">
                A background in residential construction brings practical,
                hands-on insight into a home&rsquo;s structure, quality, and
                condition &mdash; valuable perspective for any buyer or
                seller.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="w-12 h-12 rounded-full bg-terracotta/15 flex items-center justify-center border-2 border-terracotta/40">
                  <Hammer className="w-5 h-5 text-terracotta" />
                </div>
                <div>
                  <p className="text-xs font-bold text-warm-ivory">
                    Construction Background
                  </p>
                  <p className="text-[10px] text-forest-mist-light">
                    Residential building process
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* ========================================== */}
          {/* COLUMN 2 */}
          {/* ========================================== */}
          <div className="space-y-6">

            {/* Card 3: Negotiation */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-deep-forest p-6 rounded-brand shadow-xl relative pt-10 border border-deep-forest-muted"
            >
              <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                <div className="w-16 h-16 rounded-full bg-forest-mist flex items-center justify-center border-4 border-forest-mist shadow-lg">
                  <Handshake className="w-7 h-7 text-terracotta" />
                </div>
              </div>

              <div className="text-center space-y-2">
                <h3 className="text-base font-heading font-normal text-warm-ivory">
                  Skilled, Straightforward Negotiation
                </h3>
                <p className="text-xs text-forest-mist-light leading-relaxed">
                  Strong negotiation skills paired with an honest, low-pressure
                  approach &mdash; helping clients move through offers with
                  clarity.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-center">
                <Quote className="w-8 h-8 text-terracotta/40 rotate-180" />
              </div>
            </motion.div>

            {/* Card 4: Friendly & reliable */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="relative"
            >
              <div className="bg-deep-forest p-6 rounded-brand shadow-xl text-center space-y-2 border border-deep-forest-muted">
                <h3 className="text-base font-heading font-normal text-warm-ivory">
                  Friendly &amp; Reliable
                </h3>
                <p className="text-xs text-forest-mist-light leading-relaxed">
                  Clients can count on responsive communication and dependable
                  follow-through, from the first conversation to closing day.
                </p>
              </div>

              {/* Speech bubble tail indicator */}
              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-deep-forest mx-auto -mt-0.5" />
            </motion.div>

          </div>

          {/* ========================================== */}
          {/* COLUMN 3 */}
          {/* ========================================== */}
          <div className="space-y-6">

            {/* Card 5: Construction-informed inspection eye */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-deep-forest rounded-brand overflow-hidden shadow-xl border border-deep-forest-muted flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden bg-forest-mist relative">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                  alt="Manitoba home exterior"
                  className="w-full h-full object-cover filter brightness-95"
                />
              </div>
              <div className="p-5 text-center space-y-2 bg-deep-forest">
                <p className="text-xs text-forest-mist-light leading-relaxed">
                  Her construction background means she can spot craftsmanship
                  &mdash; and potential red flags &mdash; that others might
                  miss.
                </p>
              </div>
            </motion.div>

            {/* Card 6: Always reachable */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="relative"
            >
              <div className="bg-deep-forest p-6 rounded-brand shadow-xl text-center space-y-3 pt-10 border border-deep-forest-muted relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <div className="w-12 h-12 rounded-full bg-terracotta/15 flex items-center justify-center border-2 border-terracotta/40 shadow-md">
                    <MessageCircle className="w-5 h-5 text-terracotta" />
                  </div>
                </div>

                <h3 className="text-sm font-heading font-normal text-warm-ivory pt-1">
                  Always Reachable
                </h3>
                <p className="text-xs text-forest-mist-light leading-relaxed">
                  Friendly, accessible, and quick to answer questions
                  throughout the process.
                </p>
              </div>

              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-deep-forest mx-auto -mt-0.5" />
            </motion.div>

          </div>

          {/* ========================================== */}
          {/* COLUMN 4 */}
          {/* ========================================== */}
          <div className="space-y-6">

            {/* Card 7: Community-minded */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-deep-forest p-6 rounded-brand shadow-xl text-center space-y-2 pt-10 relative border border-deep-forest-muted"
            >
              <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                <div className="w-14 h-14 rounded-full bg-forest-mist flex items-center justify-center border-4 border-forest-mist shadow-lg">
                  <Users className="w-6 h-6 text-terracotta" />
                </div>
              </div>

              <h3 className="text-sm font-bold text-warm-ivory pt-2">
                Community-Minded
              </h3>
              <p className="text-xs text-forest-mist-light leading-relaxed pt-1">
                Actively involved locally &mdash; from community boards to
                fundraisers to coaching youth sports.
              </p>
            </motion.div>

            {/* Card 8: Communication throughout */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="hidden lg:grid bg-deep-forest rounded-brand overflow-hidden shadow-xl grid-cols-12 border border-deep-forest-muted"
            >
              <div className="col-span-5 relative bg-forest-mist min-h-[160px]">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80"
                  alt="Rural Manitoba property"
                  className="w-full h-full object-cover filter brightness-95"
                />
              </div>
              <div className="col-span-7 p-5 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <Quote className="w-5 h-5 text-terracotta" />
                  <p className="text-[11px] text-forest-mist-light leading-snug">
                    Clear communication from listing to closing, whether
                    it&rsquo;s a first home or a rural acreage.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Card 9: Deep local roots */}
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="hidden lg:grid bg-deep-forest rounded-brand p-6 shadow-xl grid-cols-12 gap-4 items-center border border-deep-forest-muted"
            >
              <div className="col-span-5 flex justify-center">
                <div className="w-14 h-14 rounded-full bg-terracotta/15 flex items-center justify-center border-2 border-terracotta/40 shadow-md">
                  <MapPin className="w-6 h-6 text-terracotta" />
                </div>
              </div>
              <div className="col-span-7 space-y-1">
                <p className="text-[11px] text-forest-mist-light leading-snug">
                  Deep roots across Winnipeg and rural Manitoba give Kim a
                  genuine feel for the communities she works in.
                </p>
              </div>
            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}