/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { UPCOMING_EVENTS } from "../data";
import { UpcomingEvent } from "../types";
import { Calendar, Clock, MapPin, Users, Check, Sparkles, AlertCircle } from "lucide-react";

export default function EventSection() {
  const [events, setEvents] = useState<UpcomingEvent[]>(UPCOMING_EVENTS);
  const [registeredEventId, setRegisteredEventId] = useState<string | null>(null);
  const [attendeeEmail, setAttendeeEmail] = useState<string>("");
  const [activeRegistrationEvent, setActiveRegistrationEvent] = useState<UpcomingEvent | null>(null);
  const [errorText, setErrorText] = useState("");

  const handleOpenRegister = (event: UpcomingEvent) => {
    if (event.capacity <= 0 || registeredEventId === event.id) return;
    setActiveRegistrationEvent(event);
    setErrorText("");
    setAttendeeEmail("");
  };

  const handleConfirmRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!attendeeEmail) {
      setErrorText("Please enter your email address.");
      return;
    }

    if (!activeRegistrationEvent) return;

    // Decrement capacity
    setEvents(prev =>
      prev.map(evt => {
        if (evt.id === activeRegistrationEvent.id) {
          return { ...evt, capacity: evt.capacity - 1 };
        }
        return evt;
      })
    );

    setRegisteredEventId(activeRegistrationEvent.id);
    setActiveRegistrationEvent(null);
  };

  return (
    <section id="events" className="py-24 bg-white border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
            COMMUNITY OPPORTUNITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight mb-4">
            Upcoming Events & Action Drives
          </h2>
          <div className="w-16 h-1 bg-natural-orange mx-auto mb-5" />
          <p className="text-stone-700 font-sans font-light text-base sm:text-lg">
            Connect in-person or digitally. Help pack academic boxes, bid on artworks, or teach logic systems in our community camps.
          </p>
        </div>

        {/* Responsive Events card list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="events-grid">
          {events.map((evt) => {
            const hasRegistered = registeredEventId === evt.id;
            return (
              <div
                key={evt.id}
                className={`bg-natural-card/40 rounded-3xl p-6 border-2 transition-all duration-300 flex flex-col justify-between hover:shadow-xl ${
                  hasRegistered
                    ? "border-natural-green bg-natural-green/5"
                    : "border-natural-border hover:border-natural-green/45"
                }`}
              >
                <div>
                  {/* Category Pill and Seats marker */}
                  <div className="flex items-center justify-between mb-5 select-none">
                    <span className="bg-natural-green text-white px-3 py-1 rounded-lg font-mono text-[9px] font-bold uppercase tracking-widest leading-none block">
                      {evt.category}
                    </span>
                    <span className="text-xs font-mono font-medium text-stone-500">
                      {evt.capacity > 0 ? (
                        <span className="text-natural-green font-bold bg-natural-green/10 px-2 py-0.5 rounded border border-natural-green/20">
                          {evt.capacity} seats left
                        </span>
                      ) : (
                        <span className="text-stone-400 bg-stone-100 px-2 py-0.5 rounded">Filled</span>
                      )}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-sans font-extrabold text-natural-green mb-3.5 leading-tight">
                    {evt.title}
                  </h3>

                  {/* Description */}
                  <p className="text-stone-600 text-xs sm:text-sm font-sans font-light leading-relaxed mb-6">
                    {evt.description}
                  </p>

                  {/* Schedule Details block */}
                  <div className="space-y-2.5 border-t border-natural-border pt-4 mb-6 text-stone-650 text-xs font-sans">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-natural-orange shrink-0" />
                      <span className="font-semibold text-stone-800">{evt.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-natural-orange shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-natural-orange shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>

                {/* Button Action */}
                <button
                  disabled={evt.capacity <= 0 || hasRegistered}
                  onClick={() => handleOpenRegister(evt)}
                  className={`w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none flex items-center justify-center space-x-2 ${
                    hasRegistered
                      ? "bg-natural-green text-white cursor-default"
                      : evt.capacity <= 0
                      ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                      : "bg-natural-orange hover:bg-natural-orange-hover text-white hover:shadow-lg hover:shadow-natural-orange/20"
                  }`}
                >
                  {hasRegistered ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3px]" />
                      <span>Registration Confirmed</span>
                    </>
                  ) : evt.capacity <= 0 ? (
                    <span>All Seats Filled</span>
                  ) : (
                    <span>Register a Seat</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Interactive Event Registration overlay panel Modal */}
        <AnimatePresence>
          {activeRegistrationEvent && (
            <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white border border-natural-border rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
              >
                <h3 className="text-xl font-sans font-black text-natural-green mb-2">
                  Confirm Event Seat
                </h3>
                <p className="text-xs text-natural-orange font-mono uppercase tracking-wider mb-6">
                  {activeRegistrationEvent.title}
                </p>

                <form onSubmit={handleConfirmRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5 font-sans">
                      Your Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      placeholder="e.g., alex@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/40 text-xs sm:text-sm"
                    />
                  </div>

                  {errorText && (
                    <div className="flex items-center space-x-1.5 text-xs text-red-600 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorText}</span>
                    </div>
                  )}

                  <div className="flex items-center space-x-2 bg-natural-green/5 text-natural-green border border-natural-green/25 rounded-xl p-3 text-xs mb-6">
                    <Sparkles className="w-4 h-4 shrink-0 text-natural-orange" />
                    <span>Your seat registration is free. We will send coordinates & details to this address.</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRegistrationEvent(null)}
                      className="py-3 border border-natural-border rounded-xl text-xs font-bold uppercase tracking-wider text-stone-500 hover:bg-natural-card cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="py-3 bg-natural-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-natural-orange-hover shadow-lg shadow-natural-orange/15 cursor-pointer"
                    >
                      Secure Free Seat
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
