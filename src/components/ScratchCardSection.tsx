"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Sparkles, Calendar, Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function ScratchCardSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  // Initialize canvas with luxury golden glitter scratch surface
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Reset composite operation
    ctx.globalCompositeOperation = "source-over";

    // Golden metallic gradient base
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#E5C378");
    gradient.addColorStop(0.3, "#D4AF37");
    gradient.addColorStop(0.6, "#AA7C11");
    gradient.addColorStop(1, "#F3E5AB");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add Stardust / Shimmer Texture Particles on the scratch coat
    for (let i = 0; i < 700; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() * 1.5;
      ctx.fillStyle = Math.random() > 0.4 ? "rgba(255, 255, 255, 0.7)" : "rgba(212, 175, 55, 0.8)";
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Outer subtle border
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, width - 4, height - 4);

    // Calligraphic text on scratch coat
    ctx.fillStyle = "#2A200B";
    ctx.font = "italic bold 16px Cormorant Garamond, serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch with finger or mouse ✨", width / 2, height / 2 + 6);
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const calculateScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext("2d");
    if (!ctx) return 0;

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      let transparentPixels = 0;
      const totalPixels = data.length / 4;

      for (let i = 3; i < data.length; i += 16) {
        if (data[i] === 0) {
          transparentPixels += 4;
        }
      }

      const percentage = (transparentPixels / totalPixels) * 100;
      return percentage;
    } catch {
      return 0;
    }
  };

  const handleCompleteReveal = () => {
    setIsRevealed(true);

    try {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.65 },
        colors: ["#D4AF37", "#AA7C11", "#111111", "#FFFFFF"],
      });
    } catch {
      // ignore fallback
    }
  };

  const scratch = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    const pct = calculateScratchPercentage();

    if (pct > 40 && !isRevealed) {
      handleCompleteReveal();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    if (e.touches.length > 0) {
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;
    if (e.touches.length > 0) {
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = () => {
    setIsScratching(false);
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent("Sruthi & Vishnu's Wedding Celebration");
    const details = encodeURIComponent(
      "Join us to celebrate the wedding ceremony of Sruthi & Vishnu on September 13, 2026 at Sree Vilwadhrinadha Temple, Thiruvilwamala."
    );
    const location = encodeURIComponent("Sree Vilwadhrinadha Temple, Thiruvilwamala, Kerala");
    const startTime = "20260913T050000Z";
    const endTime = "20260913T103000Z";

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, "_blank");
  };

  return (
    <section
      id="scratch-reveal"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center items-center text-center overflow-hidden section-custom-bg"
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2
            className="text-4xl sm:text-5xl md:text-6xl text-[#111111] tracking-wide mb-2 italic drop-shadow-sm font-semibold"
            style={{ fontFamily: "var(--font-script), cursive" }}
          >
            Scratch to Reveal
          </h2>

          {/* Delicate divider with heart */}
          <div className="flex items-center justify-center gap-3 w-36 sm:w-48 mx-auto my-3">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#111111]/40" />
            <Heart className="w-2.5 h-2.5 text-[#111111] fill-[#111111]" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#111111]/40" />
          </div>
        </motion.div>

        {/* Scratch Card Interactive Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] aspect-[4/3] rounded-3xl overflow-hidden border border-[#AA7C11]/40 shadow-[0_15px_40px_rgba(0,0,0,0.15)] p-1 bg-white/85 backdrop-blur-md"
        >
          {/* UNDERNEATH LAYER: Revealed Date Design */}
          <div className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-white via-[#FAF7F2] to-[#F2EBD9] flex flex-col items-center justify-center p-6 text-center select-none border border-[#AA7C11]/30">
            <h3
              className="font-serif text-3xl sm:text-4xl text-[#111111] font-bold tracking-tight my-1"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              September 13, 2026
            </h3>

            <p className="text-xs sm:text-sm font-serif italic text-[#333333] mb-2">
              Sunday • Thiruvilwamala, Kerala
            </p>
          </div>

          {/* TOP LAYER: HTML5 Scratch Canvas */}
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`absolute inset-0 w-full h-full cursor-pointer touch-none transition-opacity duration-700 rounded-[22px] ${isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
          />
        </motion.div>

        {/* Action CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <button
            onClick={handleAddToCalendar}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-black text-[#FAF7F2] font-semibold text-xs uppercase tracking-widest shadow-xl transition-all duration-300 cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#D4AF37]" />
            <span>Save The Date</span>
          </button>
          <span className="text-[11px] text-[#444444] font-medium font-sans">
            Add this event to your calendar
          </span>
        </motion.div>
      </div>
    </section>
  );
}
