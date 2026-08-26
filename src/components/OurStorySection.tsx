"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

interface StorySlide {
  id: number;
  image: string;
}

export default function OurStorySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides: StorySlide[] = [
    {
      id: 1,
      image: "/media/WhatsApp Image 2026-08-24 at 19.44.21.jpeg",
    },
    {
      id: 2,
      image: "/media/WhatsApp Image 2026-08-24 at 19.44.21 (1).jpeg",
    },
    {
      id: 3,
      image: "/media/WhatsApp Image 2026-08-24 at 19.44.22.jpeg",
    },
  ];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.45 },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.35 },
    }),
  };

  return (
    <section
      id="story"
      className="relative min-h-screen w-full py-28 px-4 sm:px-6 lg:px-8 section-custom-bg text-center flex flex-col justify-center items-center"
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-[0.25em] text-[#111111] mb-2 font-normal drop-shadow-sm"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            OUR STORY
          </h2>

          {/* Small center motif */}
          <div className="flex items-center justify-center gap-2 my-2">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#111111]/60" />
            <Heart className="w-2.5 h-2.5 text-[#111111] fill-[#111111]" />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#111111]/60" />
          </div>

          <p
            className="text-base sm:text-xl text-[#222222] italic font-serif tracking-wide"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Some chapters are written by destiny
          </p>
        </motion.div>

        {/* Pure Image Carousel Container */}
        <div className="relative mx-auto max-w-sm sm:max-w-md flex items-center justify-center">
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute -left-4 sm:-left-12 z-30 p-2.5 sm:p-3 rounded-full bg-white/80 hover:bg-white border border-black/15 text-[#111111] transition-all shadow-xl cursor-pointer group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            aria-label="Next image"
            className="absolute -right-4 sm:-right-12 z-30 p-2.5 sm:p-3 rounded-full bg-white/80 hover:bg-white border border-black/15 text-[#111111] transition-all shadow-xl cursor-pointer group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Image Display */}
          <div className="w-full relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-white/20 backdrop-blur-sm p-1 border border-black/10">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentSlide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full aspect-[9/16] sm:aspect-[3/4] flex items-center justify-center bg-black/5 rounded-xl overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentSlide.image}
                  alt="Our Story Photo"
                  className="w-full h-full object-contain filter contrast-105"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dot Pagination Indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              aria-label={`Go to image ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIndex
                  ? "w-7 h-2 bg-[#111111]"
                  : "w-2 h-2 bg-black/25 hover:bg-black/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
