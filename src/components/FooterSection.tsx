"use client";

import React, { useState } from "react";
import { Heart, Copy, Check, Phone, ArrowUp, Hash } from "lucide-react";

export default function FooterSection() {
  const [hashtagCopied, setHashtagCopied] = useState(false);
  const hashtag = "#SruthiVishnuForever";

  const handleCopyHashtag = () => {
    navigator.clipboard.writeText(hashtag);
    setHashtagCopied(true);
    setTimeout(() => setHashtagCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative section-custom-bg py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden text-[#111111]">
      <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">


        {/* Couple Names */}
        <h3
          className="font-serif text-3xl sm:text-4xl text-[#111111] font-medium mb-3 tracking-wide"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          Sruthi &amp; Vishnu
        </h3>

        <p className="text-[#333333] font-normal text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          With immense gratitude for your love, support, and presence as we step into our lifelong adventure together.
        </p>

        {/* Wedding Hashtag Badge */}
        <div className="mb-10">
          <button
            onClick={handleCopyHashtag}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/80 hover:bg-white border border-black/20 text-[#111111] text-xs font-bold uppercase tracking-widest transition-all cursor-pointer group shadow-sm"
          >
            <Hash className="w-3.5 h-3.5 text-[#AA7C11]" />
            <span>{hashtag}</span>
            {hashtagCopied ? (
              <Check className="w-3.5 h-3.5 text-green-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-gray-500 group-hover:text-black" />
            )}
          </button>
          <span className="block text-[11px] text-[#555555] mt-2 font-medium">
            Tag your photos &amp; videos with our wedding hashtag!
          </span>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-black/10 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-[#555555] font-medium">
          <p>© 2026 Sruthi &amp; Vishnu. All rights reserved.</p>
          <a
            href="https://outriftmedia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs tracking-widest uppercase text-[#555555] hover:text-black transition-colors group cursor-pointer mt-2 sm:mt-0"
          >
            <span>Powered by <span className="text-[#111111] font-semibold group-hover:text-black">Outrift Media</span></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
