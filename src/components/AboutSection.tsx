/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ABOUT_US_CONTENT } from "../data";
import { Sparkles, Quote, CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const points = [
    "Holistic childhood mentorship models",
    "Adherence to transparent financial structures",
    "Accredited professional psychological healing modules",
    "Individualized academic development tracks"
  ];

  return (
    <section id="about" className="py-24 bg-natural-card/50 overflow-hidden border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Side (Artwork / Images Frame) */}
          <div className="lg:col-span-5 relative" id="about-image-wrapper">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=800&auto=format&fit=crop"
                  alt="Volunteer teaching young hopeful children on books containing writing illustrations"
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Absolute Badge Card */}
              <div className="absolute -bottom-6 -right-6 sm:right-6 bg-natural-green text-white p-6 rounded-2xl shadow-xl max-w-[280px] border border-natural-green-hover">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-1.5 bg-natural-orange rounded-lg text-white">
                    <Sparkles className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <span className="font-mono text-xl font-bold text-natural-orange">8+ Years</span>
                </div>
                <p className="text-xs text-stone-100 leading-relaxed font-sans">
                  Of deep communal healing, active educational sponsorship, and continuous social growth.
                </p>
              </div>
            </motion.div>

            {/* Background design elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-natural-orange/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-natural-green/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
          </div>

          {/* Copy Writing Side */}
          <div className="lg:col-span-7" id="about-copy">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
                OUR SANCTUARY HISTORY
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight leading-tight mb-6">
                {ABOUT_US_CONTENT.title}
              </h2>
              <p className="text-lg text-stone-700 font-sans font-light leading-relaxed mb-6">
                {ABOUT_US_CONTENT.subtitle}
              </p>
              <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed mb-8 text-justify">
                {ABOUT_US_CONTENT.story}
              </p>

              {/* Visual highlights checkmark */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {points.map((pt, i) => (
                  <div key={i} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-natural-green mt-0.5 shrink-0" />
                    <span className="text-sm text-stone-700 font-medium font-sans">{pt}</span>
                  </div>
                ))}
              </div>

              {/* Director Statement Block */}
              <div className="bg-white rounded-2xl p-6 border-l-4 border-natural-green flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5 relative shadow-sm border border-natural-border/60">
                <Quote className="w-10 h-10 text-natural-green/20 absolute right-4 top-4" />
                <div className="text-left relative z-10">
                  <p className="font-serif italic text-base text-stone-800 leading-relaxed mb-3">
                    "{ABOUT_US_CONTENT.quote}"
                  </p>
                  <div>
                    <span className="font-sans font-bold text-sm text-natural-dark block">
                      {ABOUT_US_CONTENT.director}
                    </span>
                    <span className="text-xs text-stone-500 uppercase tracking-wider font-semibold">
                      {ABOUT_US_CONTENT.directorTitle}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
