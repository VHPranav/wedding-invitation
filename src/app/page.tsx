"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import InvitationSection from "@/components/InvitationSection";
import ScratchCardSection from "@/components/ScratchCardSection";
import CountdownSection from "@/components/CountdownSection";
import OurStorySection from "@/components/OurStorySection";
import ReceptionVenueSection from "@/components/ReceptionVenueSection";
import RSVPSection from "@/components/RSVPSection";
import FooterSection from "@/components/FooterSection";
import AudioPlayer from "@/components/AudioPlayer";
import ThreeLeafWind from "@/components/ThreeLeafWind";

export default function Home() {
  return (
    <main className="relative min-h-screen text-[#F3F4F6] selection:bg-[#D4AF37] selection:text-[#07100D] overflow-hidden">
      {/* 3D Floating Kerala Lotus & Jasmine Wind Effect */}
      <ThreeLeafWind />

      {/* Luxury Film Grain Texture Overlay */}
      <div className="bg-grain" aria-hidden="true" />

      {/* Ambient Romantic Theme Audio Player */}
      <AudioPlayer />

      {/* Section 1: Intro Video Hero Section */}
      <HeroSection />

      {/* Section 2: Invitation with Typing Animation */}
      <InvitationSection />

      {/* Section 3: Scratch to Reveal Wedding Date */}
      <ScratchCardSection />

      {/* Section 4: Live Wedding Ceremony & Countdown */}
      <CountdownSection />

      {/* Section 5: Our Story Carousel */}
      <OurStorySection />

      {/* Section 6: Reception Location, Feast & Program (Subi Palace) */}
      <ReceptionVenueSection />

      {/* Section 7: Interactive RSVP Form with Confetti */}
      <RSVPSection />

      {/* Section 8: Footer & Hospitality Info */}
      <FooterSection />
    </main>
  );
}
