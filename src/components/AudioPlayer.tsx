"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Music, Sparkles } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSynthesizerReady, setIsSynthesizerReady] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Soft romantic pentatonic arpeggio notes in Hz (C major / A minor ambient wedding chords)
  const notes = [
    261.63, 329.63, 392.00, 523.25, 659.25, 783.99, // C4, E4, G4, C5, E5, G5
    220.00, 261.63, 329.63, 440.00, 523.25, 659.25, // A3, C4, E4, A4, C5, E5
    174.61, 220.00, 261.63, 349.23, 440.00, 523.25, // F3, A3, C4, F4, A4, C5
    196.00, 246.94, 293.66, 392.00, 493.88, 587.33  // G3, B3, D4, G4, B4, D5
  ];

  const playNote = (freq: number) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Gentle warm triangle / sine wave like music box or harp
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 2.6);
  };

  const startAmbientMusic = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    let noteIndex = 0;
    // Play initial note
    playNote(notes[0]);

    intervalRef.current = setInterval(() => {
      noteIndex = (noteIndex + 1) % notes.length;
      // Add random soft octave variation
      const freq = notes[noteIndex];
      playNote(freq);
      
      // Occasionally play harmony note
      if (Math.random() > 0.4) {
        setTimeout(() => {
          playNote(notes[(noteIndex + 2) % notes.length]);
        }, 180);
      }
    }, 900);

    setIsPlaying(true);
    setIsSynthesizerReady(true);
  };

  const stopAmbientMusic = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAmbientMusic();
    } else {
      startAmbientMusic();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={togglePlay}
        aria-label="Toggle ambient wedding melody"
        className="group relative flex items-center gap-3 px-4 py-3 rounded-full glass-panel-gold hover:border-[#D4AF37] transition-all duration-300 shadow-xl cursor-pointer"
      >
        <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] group-hover:scale-110 transition-transform">
          {isPlaying ? (
            <Volume2 className="w-4 h-4 animate-pulse text-[#F3E5AB]" />
          ) : (
            <VolumeX className="w-4 h-4 text-gray-400" />
          )}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]"></span>
            </span>
          )}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] tracking-widest uppercase font-semibold text-[#D4AF37] flex items-center gap-1">
            <Music className="w-2.5 h-2.5" /> {isPlaying ? "Playing Theme" : "Wedding Theme"}
          </span>
          <span className="text-xs text-gray-300 font-light">
            {isPlaying ? "Romantic Chimes" : "Tap for Music"}
          </span>
        </div>
      </button>
    </div>
  );
}
