import { ImageResponse } from "next/og";

export const alt = "Allwin Alex — Enterprise product designer. Turning complex systems into clear, efficient experiences.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#f3f0e8",
          color: "#121211",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontFamily: "monospace", letterSpacing: 2, textTransform: "uppercase", color: "#5d594f" }}>
          <span>Allwin Alex©</span>
          <span>Enterprise product designer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, letterSpacing: -3, lineHeight: 0.95 }}>
          <span>Turning complex</span>
          <span style={{ display: "flex", gap: 24 }}>systems into <span style={{ color: "#d9431e", fontStyle: "italic" }}>clear,</span></span>
          <span>efficient experiences.</span>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 24, fontFamily: "monospace", color: "#5d594f", borderTop: "2px solid #121211", paddingTop: 22 }}>
          <span>9+ years</span>
          <span>SaaS · Cloud · Infra</span>
          <span>AI-assisted UX</span>
          <span>UX Lead · Aziro</span>
        </div>
      </div>
    ),
    size,
  );
}
