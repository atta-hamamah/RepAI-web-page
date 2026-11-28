import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "RepAI: the gym log with a brain. AI coach, auto-built plans and PR detection.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const icon = await readFile(join(process.cwd(), "public/images/repai-icon.png"));
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#EEF1F8",
          background:
            "radial-gradient(circle at 80% 30%, rgba(79,184,255,0.35), transparent 45%), radial-gradient(circle at 90% 90%, rgba(255,169,77,0.25), transparent 40%), linear-gradient(160deg, #0b1020 0%, #07090f 60%, #120d26 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iconSrc} width={84} height={84} style={{ borderRadius: 22 }} alt="" />
          <div style={{ fontSize: 44, fontWeight: 700, display: "flex" }}>
            Rep<span style={{ color: "#4FB8FF" }}>AI</span>
            <span style={{ color: "#FFA94D" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>Your gym log.</div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: -3,
              lineHeight: 1.1,
              backgroundImage: "linear-gradient(90deg, #4FB8FF, #9B8CFF 55%, #FFA94D)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Now with a brain.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#A3ABC2" }}>AI coach · Auto-built plans · PR detection · Workout Aura</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, color: "#A3ABC2" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#FFA94D" }} />
          Coming soon to Google Play · Join the waitlist
        </div>
      </div>
    ),
    size,
  );
}
