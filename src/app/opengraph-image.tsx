import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { show } from "@/content/site";

// The picture shown when a link to the site is shared, e.g. on WhatsApp or Facebook.
// It takes the date and place from src/content/site.ts.
export const alt = `Didsbury Car Show, ${show.date}, ${show.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stripes = ["#1f6a70", "#ab2c1e", "#f0ad3c"];

export default async function OpengraphImage() {
  const [font, badge] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/Caprasimo-Regular.ttf")),
    readFile(join(process.cwd(), "public/badge.svg"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#d9592a",
          color: "#f7e8c8",
          fontFamily: "Caprasimo",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${badge}`}
          alt=""
          width={566}
          height={380}
          style={{ marginTop: 22 }}
        />
        <div style={{ fontSize: 62, lineHeight: 1, marginTop: 14 }}>
          {show.date}
        </div>
        <div style={{ fontSize: 34, lineHeight: 1, marginTop: 14 }}>
          {show.location}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            marginTop: "auto",
          }}
        >
          {stripes.map((color) => (
            <div key={color} style={{ height: 18, background: color }} />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Caprasimo", data: font }] },
  );
}
