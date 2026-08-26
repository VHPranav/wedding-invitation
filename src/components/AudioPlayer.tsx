"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    YT?: any;
  }
}

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasSeekedToStartRef = useRef<boolean>(false);

  useEffect(() => {
    // Load the YouTube IFrame Player API asynchronously
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (window.YT && window.YT.Player && !playerRef.current) {
        playerRef.current = new window.YT.Player("youtube-audio-player", {
          height: "0",
          width: "0",
          videoId: "-gyK8nKuUOA",
          playerVars: {
            autoplay: 0,
            start: 10,
            loop: 1,
            playlist: "-gyK8nKuUOA",
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
          },
          events: {
            onReady: (event: { target: { setVolume: (v: number) => void; seekTo: (s: number, a: boolean) => void } }) => {
              event.target.setVolume(70);
              event.target.seekTo(10, true);
            },
            onStateChange: (event: { data: number }) => {
              // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
              if (event.data === 1) {
                setIsPlaying(true);
                if (!hasSeekedToStartRef.current) {
                  hasSeekedToStartRef.current = true;
                  if (playerRef.current?.getCurrentTime && playerRef.current.getCurrentTime() < 10) {
                    playerRef.current.seekTo(10, true);
                  }
                }
              } else if (event.data === 2 || event.data === 0) {
                setIsPlaying(false);
              }
            },
          },
        });
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    // Optional autoplay on first user interaction starting from 10 seconds
    const handleFirstInteraction = () => {
      if (playerRef.current && typeof playerRef.current.playVideo === "function") {
        try {
          if (!hasSeekedToStartRef.current && typeof playerRef.current.seekTo === "function") {
            playerRef.current.seekTo(10, true);
            hasSeekedToStartRef.current = true;
          }
          playerRef.current.playVideo();
        } catch {
          // fallback
        }
      }
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction, { once: true });
    window.addEventListener("scroll", handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        playerRef.current.destroy();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!playerRef.current || typeof playerRef.current.playVideo !== "function") return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      if (!hasSeekedToStartRef.current && typeof playerRef.current.seekTo === "function") {
        playerRef.current.seekTo(10, true);
        hasSeekedToStartRef.current = true;
      }
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  return (
    <>
      {/* Hidden YouTube IFrame Container */}
      <div ref={containerRef} className="fixed -top-96 -left-96 w-0 h-0 opacity-0 pointer-events-none" aria-hidden="true">
        <div id="youtube-audio-player" />
      </div>

      {/* Floating Speaker Icon Button Only */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/85 hover:bg-white text-[#111111] backdrop-blur-xl border border-black/15 shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#111111] animate-pulse" />
          ) : (
            <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500 group-hover:text-black" />
          )}

          {/* Glowing Animated Ring when Playing */}
          {isPlaying && (
            <span className="absolute -inset-1 rounded-full border border-[#D4AF37]/60 animate-ping pointer-events-none opacity-40" />
          )}
        </button>
      </div>
    </>
  );
}
