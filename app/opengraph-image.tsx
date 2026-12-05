import { ImageResponse } from "next/og";

export const alt = "Allwin Alex, enterprise product designer. Turning complex systems into clear, efficient experiences.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The Editorial palette from globals.css, as tokens for the share image.
const tokens = { paper: "#f2efe7", ink: "#1b1a17", muted: "#5c574d" };

export default function OpengraphImage() {
  const { paper, ink, muted } = tokens;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: paper,
          color: ink,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontFamily: "sans-serif", color: muted }}>
          <span>Allwin Alex</span>
          <span>Enterprise product designer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, letterSpacing: -3, lineHeight: 0.95 }}>
          <span>Turning complex</span>
          <span>systems into clear,</span>
          <span>efficient experiences</span>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 26, fontFamily: "sans-serif", color: muted, borderTop: `2px solid ${ink}`, paddingTop: 24 }}>
          <span>9+ years</span>
          <span>SaaS, cloud and infra</span>
          <span>AI-assisted UX</span>
          <span>UX Lead at Aziro</span>
        </div>
      </div>
    ),
    size,
  );
}
