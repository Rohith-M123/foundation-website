/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { VolunteerApplication } from "../types";
import { UserPlus, Calendar, Award, CheckCircle2, HeartHandshake, Sparkles, X, ChevronRight } from "lucide-react";

export default function VolunteerSection() {
  const [formData, setFormData] = useState<VolunteerApplication>({
    fullName: "",
    email: "",
    phone: "",
    programOfInterest: "education",
    availability: "weekends",
    skills: "",
    motivation: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successApplication, setSuccessApplication] = useState<VolunteerApplication | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Please enter your full name.";
    if (!formData.email.trim()) newErrors.email = "Please enter your email address.";
    if (!formData.motivation.trim()) newErrors.motivation = "Please share a brief word on your motivation.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessApplication({ ...formData });
      
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        programOfInterest: "education",
        availability: "weekends",
        skills: "",
        motivation: ""
      });
    }, 1500);
  };

  return (
    <section id="volunteer" className="py-24 bg-white relative overflow-hidden border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Form Intake - 7 Cols */}
          <div className="lg:col-span-7 bg-natural-card/50 border border-natural-border rounded-3xl p-6 sm:p-10" id="volunteer-form">
            <div className="mb-8 select-none">
              <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-2">
                JOIN THE FAMILY
              </span>
              <h3 className="text-2.5xl font-sans font-black text-natural-green tracking-tight leading-none mb-3">
                Become a Volunteer Mentor
              </h3>
              <p className="text-stone-600 font-sans font-light text-sm">
                Fill out our secure intake application. Our volunteer intake committee analyzes profile suitability weekly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 flex flex-col">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Full Name
                  </label>
                  <input
                    required
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Alex Johnson"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm"
                  />
                  {errors.fullName && <p className="text-red-600 text-[10px] font-medium mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Email Address
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g., alex@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm"
                  />
                  {errors.email && <p className="text-red-600 text-[10px] font-medium mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g., +1 (555) 019-2834"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Program of Interest
                  </label>
                  <select
                    name="programOfInterest"
                    value={formData.programOfInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <option value="education">Education & English Tutoring</option>
                    <option value="healthcare">Healthcare & Therapy Support</option>
                    <option value="food">Food Sorting & Kitchen Gardening</option>
                    <option value="shelter">Home Cottage Recreation</option>
                    <option value="skills">Web Skills & Trades Coaching</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Availability Structure
                  </label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <option value="weekends">Saturdays & Sundays (Weekends)</option>
                    <option value="weekdays">Mondays to Fridays (Weekdays)</option>
                    <option value="flex">Flexible Shifts & Remote</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                    Trade Talents / Skills (Optional)
                  </label>
                  <input
                    name="skills"
                    type="text"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="e.g., Painting, Java, Cooking, First-Aid"
                    className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                  Why do you wish to join HopeBridge? (Your Motivation)
                </label>
                <textarea
                  required
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share a short summary detailing why protecting children dreams is important to you..."
                  className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-white text-xs sm:text-sm font-sans"
                />
                {errors.motivation && <p className="text-red-600 text-[10px] font-medium mt-1">{errors.motivation}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all text-white bg-natural-orange hover:bg-natural-orange-hover shadow-lg shadow-natural-orange/20 font-sans flex items-center justify-center space-x-2 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Registering Application...</span>
                  </div>
                ) : (
                  <>
                    <HeartHandshake className="w-5 h-5 text-white" />
                    <span>Submit Volunteer Enrollment</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Marketing Story Panel - 5 Cols */}
          <div className="lg:col-span-5 relative order-first lg:order-last" id="volunteer-marketing">
            <div className="relative z-10">
              <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
                MEET THY PEERS
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight leading-none mb-6">
                Be a Mentor, Build a Legacy
              </h2>
              <p className="text-stone-600 font-sans font-light text-base leading-relaxed mb-8">
                Volunteering represents an deep integration. We do not just assign chores; we pair volunteers based on their career skills to match corresponding teenagers' graduation programs.
              </p>

              {/* Volunteer Testimonial Card */}
              <div className="bg-natural-card border border-natural-border rounded-2xl p-6 relative shadow-sm">
                <p className="font-serif italic text-sm text-stone-700 leading-relaxed mb-4">
                  "Sponsoring code structures for five students over weekends at HopeBridge transformed my life too. Seeing kids assemble digital assets is like witnessing a silent breakthrough."
                </p>
                <div>
                  <span className="font-sans font-bold text-xs text-natural-green block">David Kim, Software Engineer Vol</span>
                  <span className="text-[10px] text-natural-orange font-bold uppercase tracking-wider font-mono">Tech Skill Module Mentor</span>
                </div>
              </div>
            </div>

            {/* Illustration/Image in background layout */}
            <div className="mt-8 rounded-2xl overflow-hidden shadow-md border border-neutral-100 h-[200px]">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop"
                alt="Volunteers interacting holding a workshop planning chart"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>

      </div>

      {/* Success Modal Application receipt */}
      <AnimatePresence>
        {successApplication && (
          <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-stone-850 text-stone-100 rounded-3xl p-6 sm:p-10 max-w-md w-full shadow-2xl relative"
              id="volunteer-success"
            >
              <button
                onClick={() => setSuccessApplication(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-white pointer hover:bg-stone-700"
                title="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center flex flex-col items-center">
                <div className="bg-emerald-500/20 text-emerald-400 p-4 rounded-full border border-emerald-500/30 mb-5">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5px]" />
                </div>
                
                <span className="font-mono text-[10px] font-bold text-orange-400 tracking-widest uppercase block mb-1">
                  APPLICATION FILED SECURELY
                </span>
                <h3 className="text-xl sm:text-2xl font-sans font-black text-white tracking-tight mb-4 leading-tight">
                  Welcome to HopeBridge, {successApplication.fullName}!
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans font-light">
                  Thank you for stepping forward to restore child dreams. Our voluntary coordinator has cataloged your choice: <span className="text-white font-bold underline decoration-emerald-500">{successApplication.programOfInterest}</span>.
                </p>

                <div className="bg-stone-950/60 p-4 rounded-xl border border-stone-800 text-left w-full space-y-2.5 text-xs sm:text-sm font-sans mb-6">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Contact Email:</span>
                    <span className="text-stone-200">{successApplication.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Shifts Picked:</span>
                    <span className="text-stone-200 capitalize">{successApplication.availability}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 bg-emerald-500/5 px-4 py-2.5 rounded-xl border border-emerald-500/15 text-emerald-300 text-xs w-full text-center">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Expect a vetting email within 2 business days.</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
