import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Vishnu weds Sruthi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #FAF7F2 0%, #E8DFD0 50%, #D5C7B2 100%)",
          position: "relative",
          border: "16px solid #C59B27",
          padding: "40px",
          fontFamily: "serif",
        }}
      >
        {/* Inner Decorative Golden Border */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(170, 124, 17, 0.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        />

        {/* Top Header Motif */}
        <div
          style={{
            fontSize: "22px",
            letterSpacing: "8px",
            color: "#7A5408",
            textTransform: "uppercase",
            marginBottom: "16px",
            fontWeight: 600,
          }}
        >
          WEDDING INVITATION
        </div>

        {/* Main Cursive Title */}
        <div
          style={{
            fontSize: "96px",
            fontStyle: "italic",
            color: "#111111",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: "20px",
            textShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          Vishnu weds Sruthi
        </div>

        {/* Heart Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
            color: "#AA7C11",
            fontSize: "28px",
          }}
        >
          <span>———</span>
          <span>🤍</span>
          <span>———</span>
        </div>

        {/* Date & Location Subtitle */}
        <div
          style={{
            fontSize: "32px",
            color: "#333333",
            fontStyle: "italic",
            letterSpacing: "2px",
          }}
        >
          Sunday, September 13, 2026 • Thiruvilwamala, Kerala
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
