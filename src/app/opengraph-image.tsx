import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0b1514",
        color: "#e6f0ee",
        position: "relative",
      }}
    >
      {/* The same mark as icon.svg. */}
      <svg
        width="240"
        height="240"
        viewBox="0 0 64 64"
        style={{ position: "absolute", left: 880, top: 195 }}
      >
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#14a095" />
            <stop offset="1" stopColor="#0b5d57" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="15" fill="url(#g)" />
        <path
          d="M9 17H45.500a10 10 0 0 1 0 20H37M20 17v31M37 17v31"
          fill="none"
          stroke="#fff"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ fontSize: 92, lineHeight: 1.05, maxWidth: 640 }}>
        {profile.name}
      </div>
      <div style={{ fontSize: 34, marginTop: 32, color: "#4fd1c0" }}>
        {profile.title}
      </div>
    </div>,
    size,
  );
}
