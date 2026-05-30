/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROGRAMS } from "../data";
import { Program } from "../types";
import {
  GraduationCap,
  Apple,
  HeartPulse,
  Home,
  Cpu,
  ArrowRight,
  TrendingUp,
  Award,
  ChevronDown,
  X,
  Sparkles
} from "lucide-react";

// Mini helper to map dynamically stored icon names to real Lucide components
const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "Apple":
      return <Apple className={className} />;
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    default:
      return <Award className={className} />;
  }
};

export default function ProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(PROGRAMS[0]);

  return (
    <section id="programs" className="py-24 bg-natural-card/35 overflow-hidden border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
            WHAT WE SUPPORT
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            Our Care & Empowerment Programs
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-5" />
          <p className="text-stone-700 font-sans font-light text-base sm:text-lg">
            We operate five key pillars of intervention, mending basic survival gaps and elevating children to high-income independence.
          </p>
        </div>

        {/* Dynamic Programs Portal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Side Tabs Selector: 5 Columns */}
          <div className="lg:col-span-4 flex flex-col space-y-3" id="programs-quick-selector">
            <span className="text-[10px] font-mono font-bold text-stone-500 tracking-widest uppercase mb-1 px-2.5">
              CHOOSE A DEEP DIVE FOCUS:
            </span>
            {PROGRAMS.map((prog) => {
              const isSelected = selectedProgram?.id === prog.id;
              return (
                <button
                  key={prog.id}
                  onClick={() => setSelectedProgram(prog)}
                  className={`text-left p-4.5 rounded-2xl flex items-center space-x-4 transition-all duration-300 cursor-pointer focus:outline-none border ${
                    isSelected
                      ? "bg-natural-green text-white shadow-xl border-natural-green scale-102"
                      : "bg-white hover:bg-natural-card/50 border-natural-border text-natural-dark"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl transition-colors shrink-0 ${
                      isSelected
                        ? "bg-natural-orange text-white"
                        : "bg-natural-bg text-natural-green group-hover:bg-natural-card"
                    }`}
                  >
                    <IconMapper name={prog.iconName} className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-sans font-extrabold text-sm sm:text-base block tracking-tight truncate">
                      {prog.title}
                    </span>
                    <span
                      className={`text-xs block truncate mt-0.5 leading-none ${
                        isSelected ? "text-stone-100/85" : "text-stone-500"
                      }`}
                    >
                      {prog.description}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform hidden lg:block ${
                      isSelected ? "text-natural-orange -rotate-90" : "text-stone-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detailed Portal Container Display: 8 Columns */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-natural-border shadow-xl flex flex-col justify-between" id="programs-deep-view">
            <AnimatePresence mode="wait">
              {selectedProgram && (
                <motion.div
                  key={selectedProgram.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start h-full"
                >
                  {/* Copy Column (7 columns on medium) */}
                  <div className="md:col-span-7 flex flex-col justify-between h-full">
                    <div>
                      {/* Badge / Category */}
                      <div className="flex items-center space-x-2 bg-natural-orange/10 text-natural-orange px-3.5 py-1 w-fit rounded-lg font-mono text-[10px] font-bold uppercase tracking-wider mb-4 border border-natural-orange/20">
                        <TrendingUp className="w-3.5 h-3.5 animate-bounce" />
                        <span>Core Empowerment Pillar</span>
                      </div>

                      {/* Title & Detailed Copy */}
                      <h3 className="text-2xl sm:text-3xl font-sans font-black text-natural-green tracking-tight mb-4">
                        {selectedProgram.title} Pillar
                      </h3>
                      <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                        {selectedProgram.longDescription}
                      </p>

                      {/* Core highlights */}
                      <span className="text-[10px] text-stone-400 font-mono font-bold tracking-widest uppercase block mb-3">
                        KEY DELIVERABLE HIGHLIGHTS:
                      </span>
                      <ul className="space-y-2 mb-8">
                        {selectedProgram.keyHighlights.map((high, idx) => (
                          <li key={idx} className="flex items-start text-xs sm:text-sm text-stone-700 font-medium font-sans">
                            <span className="w-2 h-2 rounded-full bg-natural-orange mt-1.5 mr-2.5 shrink-0" />
                            <span>{high}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Integrated dynamic stats block inside the program */}
                    <div className="border border-natural-border pt-4 pb-4 px-4.5 rounded-2xl bg-natural-bg/50 flex items-start space-x-3.5">
                      <div className="bg-natural-green/10 p-2.5 rounded-lg text-natural-green shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold text-natural-green uppercase tracking-widest block leading-none mb-1">
                          Current Verified Impact Metric
                        </span>
                        <p className="text-neutral-800 text-xs sm:text-sm font-sans font-bold block">
                          {selectedProgram.impactMetrics}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Program Image Frame (5 columns on medium) */}
                  <div className="md:col-span-5 relative h-full">
                    <div className="rounded-2xl overflow-hidden shadow-md border border-stone-100 bg-stone-100 h-[280px] md:h-full min-h-[220px]">
                      <img
                        src={selectedProgram.imageUrl}
                        alt={`${selectedProgram.title} activity demonstrating support`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Floating pill styling */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-xl shadow-md border border-stone-100 shrink-0 flex items-center space-x-1">
                      <IconMapper name={selectedProgram.iconName} className="w-5 h-5 text-natural-orange" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
