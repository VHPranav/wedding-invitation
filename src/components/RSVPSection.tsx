"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send, Heart, MessageCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { WEDDING_DATA } from "@/data/weddingData";

export const RSVP: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    guestName: "",
    numberOfGuests: "1",
    wishes: "",
  });

  const getWhatsAppUrl = () => {
    const phone = WEDDING_DATA.contact.rsvpWhatsAppNumber || "919845012345";
    const message = `✨ *Wedding RSVP Confirmation* ✨\n👰🤵 *Sruthi & Vishnu Wedding*\n📅 *Date:* September 13, 2026\n🏛️ *Venue:* Sree Vilwadhrinadha Temple, Thiruvilwamala\n\n👤 *Guest Name:* ${formData.guestName}\n👥 *Number of Guests:* ${formData.numberOfGuests}\n${formData.wishes ? `💌 *Wishes & Blessings:* "${formData.wishes}"\n` : ""}\nWe are excited to celebrate with you! 🎉`;
    
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    try {
      confetti({
        particleCount: 90,
        spread: 85,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#AA7C11", "#111111", "#FFFFFF"],
      });
    } catch {
      // safe fallback
    }

    // Open WhatsApp directly in new window
    const waUrl = getWhatsAppUrl();
    window.open(waUrl, "_blank");
  };

  return (
    <section
      id="rsvp"
      className="relative min-h-screen w-full section-custom-bg text-[#111111] py-24 px-6 sm:px-12 md:px-20 overflow-hidden select-none flex items-center"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* LEFT COLUMN: "Come Bless Us" Sacred Invitation Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-6 flex flex-col items-start"
        >
          <div className="flex items-center gap-2 text-[#7A5408] text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            <span>✦</span>
            <span>COME BLESS OUR CELEBRATION</span>
          </div>

          <p className="font-serif text-lg sm:text-2xl text-[#333333] tracking-widest mb-2">
            ഹൃദയപൂർവ്വം സ്വാഗതം
          </p>

          <h2
            className="font-serif italic text-4xl sm:text-6xl md:text-7xl font-normal text-[#111111] tracking-wide leading-tight"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Will You Join Our Sacred Celebration?
          </h2>

          <p
            className="font-serif italic text-base sm:text-xl text-[#222222] font-medium leading-relaxed mt-6 max-w-lg"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Your loving presence, heartfelt prayers, and auspicious blessings will make our wedding day complete as we begin our new journey together.
          </p>

          <div className="mt-8 pt-6 border-t border-black/15 flex flex-col gap-1 w-full max-w-md">
            <span className="text-xs uppercase tracking-widest text-[#7A5408] font-bold">
              Sunday, 13 September 2026
            </span>
            <span className="font-serif italic text-sm text-[#444444] font-medium">
              Sree Vilwadhrinadha Temple &amp; Subi Palace • Thiruvilwamala
            </span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Seamless Directly Integrated RSVP Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-6 w-full bg-white/80 backdrop-blur-md p-6 sm:p-10 rounded-3xl border border-black/10 shadow-xl"
        >
          <div className="w-full">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="thank-you"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-left flex flex-col items-start"
                >
                  <CheckCircle2 className="w-14 h-14 text-emerald-700 mb-4" />
                  <h3
                    className="font-serif italic text-4xl sm:text-5xl text-[#111111] font-light"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    Thank You, {formData.guestName}!
                  </h3>
                  <p
                    className="font-serif italic text-base sm:text-lg text-[#333333] mt-2 max-w-md leading-relaxed"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    Your RSVP confirmation message is ready on WhatsApp. We look forward to celebrating together with you!
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6 w-full">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ guestName: "", numberOfGuests: "1", wishes: "" });
                      }}
                      className="text-xs tracking-widest uppercase text-[#7A5408] hover:text-black font-semibold underline cursor-pointer py-2 text-center"
                    >
                      Submit Another Response
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-black/15 pb-4">
                    <div>
                      <span className="text-xs tracking-widest uppercase text-[#7A5408] font-bold">
                        RSVP
                      </span>
                      <h3
                        className="font-serif italic text-3xl sm:text-4xl text-[#111111] font-normal mt-0.5"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        Confirm Attendance
                      </h3>
                    </div>
                    <Heart className="w-5 h-5 text-[#AA7C11]" />
                  </div>

                  <div>
                    <label className="block text-[11px] tracking-wider uppercase text-[#555555] mb-1 font-bold">
                      Your Name / Family Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand & Family"
                      value={formData.guestName}
                      onChange={(e) =>
                        setFormData({ ...formData, guestName: e.target.value })
                      }
                      className="w-full py-3 bg-transparent border-b border-black/20 text-[#111111] placeholder-black/40 focus:outline-none focus:border-black text-base font-sans transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] tracking-wider uppercase text-[#555555] mb-1 font-bold">
                      Number of Guests Attending
                    </label>
                    <select
                      value={formData.numberOfGuests}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          numberOfGuests: e.target.value,
                        })
                      }
                      className="w-full py-3 bg-transparent border-b border-black/20 text-[#111111] focus:outline-none focus:border-black text-base font-sans transition-colors cursor-pointer"
                    >
                      <option value="1" className="bg-white text-black">1 Person</option>
                      <option value="2" className="bg-white text-black">2 People</option>
                      <option value="3" className="bg-white text-black">3 People</option>
                      <option value="4" className="bg-white text-black">4 People</option>
                      <option value="5+" className="bg-white text-black">5+ People (Family)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] tracking-wider uppercase text-[#555555] mb-1 font-bold">
                      Wishes &amp; Blessings for the Couple (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share your warm blessings..."
                      value={formData.wishes}
                      onChange={(e) =>
                        setFormData({ ...formData, wishes: e.target.value })
                      }
                      className="w-full py-3 bg-transparent border-b border-black/20 text-[#111111] placeholder-black/40 focus:outline-none focus:border-black text-base font-sans resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-4 py-4 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase bg-[#111111] text-white hover:bg-black font-bold flex items-center justify-center gap-3 transition-all cursor-pointer shadow-lg hover:shadow-xl"
                  >
                    <span>Send RSVP via WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVP;
