/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { INSPIRATIONAL_QUOTES } from "../data";
import { Quote, ChevronLeft, ChevronRight, Bookmark } from "lucide-react";

export default function InspirationalQuotes() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + INSPIRATIONAL_QUOTES.length) % INSPIRATIONAL_QUOTES.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
  };

  const current = INSPIRATIONAL_QUOTES[currentIdx];

  return (
    <section className="py-24 bg-gradient-to-br from-[#4A6741] to-[#3b5234] text-white relative overflow-hidden text-center border-b border-natural-green-hover">
      {/* Visual flourishes */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/40 rounded-full animate-spin-slow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-dashed border-white/30 rounded-full pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center">
        {/* Quote Icon */}
        <div className="bg-white/10 border border-white/20 text-white p-4.5 rounded-full mb-8">
          <Quote className="w-8 h-8 text-white animate-pulse fill-current" />
        </div>

        {/* Carousel Content */}
        <div className="min-h-[180px] sm:min-h-[160px] flex items-center justify-center w-full" id="quotes-carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl flex flex-col items-center"
            >
              <h2 className="font-serif italic text-2xl sm:text-3.5xl lg:text-4xl text-stone-100 font-medium leading-relaxed mb-6 block px-4">
                "{current.quote}"
              </h2>
              
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
                <Bookmark className="w-3.5 h-3.5 text-natural-orange" />
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase text-white/90">
                  {current.tagline}
                </span>
              </div>
              
              <span className="font-sans font-bold text-sm text-stone-200 uppercase tracking-widest block mt-4.5">
                — {current.author}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sliders navigation indicators */}
        <div className="flex items-center justify-center space-x-4 mt-12 w-full" id="quotes-navigation">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-xl border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all text-stone-300 hover:text-white cursor-pointer"
            title="Previous Quote"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Bullet points indicators */}
          <div className="flex space-x-2">
            {INSPIRATIONAL_QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIdx === i ? "w-8 bg-natural-orange" : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                title={`Go to quote ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-xl border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all text-stone-300 hover:text-white cursor-pointer"
            title="Next Quote"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
