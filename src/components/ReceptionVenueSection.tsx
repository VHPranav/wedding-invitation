"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";

export default function ReceptionVenueSection() {
  return (
    <section
      id="reception"
      className="relative min-h-screen w-full section-custom-bg text-[#111111] py-24 px-6 sm:px-12 md:px-20 overflow-hidden select-none flex flex-col justify-between"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between flex-1 gap-16 md:gap-24">
        {/* TOP SECTION: Reception Schedule Rows */}
        <div className="flex flex-col gap-10 sm:gap-12 w-full">
          {/* Row 1: Event <-> Grand Kerala Sadya */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 w-full"
          >
            <div>
              <h3
                className="font-serif italic text-3xl sm:text-4xl md:text-5xl font-normal text-[#111111] tracking-wide"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Celebration
              </h3>
              <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-1 block">
                reception
              </span>
            </div>
            <h2
              className="font-serif italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-[#111111] tracking-tight leading-none text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Lunch <span className="font-serif italic font-normal">Reception</span>
            </h2>
          </motion.div>

          {/* Row 2: Time <-> 12:00 PM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 w-full"
          >
            <div>
              <h3
                className="font-serif italic text-3xl sm:text-4xl md:text-5xl font-normal text-[#111111] tracking-wide"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Banquet Time
              </h3>
              <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-1 block">
                lunch feast
              </span>
            </div>
            <h3
              className="font-serif italic text-4xl sm:text-6xl md:text-7xl font-medium text-[#111111] leading-none text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              12:00 <span className="text-2xl sm:text-3xl font-sans font-light uppercase tracking-wider text-[#333333]">PM</span>
            </h3>
          </motion.div>

          {/* Row 3: Menu <-> Authentic Kerala Sadya */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-4 w-full"
          >
            <div>
              <h3
                className="font-serif italic text-3xl sm:text-4xl md:text-5xl font-normal text-[#111111] tracking-wide"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Feast Menu
              </h3>
              <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-1 block">
                traditional cuisine
              </span>
            </div>
            <h3
              className="font-serif italic text-3xl sm:text-5xl md:text-6xl font-medium text-[#111111] leading-none text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Grand Kerala Sadya
            </h3>
          </motion.div>

          {/* Editorial Note below schedule */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex justify-end w-full"
          >
            <p
              className="font-serif text-base sm:text-lg md:text-xl text-[#222222] font-medium leading-relaxed max-w-lg text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              {WEDDING_DATA.reception.description}
            </p>
          </motion.div>
        </div>

        {/* BOTTOM SECTION: Architectural Reception Venue Typography with Map CTA Button */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full pt-4 border-t border-black/10">
          {/* Column 1: Subi Palace Auditorium */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-8"
          >
            <h2
              className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#111111] leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Subi Palace
              <br />
              Auditorium, Thiruvilwamala
            </h2>
          </motion.div>

          {/* Column 2: Place & Location Button */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="md:col-span-4 flex flex-col items-start md:items-end text-left md:text-right"
          >
            <h3
              className="font-serif italic text-2xl sm:text-3xl font-normal text-[#111111]"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Place
            </h3>
            <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-0.5 block mb-3">
              reception venue
            </span>

            {/* Location Button */}
            <motion.a
              href={WEDDING_DATA.reception.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] hover:bg-black text-[#FAF7F2] transition-all text-xs tracking-wider uppercase font-bold cursor-pointer group shadow-lg"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>View Map</span>
              <ExternalLink className="w-3 h-3 opacity-80 group-hover:translate-x-0.5 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
