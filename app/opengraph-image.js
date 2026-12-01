import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Reciva AI: your WhatsApp receptionist that never sleeps, so you can.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const mark = await readFile(join(process.cwd(), "public/reciva/mark-white.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          background:
            "radial-gradient(60% 80% at 85% 100%, rgba(16,185,129,0.45), transparent 70%), radial-gradient(40% 50% at 10% 0%, rgba(16,185,129,0.15), transparent 70%), #070b12",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              background: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
            }}
          >
            <img src={markSrc} width={40} height={32} alt="" />
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>Reciva AI</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2.5 }}>
          <div style={{ display: "flex" }}>
            Your&nbsp;<span style={{ color: "#34d399" }}>WhatsApp Receptionist</span>
          </div>
          <div style={{ display: "flex" }}>that never sleeps, so you can.</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#aeb5c2" }}>
          <span>Replies, qualifies, and captures every lead, 24/7.</span>
          <span>by Lexnnovation Studios</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
