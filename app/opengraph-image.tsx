import { ImageResponse } from "next/og";

export const alt = "Allwin Alex, enterprise product designer. Turning complex systems into clear, efficient experiences.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The Dusk palette from globals.css, as tokens for the share image.
const tokens = { paper: "#12151b", ink: "#f4f1ec", muted: "#a3a9b6", rule: "#2b2f38", accent: "#a9b1f0", apricot: "#f3c38f" };

export default function OpengraphImage() {
  const { paper, ink, muted, rule, accent, apricot } = tokens;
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
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: muted }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: accent }} />
          <span>Allwin Alex</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, letterSpacing: -2, lineHeight: 1.04 }}>
          <span>Turning complex</span>
          <span>systems into clear,</span>
          <span>efficient experiences</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 24, color: muted, borderTop: `1px solid ${rule}`, paddingTop: 24 }}>
          <span>9+ years</span>
          <span>SaaS, cloud and infra</span>
          <span>AI-assisted UX</span>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: apricot }} />
            <span>UX Lead at Aziro</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
