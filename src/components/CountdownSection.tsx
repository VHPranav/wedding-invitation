"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(WEDDING_DATA.event.targetIsoDate).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isPast: true,
        });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          isPast: false,
        });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="schedule-timer"
      className="relative min-h-screen w-full section-custom-bg text-[#111111] py-24 px-6 sm:px-12 md:px-20 overflow-hidden select-none flex flex-col justify-between"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between flex-1 gap-16 md:gap-24">
        {/* TOP SECTION: Schedule & Date Rows */}
        <div className="flex flex-col gap-10 sm:gap-12 w-full">
          {/* Row 1: Day <-> 2026.09.13 Sun */}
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
                Day
              </h3>
              <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-1 block">
                date
              </span>
            </div>
            <h2
              className="font-serif italic text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-[#111111] tracking-tight leading-none text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              2026.09.13 <span className="font-serif italic font-normal">Sun</span>
            </h2>
          </motion.div>

          {/* Row 2: Wedding Ceremony <-> 10:30 */}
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
                Wedding Ceremony
              </h3>
              <span className="font-sans text-xs tracking-widest text-[#444444] uppercase font-semibold mt-1 block">
                thalikettu
              </span>
            </div>
            <h3
              className="font-serif italic text-4xl sm:text-6xl md:text-7xl font-medium text-[#111111] leading-none text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              10:30
            </h3>
          </motion.div>

          {/* Editorial Note below ceremony */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-end w-full"
          >
            <p
              className="font-serif text-base sm:text-lg md:text-xl text-[#222222] font-medium leading-relaxed max-w-lg text-left sm:text-right"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              {WEDDING_DATA.ceremony.description}
            </p>
          </motion.div>
        </div>

        {/* MIDDLE SECTION: Integrated Live Countdown Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full py-8 border-y border-black/20 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#333333] font-bold">
            Auspicious Countdown
          </span>

          <div className="flex items-center gap-6 sm:gap-12 text-center">
            <div>
              <span
                className="font-serif italic text-3xl sm:text-5xl font-bold text-[#111111]"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {mounted ? String(timeLeft.days).padStart(3, "0") : "000"}
              </span>
              <span className="block text-[10px] tracking-widest text-[#444444] uppercase font-semibold mt-1">
                Days
              </span>
            </div>
            <span className="text-black/30 text-xl font-light">:</span>

            <div>
              <span
                className="font-serif italic text-3xl sm:text-5xl font-bold text-[#111111]"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {mounted ? String(timeLeft.hours).padStart(2, "0") : "00"}
              </span>
              <span className="block text-[10px] tracking-widest text-[#444444] uppercase font-semibold mt-1">
                Hours
              </span>
            </div>
            <span className="text-black/30 text-xl font-light">:</span>

            <div>
              <span
                className="font-serif italic text-3xl sm:text-5xl font-bold text-[#111111]"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {mounted ? String(timeLeft.minutes).padStart(2, "0") : "00"}
              </span>
              <span className="block text-[10px] tracking-widest text-[#444444] uppercase font-semibold mt-1">
                Mins
              </span>
            </div>
            <span className="text-black/30 text-xl font-light">:</span>

            <div>
              <span
                className="font-serif italic text-3xl sm:text-5xl font-bold text-[#111111]"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                {mounted ? String(timeLeft.seconds).padStart(2, "0") : "00"}
              </span>
              <span className="block text-[10px] tracking-widest text-[#444444] uppercase font-semibold mt-1">
                Secs
              </span>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM SECTION: Architectural Venue Typography with Enhanced Location Button */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full pt-4">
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
              Sree Vilwadhrinadha
              <br />
              Temple, Thiruvilwamala
            </h2>
          </motion.div>

          {/* Place & Location Button */}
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
              wedding venue
            </span>

            {/* Enhanced Location Button */}
            <motion.a
              href={WEDDING_DATA.ceremony.mapUrl}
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
