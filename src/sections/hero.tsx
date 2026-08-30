"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "./navbar";

// --- Framer Motion Stagger Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stripVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// --- Header wrapper: fixed in place, solidifies on scroll ---
function ScrollAwareHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-deep-forest/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(245,240,230,0.08)]"
          : "bg-transparent"
      }`}
    >
      <Navbar />
    </div>
  );
}

export default function KimHarmatiukHero() {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden bg-deep-forest text-warm-ivory font-sans antialiased">
      {/* BACKGROUND IMAGE with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/home.png"
          alt="Manitoba home at dusk"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-forest/80 via-deep-forest/20 to-transparent" />
      </div>

      {/* FIXED HEADER */}
      <ScrollAwareHeader />

      {/* HERO CONTENT */}
      <main className="relative z-10 grow flex flex-col justify-end pt-28 pb-12 sm:pb-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl space-y-5 sm:space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 text-sage-light text-sm sm:text-base font-medium"
            >
              <span className="h-px w-8 bg-terracotta" />
              17+ years of sales &amp; customer service experience
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-6xl lg:text-7xl font-heading font-normal tracking-tight leading-[1.05] text-warm-ivory-light"
            >
              Real estate guidance,
              <br />
              built on local roots.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-forest-mist-light max-w-md sm:max-w-lg leading-relaxed"
            >
              Kim Harmatiuk is a REALTOR&reg; with Royal LePage, based in
              Oakbank, Manitoba. With a background in residential
              construction and deep familiarity with Winnipeg and rural
              Manitoba, she brings honest, friendly, and reliable guidance to
              every home purchase and sale.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <a
                href="/contact"
                className="
                  flex items-center justify-center font-medium rounded-full
                  px-8 py-3 text-base sm:px-10 sm:py-3.5 sm:text-lg
                  bg-terracotta text-warm-ivory-light shadow-lg shadow-black/20
                  transition-all duration-300 ease-out
                  hover:bg-terracotta-hover hover:-translate-y-0.5
                  active:translate-y-0 active:scale-[0.98]
                "
              >
                Let&apos;s talk
              </a>
              <a
                href="/properties"
                className="group text-warm-ivory-light font-medium px-2 py-3 text-sm sm:text-base transition-all flex items-center gap-2"
              >
                <span className="underline decoration-sage/50 underline-offset-4 group-hover:decoration-warm-ivory">
                  View properties
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </motion.div>

          {/* HIGHLIGHT STRIP — verified facts only, no invented stats or testimonials */}
          <motion.div
            variants={stripVariants}
            initial="hidden"
            animate="visible"
            className="
              mt-10 sm:mt-14 pt-6 sm:pt-8
              border-t border-warm-ivory/15
              flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10
            "
          >
            <div className="flex items-end gap-2 shrink-0">
              <span className="text-3xl sm:text-4xl font-heading font-normal text-warm-ivory-light">
                17+
              </span>
              <span className="text-sm sm:text-base text-forest-mist-light pb-1">
                years experience
              </span>
            </div>

            <span className="hidden sm:block self-stretch w-px bg-warm-ivory/15" />

            <div className="text-sm sm:text-base text-forest-mist-light">
              <span className="text-warm-ivory-light font-medium">
                Royal LePage
              </span>{" "}
              &middot; Oakbank, Manitoba
            </div>

            <span className="hidden sm:block self-stretch w-px bg-warm-ivory/15" />

            <div className="text-sm sm:text-base text-forest-mist-light">
              Serving{" "}
              <span className="text-warm-ivory-light font-medium">
                Winnipeg &amp; rural Manitoba
              </span>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}