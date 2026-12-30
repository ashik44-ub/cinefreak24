import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "CineFreak24 — Movies & TV Shows";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0d0d10", color: "#fff", borderBottom: "30px solid #f5c518" }}>
        <div style={{ display: "flex", fontSize: 110, fontWeight: 900 }}>
          <span>CINEFREAK</span><span style={{ color: "#f5c518" }}>24</span>
        </div>
        <div style={{ fontSize: 42, color: "#c8c8d2", marginTop: 24 }}>Movies &amp; TV Shows — Trending, Latest, Full Details</div>
        <div style={{ fontSize: 40, color: "#f5c518", marginTop: 28 }}>cinefreak24.vercel.app</div>
      </div>
    ),
    size,
  );
}
