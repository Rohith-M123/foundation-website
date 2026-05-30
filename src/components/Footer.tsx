/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Heart, Send, Check } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setSuccess(true);
    setNewsEmail("");
  };

  return (
    <footer className="bg-natural-green border-t border-natural-green-hover/20 text-stone-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-natural-green-hover/20" id="footer-links">
          
          {/* Brand block (5 columns) */}
          <div className="md:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate("hero")}
              className="flex items-center space-x-2.5 group focus:outline-none cursor-pointer"
            >
              <div className="bg-natural-orange p-2 rounded-lg text-white">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div className="text-left">
                <span className="font-sans font-extrabold text-base sm:text-lg tracking-wide uppercase leading-none block text-white">
                  HopeBridge
                </span>
                <span className="text-[9px] text-natural-orange font-bold font-mono tracking-widest uppercase block mt-0.5">
                  Foundation
                </span>
              </div>
            </button>
            
            <p className="text-stone-200 text-xs sm:text-sm leading-relaxed max-w-sm">
              We stand as a professional harbor, restoring the emotional attachment, educational metrics, healthy developmental profiles, and career trade skills of orphaned children.
            </p>

            <div className="pt-2">
              <span className="inline-block bg-natural-orange/20 border border-natural-orange/40 text-natural-orange text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded">
                Registered 501(c)(3) Global Charity
              </span>
            </div>
          </div>

          {/* Nav Jumps block (3 columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-black text-natural-orange uppercase tracking-widest">
              Sitemap Shortcuts
            </h4>
            
            <ul className="space-y-2 text-xs sm:text-sm text-stone-200 font-medium font-sans">
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-natural-orange transition cursor-pointer">
                  About Sanctuary
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("programs")} className="hover:text-natural-orange transition cursor-pointer">
                  Empowerment Programs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("stories")} className="hover:text-natural-orange transition cursor-pointer">
                  Transformation Stories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("donations")} className="hover:text-natural-orange transition cursor-pointer">
                  Sponsorship Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("volunteer")} className="hover:text-natural-orange transition cursor-pointer">
                  Mentor Registrations
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter block (4 columns) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-black text-natural-orange uppercase tracking-widest">
              Impact Chronicles (Newsletter)
            </h4>
            <p className="text-xs text-stone-200 leading-relaxed font-sans font-light">
              Receive a monthly bimonthly chronicle containing children university admissions, art gallery launches, and fiscal reports.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  required
                  type="email"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Insert email address..."
                  className="w-full px-4 py-2.5 rounded-l-xl border-none focus:outline-none focus:ring-2 focus:ring-natural-orange text-xs text-stone-900 bg-white"
                />
                <button
                  type="submit"
                  className="bg-natural-orange hover:bg-natural-orange-hover text-white px-4 rounded-r-xl font-bold uppercase tracking-wider text-[10px] flex items-center shrink-0 cursor-pointer"
                >
                  {success ? <Check className="w-4 h-4 text-white" /> : <Send className="w-3.5 h-3.5 text-white" />}
                </button>
              </div>
              {success && (
                <p className="text-emerald-300 text-[10px] font-bold">Successfully enrolled! Thank you.</p>
              )}
            </form>
          </div>

        </div>

        {/* Lower Copy metrics */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] sm:text-xs text-stone-300 font-mono space-y-4 sm:space-y-0" id="footer-legal">
          <div>
            <span>© 2026 HopeBridge Foundation. Licensed under Apache 2.0. All Rights Reserved.</span>
          </div>
          <div className="text-center sm:text-right">
            <span>All monetary donations are 100% tax-deductible to the full scope of regional law.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
