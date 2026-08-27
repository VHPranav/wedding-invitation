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
  metadataBase: new URL("https://sruthi-vishnunew.vercel.app"),
  title: "Sruthi & Vishnu | The Wedding Celebration",
  description:
    "We warmly invite you to join us as we embark on this sacred journey of love and togetherness on September 13, 2026.",
  keywords: ["Sruthi and Vishnu", "Wedding Invitation", "Kerala Wedding", "Save the Date", "Sruthi & Vishnu Wedding"],
  openGraph: {
    title: "Sruthi & Vishnu — Wedding Invitation 💍",
    description: "Together with our families, we invite you to celebrate our special day on Sunday, September 13, 2026.",
    url: "https://sruthi-vishnunew.vercel.app",
    siteName: "Sruthi & Vishnu Wedding",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Sruthi & Vishnu Wedding Invitation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sruthi & Vishnu — Wedding Invitation 💍",
    description: "Join us in celebrating our wedding day on Sunday, September 13, 2026.",
    images: ["/og-image.jpeg"],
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
      <body className="min-h-full font-sans bg-[#f7f9fa] text-[#111111] selection:bg-[#D4AF37] selection:text-[#08090C]">
        {children}
      </body>
    </html>
  );
}
