/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Heart, HeartPulse } from "lucide-react";

interface HeroProps {
  onDonateClick: () => void;
  onVolunteerClick: () => void;
}

export default function Hero({ onDonateClick, onVolunteerClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-stone-950 pt-20"
    >
      {/* Background Hero Image with Dark Gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1800&auto=format&fit=crop"
          alt="Hopeful happy children sitting close together smiling warmly"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/50" />
      </div>

      {/* Hero Animated Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left py-12">
        <div className="max-w-3xl">
          {/* Heartwarming Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-natural-green/20 border border-natural-green/30 text-emerald-300 px-4 py-1.5 rounded-full mb-6 font-mono text-xs font-semibold uppercase tracking-wider"
          >
            <HeartPulse className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Empowering Vulnerable Children Since 2018</span>
          </motion.div>

          {/* Emotional Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold text-stone-100 tracking-tight leading-none mb-6"
            id="hero-heading"
          >
            Every orphaned child deserves a <span className="text-natural-orange underline decoration-natural-orange/40 decoration-wavy underline-offset-8">chance to dream</span>.
          </motion.h1>

          {/* Emotional Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg sm:text-xl text-stone-300 font-sans font-light leading-relaxed mb-10 max-w-2xl"
          >
            HopeBridge Foundation transitions vulnerable abandoned children from survival to profound strength—securing food, shelter, stellar education, medical care, and life trades.
          </motion.p>

          {/* Staggered CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            id="hero-ctas"
          >
            <button
              onClick={onDonateClick}
              className="flex items-center justify-center space-x-2 bg-natural-orange hover:bg-natural-orange-hover text-white px-8 py-4 rounded-full text-base font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-natural-orange/30 cursor-pointer group"
            >
              <Heart className="w-5 h-5 fill-current" />
              <span>Donate Now</span>
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onVolunteerClick}
              className="flex items-center justify-center space-x-2 border-2 border-stone-400 hover:border-white text-stone-200 hover:text-white px-8 py-3.5 rounded-full text-base font-bold uppercase tracking-wider backdrop-blur-sm transition-all duration-200 cursor-pointer"
            >
              <span>Become a Volunteer</span>
            </button>
          </motion.div>

          {/* Anchored Inspirational Legacy Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 sm:mt-24 border-l-2 border-natural-orange/60 pl-4 py-1 flex flex-col justify-center"
          >
            <p className="font-serif italic text-base sm:text-lg text-stone-300">
              "Be the reason a child believes in a better future."
            </p>
            <span className="text-xs font-semibold uppercase tracking-widest text-natural-orange mt-1.5 font-sans">
              FOUNDATION PILLAR
            </span>
          </motion.div>
        </div>
      </div>

      {/* Visual bottom curves mapping transition */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-natural-bg to-transparent pointer-events-none" />
    </section>
  );
}
