import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Sruthi & Vishnu | The Wedding Celebration",
  description:
    "We cordially invite you to celebrate the union of Sruthi & Vishnu. Join us on November 28, 2026 for our wedding ceremony and grand reception.",
  keywords: ["Sruthi and Vishnu", "Wedding Invitation", "Indian Wedding", "Luxury Wedding", "Save the Date"],
  openGraph: {
    title: "Sruthi & Vishnu — Wedding Celebration",
    description: "Join us in celebrating our special day on November 28, 2026",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${jakarta.variable} ${greatVibes.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full font-sans bg-[#08090C] text-[#F3F4F6] selection:bg-[#D4AF37] selection:text-[#08090C]">
        {children}
      </body>
    </html>
  );
}
