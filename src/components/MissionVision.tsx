/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MISSION_VISION } from "../data";
import { Target, Compass, Award, Shield, Users, HeartHandshake } from "lucide-react";

export default function MissionVision() {
  const valueIcons = [Users, HeartHandshake, Shield, Award];

  return (
    <section id="mission" className="py-24 bg-white border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section with quote integration */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-green tracking-widest uppercase block mb-3">
            GUIDING COMPASS
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            Our Mission & Absolute Vision
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-6" />
          <p className="font-serif italic text-xl text-stone-700">
            "Together, we can build a brighter tomorrow."
          </p>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-20" id="mission-vision-cards">
          
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-natural-card rounded-3xl p-8 lg:p-10 shadow-md hover:shadow-lg transition-all duration-300 border border-natural-border flex flex-col justify-between"
          >
            <div>
              <div className="bg-natural-orange/10 p-4 rounded-2xl w-fit text-natural-orange mb-6">
                <Target className="w-8 h-8" />
              </div>
              <span className="font-mono text-xs font-bold text-natural-orange uppercase tracking-widest block mb-2">
                {MISSION_VISION.mission.tagline}
              </span>
              <h3 className="text-2xl font-sans font-extrabold text-natural-dark mb-4">
                {MISSION_VISION.mission.title}
              </h3>
              <p className="text-stone-700 leading-relaxed text-sm sm:text-base font-sans font-light">
                {MISSION_VISION.mission.description}
              </p>
            </div>
            <div className="border-t border-natural-border mt-8 pt-4">
              <span className="text-xs text-stone-400 font-mono">CODE OF HONEST RESTORATION</span>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-natural-green text-white rounded-3xl p-8 lg:p-10 shadow-xl transition-all duration-300 border border-natural-green-hover flex flex-col justify-between"
          >
            <div>
              <div className="bg-white/20 p-4 rounded-2xl w-fit text-white mb-6">
                <Compass className="w-8 h-8" />
              </div>
              <span className="font-mono text-xs font-bold text-natural-orange uppercase tracking-widest block mb-2">
                {MISSION_VISION.vision.tagline}
              </span>
              <h3 className="text-2xl font-sans font-extrabold text-white mb-4">
                {MISSION_VISION.vision.title}
              </h3>
              <p className="text-stone-100 leading-relaxed text-sm sm:text-base font-sans font-light">
                {MISSION_VISION.vision.description}
              </p>
            </div>
            <div className="border-t border-natural-green-hover/50 mt-8 pt-4">
              <span className="text-xs text-stone-200 mt-1.5 font-sans">OUR GRAND END-STATE STANDARD</span>
            </div>
          </motion.div>

        </div>

        {/* Core Values Section */}
        <div className="pt-8 border-t border-natural-border">
          <h3 className="text-xs font-mono font-extrabold tracking-widest text-center text-stone-500 uppercase mb-12">
            THE INTEGRITY STANDARDS WE LIVE BY
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="core-values-grid">
            {MISSION_VISION.coreValues.map((val, idx) => {
              const IconComp = valueIcons[idx] || Award;
              return (
                <div key={idx} className="bg-natural-card rounded-2xl p-6 border border-natural-border shadow-sm hover:shadow-md transition-all">
                  <div className="bg-white p-3 rounded-xl w-fit text-natural-green mb-4 shadow-sm">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h4 className="font-sans font-bold text-natural-dark text-base mb-2">
                    {val.title}
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans font-light">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
