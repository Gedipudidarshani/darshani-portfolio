import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — AI & Data Science Engineer`;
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
          justifyContent: "center",
          padding: 80,
          background: "#0b0f14",
          color: "#e6edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#34d399", marginBottom: 24 }}>~/darshani</div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{profile.name}</div>
        <div style={{ fontSize: 34, color: "#22d3ee", marginTop: 28 }}>
          {profile.headlineParts.join("  •  ")}
        </div>
        <div style={{ fontSize: 26, color: "#9aa8b8", marginTop: 40 }}>
          2× IBM Z Datathon Winner • IEEE & Springer Published
        </div>
      </div>
    ),
    size,
  );
}
