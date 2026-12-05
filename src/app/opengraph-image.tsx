import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} -- MIS Executive & Data Analyst`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated at build time (static): no request data is used. */
export default function OpenGraphImage() {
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
          background: "#07090b",
          backgroundImage:
            "radial-gradient(circle at 80% 30%, rgba(0,229,255,0.28), rgba(7,9,11,0) 55%)",
          color: "#f5f8fa",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            color: "#00e5ff",
            textTransform: "uppercase",
          }}
        >
          MIS Executive + Data Analyst
        </div>
        <div style={{ display: "flex", fontSize: 108, fontWeight: 700, marginTop: 28 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#8a96a0", marginTop: 20 }}>
          {profile.title}
        </div>
        <div
          style={{
            display: "flex",
            width: 120,
            height: 4,
            background: "#00e5ff",
            marginTop: 48,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
