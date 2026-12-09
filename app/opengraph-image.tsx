import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFF9F5", color: "#111111", padding: "70px", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, textTransform: "uppercase" }}>
          <span>Dhruvi Mittal</span>
          <span style={{ color: "#C9183A" }}>DM.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 0.95, letterSpacing: -3 }}>
            <span>Full-Stack Developer</span>
            <span>&amp; AI Engineer</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#641B32", fontStyle: "italic" }}>Building software that solves real problems.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#6f5f63" }}>
          <span>Delhi, India</span>
          <span>dhruvimittal.in</span>
        </div>
      </div>
    </div>,
    size
  );
}
