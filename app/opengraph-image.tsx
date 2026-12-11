import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "HyperDrive — Google Drive and Dropbox on one H:\\ drive on Windows";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const mark = readFileSync(join(process.cwd(), "public/logo-mark.png"), "base64");
  const logo = `data:image/png;base64,${mark}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#07090E",
          color: "#EDEDF0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not a browser */}
          <img src={logo} width={82} height={40} alt="" />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 500 }}>HyperDrive</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 500, lineHeight: 1.08, letterSpacing: -2.5, maxWidth: 960 }}>
            Open your cloud storage like a local drive.
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#969BA6" }}>
            Google Drive and Dropbox on one read-only H:\ drive on Windows.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#5F6571" }}>In beta · Join the waitlist</div>
      </div>
    ),
    size,
  );
}
