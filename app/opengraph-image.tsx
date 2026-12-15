import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "NEET Study Tracker — study log, chapter planner and question bank for NEET UG";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the link is shared on WhatsApp, X, Telegram, LinkedIn... Built at deploy time.
export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #0C0D10 0%, #111827 60%, #1E3A8A 140%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: 4, color: "#93C5FD" }}>
          <div style={{ width: 44, height: 4, background: "#3B82F6", borderRadius: 2 }} />
          BUILT FOR NEET UG
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>{SITE_NAME}</div>
          <div style={{ marginTop: 28, fontSize: 38, color: "rgba(255,255,255,0.72)", lineHeight: 1.3 }}>
            Study log · Chapter planner · Question bank
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, color: "rgba(255,255,255,0.6)" }}>
          <span>Physics</span>
          <span>·</span>
          <span>Chemistry</span>
          <span>·</span>
          <span>Biology</span>
        </div>
      </div>
    ),
    size
  );
}
