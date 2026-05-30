/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SUCCESS_STORIES } from "../data";
import { Quote, Sparkles, Navigation, ArrowRightCircle } from "lucide-react";

export default function SuccessStories() {
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const activeStory = SUCCESS_STORIES[activeStoryIdx];

  return (
    <section id="stories" className="py-24 bg-white border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left max-w-2xl">
            <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
              TRANSFORMED PATHWAYS
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
              Stories of Restored Hope
            </h2>
            <div className="w-16 h-1 bg-natural-orange mb-5" />
            <p className="text-stone-600 font-sans font-light text-base leading-relaxed">
              Nothing proves the power of compassion better than the resilient journeys of our children, rising from vulnerability to define their own independent futures.
            </p>
          </div>

          {/* Quick Select Buttons */}
          <div className="flex space-x-2.5 mt-6 md:mt-0" id="stories-tabs">
            {SUCCESS_STORIES.map((story, idx) => (
              <button
                key={story.id}
                onClick={() => setActiveStoryIdx(idx)}
                className={`px-5 py-2.5 rounded-xl font-sans font-bold text-sm tracking-tight transition-all cursor-pointer focus:outline-none ${
                  activeStoryIdx === idx
                    ? "bg-natural-green text-white shadow-lg scale-102"
                    : "bg-natural-card text-stone-600 hover:bg-natural-border/70"
                }`}
              >
                {story.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Panel */}
        <div className="bg-natural-card rounded-3xl border border-natural-border shadow-xl overflow-hidden" id="stories-viewport">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStory.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              
              {/* Left Image Column: 5 Cols */}
              <div className="lg:col-span-5 relative h-[300px] lg:h-[520px] bg-stone-100">
                <img
                  src={activeStory.imageUrl}
                  alt={activeStory.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/10" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center space-x-2 bg-natural-orange/95 text-white px-3 py-1 rounded-lg font-mono text-[10px] font-bold uppercase tracking-widest w-fit mb-2.5 border border-orange-400/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ALUMNI EMERITUS</span>
                  </div>
                  <h3 className="text-2xl font-sans font-extrabold text-white leading-tight">
                    {activeStory.name}
                  </h3>
                  <p className="text-stone-300 text-xs mt-1">
                    Age {activeStory.age} • Joined at age {activeStory.id === "story-aarav" ? "9" : activeStory.id === "story-mercy" ? "5" : "12"}
                  </p>
                </div>
              </div>

              {/* Right Context Content Column: 7 Cols */}
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between bg-white">
                <div>
                  {/* Dynamic Signature Citation line */}
                  <span className="text-xs font-mono font-extrabold tracking-widest text-natural-green uppercase block mb-4.5 bg-natural-green/10 px-3.5 py-1.5 rounded-lg border border-natural-green/20 w-fit">
                    ACTIVE STATUS: {activeStory.currentStatus}
                  </span>
                  
                  <h4 className="text-2xl font-sans font-black text-natural-green tracking-tight mb-4">
                    "{activeStory.title}"
                  </h4>

                  {/* Story Text */}
                  <div className="text-stone-700 text-sm sm:text-base leading-relaxed space-y-4 font-sans font-light relative">
                    <Quote className="w-12 h-12 text-stone-200 absolute -top-4 -left-3 scale-y-[-1] opacity-50 z-0 select-none pointer-events-none" />
                    <p className="relative z-10 pl-2.5">{activeStory.story}</p>
                  </div>
                </div>

                {/* Healing Transformation Summary Block */}
                <div className="border-t border-natural-border pt-8 mt-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                  <div className="md:col-span-4 bg-natural-orange/10 border border-natural-orange/20 rounded-xl p-4.5 text-center sm:text-left">
                    <span className="text-[10px] text-natural-orange font-mono font-bold tracking-widest uppercase block mb-1">
                      TRANSFORMATION
                    </span>
                    <span className="text-natural-dark text-xs font-bold font-sans">
                      Absolute Restoration
                    </span>
                  </div>
                  
                  <div className="md:col-span-8 flex items-start space-x-3">
                    <div className="bg-natural-green/10 p-2 rounded-lg text-natural-green shrink-0 select-none">
                      <ArrowRightCircle className="w-5 h-5 text-natural-green animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-400 font-mono font-bold tracking-widest uppercase block mb-1 leading-none">
                        DIGNITY TRANSITION OUTCOME:
                      </span>
                      <p className="text-natural-dark text-sm font-sans font-medium">
                        {activeStory.transformation}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
