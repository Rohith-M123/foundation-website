/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, CheckCircle2, Send, Clock, Flame } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setSuccess(true);
      
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-natural-card/35 border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
            SINCERE CHANNELS
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            Connect With HopeBridge
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-5" />
          <p className="text-stone-700 font-sans font-light text-base sm:text-lg">
            Have questions about donor programs, university higher-education sponsorships, or corporate partnership drives? Let's talk.
          </p>
        </div>

        {/* Triple Contact Information Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" id="contact-info-cards">
          
          <div className="bg-white rounded-2xl p-6 border border-natural-border shadow-sm flex items-start space-x-4">
            <div className="bg-natural-orange/10 p-3 rounded-xl text-natural-orange shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold text-natural-orange/80 tracking-widest uppercase mb-1">
                HEALING HOTLINE
              </h4>
              <p className="font-sans font-bold text-natural-green text-sm sm:text-base">
                +91 80 4728 4920
              </p>
              <span className="text-xs text-stone-500 font-light block mt-1">
                Mon-Fri • 08:30 AM - 05:00 PM
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-natural-border shadow-sm flex items-start space-x-4">
            <div className="bg-natural-orange/10 p-3 rounded-xl text-natural-orange shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold text-natural-orange/80 tracking-widest uppercase mb-1">
                EMAIL ENQUIRIES
              </h4>
              <p className="font-sans font-bold text-natural-green text-sm sm:text-base block truncate">
                contact@hopebridge.org
              </p>
              <span className="text-xs text-stone-500 font-light block mt-1">
                Vetted within 24 operational hours
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-natural-border shadow-sm flex items-start space-x-4">
            <div className="bg-natural-orange/10 p-3 rounded-xl text-natural-orange shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold text-natural-orange/80 tracking-widest uppercase mb-1">
                SANCTUARY BASE
              </h4>
              <p className="font-sans font-bold text-natural-green text-sm sm:text-base leading-tight">
                Plot 42, HopeBridge Campus, Whitefield, Bengaluru, Karnataka, India
              </p>
              <span className="text-xs text-stone-500 font-light block mt-1">
                Gated visitor tours by appointment
              </span>
            </div>
          </div>

        </div>

        {/* Form and Map Placeholder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Form Side - 7 Cols */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-natural-border shadow-sm" id="contact-form">
            <h3 className="text-xl font-sans font-black text-natural-green mb-6">
              Write a Direct Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/40 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/40 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject (Optional)"
                  className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/40 text-xs sm:text-sm"
                />
              </div>

              <div>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Insert message text detailing your ideas..."
                  className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/40 text-xs sm:text-sm font-sans"
                />
              </div>

              {/* Success Notification Fader */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center space-x-2 bg-natural-green/5 text-natural-green border border-natural-green/20 p-4 rounded-xl text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-natural-green shrink-0" />
                    <span>Your message was securely dispatched! We will correspond soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSending || success}
                className="w-full py-3.5 px-5 bg-natural-orange hover:bg-natural-orange-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {isSending ? (
                  <span>Dispatching Message...</span>
                ) : success ? (
                  <span>Message Received!</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Styled Map Container/Info - 5 Cols */}
          <div className="lg:col-span-5 bg-natural-green text-stone-100 rounded-3xl p-6 sm:p-10 border border-natural-green-hover/30 shadow-xl flex flex-col justify-between" id="contact-map">
            
            <div className="space-y-4">
              <span className="font-mono text-[10px] font-bold text-natural-orange tracking-widest uppercase block">
                CAMPUS MAP LOCATOR
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-black text-white leading-tight">
                Our Primary Model Sanctuary Campus
              </h3>
              <p className="text-stone-200 font-sans text-xs sm:text-sm font-light leading-relaxed">
                Our primary model village is nestled in the foothills of the Western Ghats, consisting of 8 cottages, a library academy building, pediatric clinics, computer coding hubs, and community play lawns.
              </p>
            </div>

            {/* Simulated beautiful visual isometric map canvas representation */}
            <div className="my-6 rounded-2xl bg-stone-950/60 border border-natural-green-hover/30 h-[180px] p-4 flex flex-col items-center justify-center text-center relative overflow-hidden shrink-0">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-natural-orange text-white p-2 rounded-xl text-center shadow-lg transform -rotate-12 animate-pulse mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-natural-orange block font-sans">
                  HopeBridge Village Campus
                </span>
                <span className="text-[10px] text-stone-400 font-mono mt-0.5">
                  GPS Latitude 12.9716° N, Longitude 77.5946° E
                </span>
              </div>
            </div>

            <div className="border-t border-natural-green-hover/30 pt-4 flex items-center space-x-2 text-xs text-stone-200 font-mono leading-none">
              <Clock className="w-4 h-4 text-natural-orange" />
              <span>Schedules: Triage clinic operates 24/7. Visitors welcome Sat 10AM-2PM.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
