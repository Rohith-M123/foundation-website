/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { Filter, X, Eye, ZoomIn } from "lucide-react";

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = [
    { label: "All memories", id: "all" },
    { label: "Education Support", id: "education" },
    { label: "Healthcare & Therapy", id: "healthcare" },
    { label: "Safe Shelter", id: "shelter" },
    { label: "Recreation & Joy", id: "recreation" },
    { label: "Skill Vocations", id: "skills" },
  ];

  const filteredItems = activeFilter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-natural-card/40 border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
            VISUAL WORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            HopeBridge Photo Gallery
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-5" />
          <p className="text-stone-700 font-sans font-light text-base sm:text-lg">
            Glimpses into the everyday lives of our children—studies, celebrations, clinical healing checkpoints, and vocational trade labs.
          </p>
        </div>

        {/* Dynamic Category Filter bar */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12" id="gallery-filters">
          <div className="flex items-center space-x-2 mr-2 text-stone-400 font-mono text-xs">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter by:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                activeFilter === cat.id
                  ? "bg-natural-orange text-white shadow-md shadow-natural-orange/10"
                  : "bg-white hover:bg-natural-card border border-natural-border text-natural-dark"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Photo Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-natural-border cursor-pointer h-[260px]"
                onClick={() => setSelectedPhoto(item)}
              >
                {/* Product/Scene Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Title and quick button */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="bg-natural-orange text-white p-2 rounded-lg w-fit mb-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[9px] font-bold text-natural-orange uppercase tracking-widest block mb-1">
                    Category: {item.category}
                  </span>
                  <h4 className="text-white font-sans font-bold text-base leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-stone-300 text-xs mt-1.5 font-light truncate">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4"
              id="gallery-lightbox"
            >
              {/* Escape Trigger Card */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-stone-900 border border-stone-880 text-stone-300 hover:text-white pointer hover:bg-stone-800 focus:outline-none"
                title="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full bg-stone-900 border border-stone-850 rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Image Part */}
                  <div className="md:col-span-8 bg-stone-950 flex items-center h-[300px] sm:h-[450px]">
                    <img
                      src={selectedPhoto.imageUrl}
                      alt={selectedPhoto.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Copy Details bar */}
                  <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between text-stone-100 h-full min-h-[150px] md:min-h-[450px]">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-natural-orange uppercase tracking-widest bg-natural-orange/10 border border-natural-orange/20 px-3 py-1.5 rounded-lg w-fit block mb-4">
                        {selectedPhoto.category} Memory
                      </span>
                      <h3 className="text-xl font-sans font-black text-white leading-tight mb-3">
                        {selectedPhoto.title}
                      </h3>
                      <p className="text-stone-300 text-sm leading-relaxed font-sans font-light">
                        {selectedPhoto.description}
                      </p>
                    </div>

                    <div className="border-t border-stone-800 pt-6 mt-8">
                      <p className="text-[10px] text-stone-500 font-mono">
                        VERIFIED CAMPUS CAPTURE
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
