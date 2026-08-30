"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Menu, X } from "lucide-react";

// --- Types ---
export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  logo?: string;
  links?: NavLink[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  /** Set to false to render the navbar without the fade/slide-in entrance animation */
  animated?: boolean;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Contact", href: "/contact" },
];

// --- Animation Variants ---
const navContainerVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/**
 * Reusable, self-contained site header.
 * Transparent/glass by default so it can sit on top of any hero image,
 * but works equally well on a solid background.
 */
export default function Navbar({
  logo = "Kim Harmatiuk",
  links = DEFAULT_LINKS,
  ctaLabel = "Let's Talk",
  onCtaClick,
  animated = true,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const Wrapper: React.ElementType = animated ? motion.header : "header";
  const wrapperProps = animated
    ? {
        variants: navContainerVariants,
        initial: "hidden",
        animate: "visible",
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="relative z-50 w-full border-b border-warm-ivory/10 backdrop-blur-md"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 h-20 sm:h-24 flex items-center justify-between">
        {/* Logo + Desktop Links, grouped so they sit close together on the left */}
        <div className="flex items-center gap-8 lg:gap-12">
          <a
            href="/"
            className="flex items-center gap-4 shrink-0"
            aria-label={`${logo} — home`}
          >
            <span className="text-xl sm:text-2xl font-heading font-normal tracking-tight text-warm-ivory-light">
              {logo}
            </span>
            <span className="hidden sm:block text-2xl text-warm-ivory/25 font-extralight select-none">
              |
            </span>
            <span className="hidden sm:block text-xs sm:text-sm font-medium tracking-wide text-forest-mist-light uppercase">
              Royal LePage
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm lg:text-base font-medium">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative text-warm-ivory-light/80 hover:text-warm-ivory-light transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center">
          <button
            onClick={onCtaClick}
            className="group border border-terracotta/70 hover:border-terracotta text-warm-ivory-light font-semibold px-6 py-2.5 rounded-full text-sm lg:text-base transition-all flex items-center gap-2 hover:bg-terracotta-subtle"
          >
            {ctaLabel}
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-warm-ivory-light p-2 -mr-2"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden overflow-hidden border-t border-warm-ivory/10 backdrop-blur-md"
          >
            <nav className="flex flex-col px-4 sm:px-6 py-4 gap-1">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-warm-ivory-light/85 hover:text-warm-ivory-light font-medium py-3 border-b border-warm-ivory/5 last:border-none"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onCtaClick?.();
                }}
                className="mt-4 border border-terracotta/70 text-warm-ivory-light font-semibold px-6 py-3 rounded-full text-base transition-all flex items-center justify-center gap-2"
              >
                {ctaLabel}
                <ChevronRight className="w-4 h-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </Wrapper>
  );
}