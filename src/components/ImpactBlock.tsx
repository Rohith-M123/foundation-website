/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { IMPACT_STATS } from "../data";
import { Users, Trophy, Utensils, Briefcase, Award } from "lucide-react";

const StatIconMapper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "Users":
      return <Users className={className} />;
    case "Trophy":
      return <Trophy className={className} />;
    case "Utensils":
      return <Utensils className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    default:
      return <Award className={className} />;
  }
};

export default function ImpactBlock() {
  return (
    <section id="impact" className="py-24 bg-natural-bg border-b border-natural-border text-natural-dark relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-natural-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-natural-green/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Unit Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
            VERIFIED MEASURES
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            Our Measurable Social Impact
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-5" />
          <p className="text-stone-700 font-sans font-light text-sm sm:text-base">
            Every dollar is strictly accounted for, translating immediately into physical care, accredited education, and restored dignity.
          </p>
        </div>

        {/* Statistical Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="impact-stats-grid">
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-white border border-natural-border rounded-3xl p-8 flex flex-col justify-between hover:border-natural-green/40 hover:shadow-lg transition-all duration-300 shadow-sm"
            >
              <div>
                {/* Header Icon */}
                <div className="bg-natural-orange/10 p-3 rounded-xl w-fit text-natural-orange mb-6 border border-natural-orange/20">
                  <StatIconMapper name={stat.iconName} className="w-6 h-6" />
                </div>

                {/* Stat value */}
                <span className="text-4xl sm:text-5xl font-sans font-black tracking-tight text-natural-green block mb-2 leading-none">
                  {stat.value}
                </span>

                {/* Title */}
                <h3 className="text-sm font-sans font-extrabold text-natural-orange uppercase tracking-wider mb-2">
                  {stat.label}
                </h3>
              </div>

              {/* Sub description detailing what was done */}
              <p className="border-t border-natural-border pt-4 mt-6 text-xs text-stone-600 leading-relaxed font-sans font-light">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
