/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Heart, Menu, X, Gift, UserPlus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "About Us", id: "about" },
    { label: "Our Programs", id: "programs" },
    { label: "Impact", id: "impact" },
    { label: "Success Stories", id: "stories" },
    { label: "Gallery", id: "gallery" },
    { label: "Events", id: "events" },
    { label: "Contact", id: "contact" },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 text-natural-dark shadow-md shadow-stone-100/50 backdrop-blur-md border-b border-natural-border py-2.5"
          : "bg-natural-bg/95 text-natural-dark border-b border-natural-border/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleItemClick("hero")}
          className="flex items-center space-x-2.5 group focus:outline-none"
          id="nav-logo"
        >
          <div className="bg-natural-green p-2 rounded-full text-white shadow-md transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <div className="text-left">
            <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight text-natural-green leading-none block">
              HopeBridge
            </span>
            <span className="text-[10px] text-stone-500 tracking-widest uppercase block mt-0.5 font-medium">
              Foundation
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7" id="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 focus:outline-none cursor-pointer ${
                activeSection === item.id
                  ? "text-natural-orange font-semibold"
                  : "text-natural-dark/85 hover:text-natural-green"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-natural-orange"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* CTAs Desktop */}
        <div className="hidden sm:flex items-center space-x-3.5" id="desktop-ctas">
          <button
            onClick={() => handleItemClick("volunteer")}
            className="flex items-center space-x-1.5 px-4 py-2 border border-natural-green text-natural-green hover:bg-natural-green hover:text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Volunteer</span>
          </button>
          <button
            onClick={() => handleItemClick("donations")}
            className="flex items-center space-x-1.5 bg-natural-orange text-white hover:bg-natural-orange-hover px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-natural-orange/15 cursor-pointer"
          >
            <Gift className="w-4 h-4 fill-current" />
            <span>Donate Now</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center space-x-2">
          <button
            onClick={() => handleItemClick("donations")}
            className="sm:hidden bg-natural-orange text-white p-2 rounded-full text-xs font-bold shadow-md focus:outline-none"
            title="Donate"
          >
            <Gift className="w-4 h-4 fill-current" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl text-natural-dark/80 hover:text-natural-green hover:bg-stone-100 transition-colors focus:outline-none"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-natural-border overflow-hidden shadow-inner"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 max-w-xl mx-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold tracking-wide transition-all ${
                    activeSection === item.id
                      ? "bg-natural-orange/10 text-natural-orange"
                      : "text-natural-dark/80 hover:bg-stone-50 hover:text-natural-green"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-natural-border">
                <button
                  onClick={() => handleItemClick("volunteer")}
                  className="flex items-center justify-center space-x-1.5 px-4 py-3 border border-natural-green text-natural-green rounded-full text-xs font-bold tracking-wider uppercase hover:bg-natural-green/5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Volunteer</span>
                </button>
                <button
                  onClick={() => handleItemClick("donations")}
                  className="flex items-center justify-center space-x-1.5 bg-natural-orange text-white px-4 py-3 rounded-full text-xs font-bold tracking-wider uppercase shadow-md shadow-natural-orange/15"
                >
                  <Gift className="w-4 h-4 fill-current" />
                  <span>Donate</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
