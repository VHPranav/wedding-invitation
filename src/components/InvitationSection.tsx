"use client";

import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export default function InvitationSection() {
  const fullText =
    "Together with our parents and families, we warmly invite you to join us as we embark on this sacred journey of love, harmony, and togetherness. Your presence and blessings will make our special day truly unforgettable.";

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [isInView, fullText]);

  return (
    <section
      ref={sectionRef}
      id="invitation"
      className="relative min-h-screen h-screen w-full flex items-center justify-center px-6 sm:px-12 lg:px-24 text-center overflow-hidden section-custom-bg"
    >
      {/* Light subtle scrim for contrast if needed */}
      <div className="absolute inset-0 bg-white/10 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <p
          className="text-2xl sm:text-4xl md:text-5xl font-serif italic text-[#111111] leading-relaxed tracking-wide drop-shadow-sm font-medium"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          &ldquo;{displayedText}
          <span
            className={`inline-block w-0.5 sm:w-1 h-6 sm:h-10 ml-1.5 bg-[#111111] align-middle ${
              isTypingComplete ? "animate-pulse" : "animate-bounce"
            }`}
          />
          &rdquo;
        </p>
      </div>
    </section>
  );
}
