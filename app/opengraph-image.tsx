import { ImageResponse } from "next/og";

export const alt = "Allwin Alex — Enterprise product designer. Complex systems. Clear decisions.";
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
          padding: "72px 80px",
          background: "linear-gradient(125deg, #e6f1ff 0%, #f1efff 58%, #fff1e9 100%)",
          color: "#152B4B",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#2A4D88" }} />
          Allwin Alex · Enterprise product designer
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          <span>Complex systems.</span>
          <span style={{ color: "#2A4D88" }}>Clear decisions.</span>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 28, color: "#344E70" }}>
          <span>9+ years in product design</span>
          <span>Cloud · SaaS · AI platforms</span>
          <span>UX Lead at Aziro</span>
        </div>
      </div>
    ),
    size,
  );
}
