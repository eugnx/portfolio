import { ImageResponse } from "next/og";

export const alt = "Eugene Mahaso – Computer Science undergraduate and full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#0a0a0a", color: "#f5f5f5", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
      <div style={{ color: "#a3e635", fontSize: 30, marginBottom: 35 }}>〈Eugene /〉</div>
      <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3 }}>Eugene Mahaso</div>
      <div style={{ color: "#a3e635", fontSize: 46, marginTop: 16 }}>Software engineering portfolio</div>
      <div style={{ color: "#b3b3b3", fontSize: 28, marginTop: 28 }}>Java · Spring Boot · Next.js · SQL</div>
    </div>,
    size,
  );
}
