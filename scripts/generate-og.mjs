import fs from "fs";
import path from "path";

// Create an SVG with cursive calligraphic font & elegant frame
const svgContent = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCFAF6"/>
      <stop offset="50%" stop-color="#F2EBE0"/>
      <stop offset="100%" stop-color="#E2D4BF"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#AA7C11"/>
      <stop offset="50%" stop-color="#D4AF37"/>
      <stop offset="100%" stop-color="#8C630C"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.12"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)"/>

  <!-- Outer Border Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="16" fill="none" stroke="url(#goldGrad)" stroke-width="4"/>
  <rect x="36" y="36" width="1128" height="558" rx="12" fill="none" stroke="rgba(170,124,17,0.3)" stroke-width="1.5" stroke-dasharray="8 6"/>

  <!-- Top Header Motif -->
  <text x="600" y="160" text-anchor="middle" font-family="serif" font-size="20" font-weight="600" letter-spacing="8" fill="#8C630C">
    ✦ WEDDING INVITATION ✦
  </text>

  <!-- Main Cursive Title: Vishnu weds Sruthi -->
  <text x="600" y="295" text-anchor="middle" font-family="'Great Vibes', 'Brush Script MT', 'Dancing Script', 'Snell Roundhand', cursive, serif" font-size="105" font-style="italic" fill="#111111" filter="url(#shadow)">
    Vishnu weds Sruthi
  </text>

  <!-- Heart & Gold Divider -->
  <line x1="420" y1="365" x2="550" y2="365" stroke="url(#goldGrad)" stroke-width="2"/>
  <text x="600" y="373" text-anchor="middle" font-family="serif" font-size="28" fill="#AA7C11">🤍</text>
  <line x1="650" y1="365" x2="780" y2="365" stroke="url(#goldGrad)" stroke-width="2"/>

  <!-- Date & Venue Subtitle -->
  <text x="600" y="445" text-anchor="middle" font-family="serif" font-size="34" font-style="italic" fill="#222222" letter-spacing="2">
    Sunday, September 13, 2026
  </text>

  <text x="600" y="495" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="500" letter-spacing="4" fill="#666666">
    SREE VILWADHRINADHA TEMPLE • THIRUVILWAMALA, KERALA
  </text>
</svg>`;

fs.writeFileSync("public/og-image.svg", svgContent);
console.log("Created public/og-image.svg successfully");
