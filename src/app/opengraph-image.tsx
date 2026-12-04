import { ImageResponse } from "next/og";

export const alt = "Alien501 - Vignesh, software development engineer";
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
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 0%, #1b1f27 0%, #000000 65%)",
          color: "#d9dde2",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 32,
            right: 32,
            bottom: 32,
            left: 32,
            border: "2px dashed rgba(156, 163, 168, 0.3)",
          }}
        />
        <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -4 }}>
          ALIEN501
        </div>
        <div style={{ display: "flex", fontSize: 40, letterSpacing: 10, color: "#9ca3a8" }}>
          VIGNESH · SOFTWARE DEVELOPER
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 30, color: "#9ca3a8" }}>
          half hooman, half alien. mostly asleep.
        </div>
      </div>
    ),
    size
  );
}
