/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DONATION_OPTIONS } from "../data";
import { DonationSubmission } from "../types";
import { Heart, CreditCard, Gift, ShieldAlert, Sparkles, X, ChevronRight, Check } from "lucide-react";

export default function DonationSection() {
  const [frequency, setFrequency] = useState<'once' | 'monthly' | 'annually'>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number>(3000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'bank'>('card');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  
  // Custom states for validation and overlay success
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [successReceipt, setSuccessReceipt] = useState<DonationSubmission | null>(null);

  // Card details simulation states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    setCustomAmount(val);
    setSelectedAmount(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!isAnonymous && !donorName.trim()) {
      newErrors.donorName = "Please provide your name or check dynamic Anonymous donation.";
    }
    if (!donorEmail.trim()) {
      newErrors.donorEmail = "An email address is required to dispatch the tax deductible certificate.";
    }
    const finalAmount = selectedAmount > 0 ? selectedAmount : Number(customAmount);
    if (!finalAmount || finalAmount <= 0) {
      newErrors.amount = "Please select or type an amount.";
    }

    if (paymentMethod === "card") {
      if (!cardNumber || cardNumber.length < 12) newErrors.card = "Invalid simulation card number.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate standard latency
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessReceipt({
        amount: finalAmount,
        customAmount: customAmount,
        donorName: isAnonymous ? "Kind Donor" : donorName,
        donorEmail: donorEmail,
        frequency: frequency,
        paymentMethod: paymentMethod,
        isAnonymous: isAnonymous
      });

      // Reset
      setDonorName("");
      setDonorEmail("");
      setCustomAmount("");
      setSelectedAmount(3000);
      setCardNumber("");
      setCardExpiry("");
      setCardCVC("");
    }, 1800);
  };

  const activeAmount = selectedAmount > 0 ? selectedAmount : Number(customAmount) || 0;

  // Selected Option object to retrieve the emotional description dynamically
  const activeOption = DONATION_OPTIONS.find(opt => opt.amount === activeAmount);

  return (
    <section id="donations" className="py-24 bg-natural-card/35 overflow-hidden relative border-b border-natural-border">
      
      {/* Background Orbs decorative elements */}
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-natural-orange/5 rounded-full blur-3xl pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Story - 5 Cols */}
          <div className="lg:col-span-5" id="donations-copy">
            <span className="font-mono text-xs font-bold text-natural-orange tracking-widest uppercase block mb-3">
              YOUR PARTNERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-black text-natural-green tracking-tight leading-tight mb-6">
              Empower a Young Life Today
            </h2>
            <p className="text-stone-700 font-sans font-light text-base leading-relaxed mb-6">
              When you sponsor HopeBridge children, you provide more than a temporary handshake. You actively build their transition towards secure housing, accredited medical therapy, school scholarships, and digital technology masterclasses.
            </p>

            {/* Solid assurance list */}
            <div className="space-y-4 mb-8 text-stone-700 text-sm font-sans" id="donor-assurances">
              <div className="flex items-start space-x-3 bg-white p-3 rounded-xl border border-natural-border">
                <span className="p-1 px-2.5 bg-natural-green/10 text-natural-green rounded-lg font-bold shrink-0 text-xs">100%</span>
                <div>
                  <h4 className="font-bold text-natural-green">Direct Financial Channels</h4>
                  <p className="text-xs text-stone-550 font-light">Every penny routes straight to children care, school supplies, and food pantry inventories.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 bg-white p-3 rounded-xl border border-natural-border">
                <span className="p-1 px-2.5 bg-natural-green/10 text-natural-green rounded-lg font-bold shrink-0 text-xs text-center">TAX</span>
                <div>
                  <h4 className="font-bold text-natural-green">Tax Deductible Receipt</h4>
                  <p className="text-xs text-stone-550 font-light">Receive a registered tax receipt immediately via email upon transaction approval.</p>
                </div>
              </div>
            </div>

            {/* Direct quotation */}
            <div className="border-l-2 border-natural-orange pl-4 py-1 flex flex-col justify-center">
              <p className="font-serif italic text-base text-stone-700">
                "Small acts of kindness can change a child's future."
              </p>
              <span className="text-[10px] uppercase font-mono tracking-widest text-natural-orange font-bold mt-1 block">
                CARING MATRIX
              </span>
            </div>
          </div>

          {/* Right Column Interactive Terminal widget - 7 Cols */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-natural-border shadow-2xl p-6 sm:p-10 relative" id="donation-terminal">
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step 1: Frequency Selector */}
              <div className="flex items-center justify-between border-b border-natural-border pb-4">
                <span className="text-sm font-sans font-bold text-natural-green uppercase tracking-widest leading-none">
                  Sponsorship Schedule:
                </span>
                
                <div className="bg-natural-bg rounded-xl p-1 flex space-x-1 border border-natural-border" id="frequency-tabs">
                  {(['once', 'monthly', 'annually'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                        frequency === freq
                          ? "bg-natural-orange text-white shadow-sm"
                          : "text-stone-600 hover:text-stone-800"
                      }`}
                    >
                      {freq === 'once' ? 'Once' : freq === 'monthly' ? 'Monthly' : 'Annually'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Amount Selector */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-3 font-sans">
                  Select Contribution Tier
                </span>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4.5" id="donation-presets">
                  {DONATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.amount}
                      type="button"
                      onClick={() => handleAmountSelect(opt.amount)}
                      className={`p-3 rounded-2xl border-2 text-center flex flex-col items-center justify-center transition-all cursor-pointer focus:outline-none ${
                        selectedAmount === opt.amount
                          ? "border-natural-green bg-natural-green/5 text-natural-green scale-102"
                          : "border-natural-border hover:border-stone-300 text-stone-700 bg-white"
                      }`}
                    >
                      <span className="font-sans font-black text-xl">₹{opt.amount.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] font-mono leading-none block font-semibold mt-1 uppercase text-stone-500">
                        {opt.label.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Custom Amount input */}
                <div className="relative rounded-xl shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-stone-500 font-bold font-mono">
                    ₹
                  </div>
                  <input
                    type="text"
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    placeholder="Enter custom donation amount"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/45 text-sm font-sans"
                  />
                </div>
                {errors.amount && (
                  <p className="text-red-600 text-xs font-medium mt-1">{errors.amount}</p>
                )}
              </div>

              {/* Real-time description box */}
              <div className="bg-natural-bg border border-natural-border rounded-2xl p-4 flex items-start space-x-3 shadow-inner">
                <div className="bg-natural-orange/10 p-2 rounded-lg text-natural-orange shrink-0 select-none">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-natural-orange tracking-widest uppercase block mb-1">
                    YOUR ACTUAL IMPACT OUTCOME:
                  </span>
                  <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed">
                    {activeOption 
                      ? activeOption.impactDescription 
                      : activeAmount > 0 
                      ? `Provides complete specialized materials, dietician-planned milk cartons, and academic tutors calibrated exactly to a value of ₹${activeAmount.toLocaleString('en-IN')}.`
                      : "Please select or insert an amount value to view the direct physical translation of your care."}
                  </p>
                </div>
              </div>

              {/* Step 3: Billing Info */}
              <div className="space-y-4 pt-4 border-t border-natural-border">
                <div className="flex items-center justify-between">
                  <span className="block text-xs font-bold uppercase tracking-wider text-stone-700 font-sans">
                    Donor Details
                  </span>
                  
                  {/* Anonymous Toggle */}
                  <label className="flex items-center space-x-2 text-xs text-stone-500 font-medium select-none cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="rounded border-natural-border text-natural-orange focus:ring-natural-orange h-3.5 w-3.5"
                    />
                    <span>Donate anonymously</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {!isAnonymous ? (
                    <div>
                      <input
                        type="text"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/45 text-xs sm:text-sm"
                      />
                      {errors.donorName && (
                        <p className="text-red-600 text-[10px] font-medium mt-0.5">{errors.donorName}</p>
                      )}
                    </div>
                  ) : (
                    <div className="bg-natural-card border border-natural-border text-stone-500 text-xs rounded-xl px-4 py-3 flex items-center">
                      Name hidden in logs & records
                    </div>
                  )}

                  <div>
                    <input
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full px-4 py-3 rounded-xl border border-natural-border focus:outline-none focus:ring-2 focus:ring-natural-green text-stone-800 bg-natural-bg/45 text-xs sm:text-sm"
                    />
                    {errors.donorEmail && (
                      <p className="text-red-600 text-[10px] font-medium mt-0.5">{errors.donorEmail}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 4: Payment simulation */}
              <div className="space-y-4 pt-4 border-t border-natural-border">
                <span className="block text-xs font-bold uppercase tracking-wider text-stone-700 font-sans">
                  Secure Payment Method
                </span>
                
                {/* Method selector buttons */}
                <div className="grid grid-cols-3 gap-2" id="payment-methods">
                  {(['card', 'paypal', 'bank'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 rounded-xl border text-xs font-bold uppercase transition-all cursor-pointer focus:outline-none ${
                        paymentMethod === method
                          ? "border-natural-green bg-natural-green/10 text-natural-green"
                          : "border-natural-border text-stone-500 hover:bg-natural-card"
                      }`}
                    >
                      {method === 'card' ? 'Credit Card' : method === 'paypal' ? 'PayPal' : 'Wire Transfer'}
                    </button>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-2 bg-natural-bg/45 border border-natural-border rounded-2xl p-4" id="simulation-form">
                    <div className="flex items-center space-x-1 text-[10px] font-mono text-stone-550 uppercase tracking-wider mb-2">
                      <CreditCard className="w-4 h-4 text-natural-orange" />
                      <span>Encrypted Payment Simulator</span>
                    </div>
                    
                    <div>
                      <input
                        type="text"
                        value={cardNumber}
                        maxLength={19}
                        onChange={(e) => setCardNumber(e.target.value.replace(/[^0-9\s]/g, ""))}
                        placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                        className="w-full px-4 py-2 text-xs sm:text-sm rounded-lg border border-natural-border focus:outline-none focus:ring-1 focus:ring-natural-green text-stone-800 bg-white font-mono"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full px-4 py-2 text-xs rounded-lg border border-natural-border focus:outline-none focus:ring-1 focus:ring-natural-green text-stone-800 bg-white font-mono"
                      />
                      <input
                        type="password"
                        maxLength={3}
                        value={cardCVC}
                        onChange={(e) => setCardCVC(e.target.value)}
                        placeholder="CVC"
                        className="w-full px-4 py-2 text-xs rounded-lg border border-natural-border focus:outline-none focus:ring-1 focus:ring-natural-green text-stone-800 bg-white font-mono"
                      />
                    </div>
                    {errors.card && (
                      <p className="text-red-600 text-[10px] font-medium">{errors.card}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl text-sm font-extrabold uppercase tracking-widest transition-all text-white bg-natural-orange hover:bg-natural-orange-hover shadow-lg shadow-natural-orange/20 font-sans cursor-pointer flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Authorizing Secured Transaction...</span>
                  </div>
                ) : (
                  <>
                    <Heart className="w-5 h-5 fill-current animate-pulse text-white" />
                    <span>Authorize ₹{activeAmount > 0 ? activeAmount.toLocaleString('en-IN') : ""} Care Support</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* Success Receipt Modal Overlay Overlay */}
      <AnimatePresence>
        {successReceipt && (
          <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-stone-800 text-stone-100 rounded-3xl p-6 sm:p-10 max-w-xl w-full shadow-2xl relative scroll-y max-h-[90vh] overflow-y-auto"
              id="donation-receipt"
            >
              <button
                onClick={() => setSuccessReceipt(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-white pointer hover:bg-stone-700"
                title="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center flex flex-col items-center">
                <div className="bg-emerald-500/20 text-emerald-400 p-4.5 rounded-full border border-emerald-500/30 mb-6">
                  <Check className="w-8 h-8 stroke-[3.5px]" />
                </div>
                
                <span className="font-mono text-xs font-bold text-orange-400 tracking-widest uppercase block mb-1">
                  SECURED TRANSACTION APPROVED
                </span>
                <h3 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-white mb-6">
                  Thank You, {successReceipt.donorName}!
                </h3>
              </div>

              {/* Receipt metrics */}
              <div className="bg-stone-950/60 rounded-2xl p-5 border border-stone-800 space-y-3 mb-6 font-sans text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Donation Amount:</span>
                  <span className="font-bold text-white text-base font-mono">₹{successReceipt.amount.toLocaleString('en-IN')}.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Fulfilling Schedule:</span>
                  <span className="capitalize text-stone-200">{successReceipt.frequency} Support</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Tax Deductible Receipt Status:</span>
                  <span className="text-emerald-400 font-bold flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>Dispatched to {successReceipt.donorEmail}</span>
                  </span>
                </div>
              </div>

              {/* Letter from Director */}
              <div className="border-t border-stone-800 pt-6 mt-6">
                <p className="font-serif italic text-stone-300 text-sm leading-relaxed mb-4 text-justify">
                  "Dear {successReceipt.donorName}, on behalf of the 450+ children housed here at HopeBridge, I wish to share my profound gratitude. Because of your decision to support us, a child will wake up in a cozy warm cottage, eat a healthy dietician-guided breakfast, and sit at a desk equipped with pristine school notebooks. You are the specific reason they believe in a warmer future."
                </p>
                <div>
                  <span className="text-xs font-bold text-stone-200 block">Sarah Jenkins</span>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500">Executive Director, HopeBridge Foundation</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
