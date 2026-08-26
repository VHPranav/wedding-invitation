"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play, Heart } from "lucide-react";

export default function HeroSection() {
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [progress, setProgress] = useState(0);

  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Get active video based on screen size
  const getActiveVideo = () => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      return desktopVideoRef.current;
    }
    return mobileVideoRef.current;
  };

  const handleStartPlay = () => {
    const video = getActiveVideo();
    if (video) {
      video.muted = true; // ensure unblocked autoplay
      video
        .play()
        .then(() => {
          setHasStartedPlaying(true);
        })
        .catch((err) => {
          console.log("Video play triggered:", err);
          setHasStartedPlaying(true);
        });
    }
  };

  // Autoplay or prime the first frame on initial mount
  useEffect(() => {
    const dVideo = desktopVideoRef.current;
    const mVideo = mobileVideoRef.current;

    [dVideo, mVideo].forEach((v) => {
      if (v) {
        v.muted = true;
        // Prime the video so the first frame paints immediately without a black screen
        v.play()
          .then(() => {
            setHasStartedPlaying(true);
          })
          .catch(() => {
            // If browser blocks un-interacted autoplay, seek slightly to render the first frame
            v.currentTime = 0.05;
          });
      }
    });
  }, []);

  // Intercept scroll / touch gestures to ensure playback
  useEffect(() => {
    if (isVideoEnded) return;

    const handleWheel = (e: WheelEvent) => {
      if (!isVideoEnded) {
        if (e.deltaY > 0 && !hasStartedPlaying) {
          handleStartPlay();
        }
        if (!isVideoEnded) {
          // Keep hero locked until video ends
          if (window.scrollY < 50) {
            e.preventDefault();
          }
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isVideoEnded) {
        const touchCurrentY = e.touches[0].clientY;
        if (touchStartY - touchCurrentY > 10 && !hasStartedPlaying) {
          handleStartPlay();
        }
        if (window.scrollY < 50) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [hasStartedPlaying, isVideoEnded]);

  // Video timeupdate and ended handlers
  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.duration) {
      const pct = (video.currentTime / video.duration) * 100;
      setProgress(pct);

      // In case onEnded doesn't fire on some mobile browsers
      if (video.currentTime >= video.duration - 0.25 && !isVideoEnded) {
        setIsVideoEnded(true);
      }
    }
  };

  const handleVideoEnded = () => {
    setIsVideoEnded(true);
    setProgress(100);
  };

  const scrollToNext = () => {
    const nextSection = document.getElementById("invitation");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden text-center bg-transparent"
    >
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Desktop Video */}
        <video
          ref={desktopVideoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleVideoEnded}
          onLoadedData={(e) => {
            const v = e.currentTarget;
            if (v.paused && !hasStartedPlaying) {
              v.currentTime = 0.05;
            }
          }}
          className="hidden md:block absolute inset-0 w-full h-full object-cover filter brightness-95 contrast-105"
        >
          <source src="/media/desktop.mp4#t=0.01" type="video/mp4" />
        </video>

        {/* Mobile Video */}
        <video
          ref={mobileVideoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleVideoEnded}
          onLoadedData={(e) => {
            const v = e.currentTarget;
            if (v.paused && !hasStartedPlaying) {
              v.currentTime = 0.05;
            }
          }}
          className="block md:hidden absolute inset-0 w-full h-full object-cover filter brightness-95 contrast-105"
        >
          <source src="/media/mobile.mp4#t=0.01" type="video/mp4" />
        </video>

        {/* Subtle Video Overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isVideoEnded ? "bg-black/35" : "bg-black/5"
          }`}
        />
      </div>

      {/* State 1: Prompt to Scroll / Start when idle (if video blocked) */}
      <AnimatePresence>
        {!hasStartedPlaying && !isVideoEnded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            onClick={handleStartPlay}
            className="relative z-20 flex flex-col items-center justify-center cursor-pointer select-none px-4"
          >
            <div className="p-4 sm:p-5 rounded-full glass-panel-gold border border-[#D4AF37]/50 shadow-[0_0_35px_rgba(212,175,55,0.3)] mb-4 group hover:scale-110 transition-transform">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 text-[#F3E5AB] fill-[#D4AF37] ml-0.5 animate-pulse" />
            </div>
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#F3E5AB] font-medium drop-shadow-md">
              Scroll Down or Tap to Begin
            </span>
            <ChevronDown className="w-5 h-5 text-[#D4AF37] animate-bounce mt-2" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* State 2: Video Progress Bar at the top while playing */}
      {hasStartedPlaying && !isVideoEnded && (
        <div className="absolute top-0 inset-x-0 h-1 bg-white/10 z-30">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* State 3: Video Ended -> Luxury Calligraphic Wedding Reveal Matching Reference */}
      <AnimatePresence>
        {isVideoEnded && (
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center select-none"
          >
            {/* White Heart Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-2"
            >
              <Heart className="w-5 h-5 text-white/95 fill-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] mx-auto" />
            </motion.div>

            {/* We're getting married */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-2xl sm:text-3xl md:text-4xl text-[#FAF7F2] italic font-serif tracking-wider mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              We&apos;re getting married
            </motion.p>

            {/* Thin Divider with heart */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center gap-3 w-40 sm:w-56 mb-4"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/50 to-white/75" />
              <Heart className="w-2.5 h-2.5 text-white/80 fill-white/80" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-white/50 to-white/75" />
            </motion.div>

            {/* Groom Name in Flowing Script Calligraphy */}
            <motion.h2
              initial={{ opacity: 0, y: 25, filter: "blur(15px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="text-6xl sm:text-8xl md:text-9xl text-[#F2C94C] tracking-normal leading-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)] font-normal my-0"
              style={{ fontFamily: "var(--font-script), cursive" }}
            >
              Vishnu
            </motion.h2>

            {/* Elegant Ampersand */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-3xl sm:text-5xl text-[#F2C94C] italic my-0 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
              style={{ fontFamily: "var(--font-script), cursive" }}
            >
              &amp;
            </motion.div>

            {/* Bride Name in Flowing Script Calligraphy */}
            <motion.h2
              initial={{ opacity: 0, y: 25, filter: "blur(15px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.9 }}
              className="text-6xl sm:text-8xl md:text-9xl text-[#F2C94C] tracking-normal leading-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)] font-normal my-0 mb-8"
              style={{ fontFamily: "var(--font-script), cursive" }}
            >
              Sruthi
            </motion.h2>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              onClick={scrollToNext}
              className="flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors cursor-pointer group"
            >
              <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase font-light drop-shadow">
                SCROLL
              </span>
              <ChevronDown className="w-4 h-4 text-white/90 animate-bounce group-hover:translate-y-0.5 transition-transform" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
