/* eslint-disable @next/next/no-img-element -- Satori draws this, not a browser. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/locales";
import { ridges } from "@/lib/landscape";

export const ogSize = { width: 1200, height: 630 };

// Satori can't read CSS variables, so the night colors are repeated here.
const colors = ["#3b6a70", "#27525a", "#1b4048", "#122f37", "#0b2027"];

const landscape = (x: number, y: number, width: number, height: number) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2b3b"/><stop offset=".42" stop-color="#1f5b6b"/><stop offset=".7" stop-color="#e08a4a"/></linearGradient></defs><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#s)"/>${ridges.map((d, i) => `<path d="${d}" fill="${colors[i]}"/>`).join("")}</svg>`,
  ).toString("base64")}`;

/** The picture shown when a link to the site is shared. */
export async function ogImage(locale: Locale) {
  const { mobileApps, person } = getContent(locale);
  const font = Buffer.from(await readFont(), "base64");

  const icons = await Promise.all(
    // The phone is cut off at the bottom, so there is room for six.
    mobileApps.slice(0, 6).map(async ({ id, icon }) =>
      "src" in icon
        ? { id, src: await readIcon(id), letters: "", background: "#fff" }
        : { id, src: "", ...icon },
    ),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#0f2329",
        color: "#e9f2f1",
        fontFamily: "Mona Sans",
      }}
    >
      <div
        style={{
          width: 740,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 0 0 72px",
        }}
      >
        <div style={{ fontSize: 69, lineHeight: 1, letterSpacing: -2.5 }}>{person.headline}</div>
        <div style={{ marginTop: 34, fontSize: 32, color: "#ffb547" }}>{person.role}</div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 70,
          top: 64,
          width: 330,
          height: 720,
          display: "flex",
          borderRadius: 60,
          padding: 10,
          background: "#050809",
          border: "4px solid #8b8a86",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: "100%",
            height: "100%",
            borderRadius: 46,
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={landscape(150, 90, 400, 800)} width={302} height={692} />
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 101,
              width: 100,
              height: 28,
              borderRadius: 14,
              background: "#000",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 84,
              left: 24,
              width: 254,
              display: "flex",
              flexWrap: "wrap",
              gap: 30,
            }}
          >
            {icons.map(({ id, src, letters, background }) => (
              <div
                key={id}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 27,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  fontSize: 44,
                  color: "#fff",
                  background,
                }}
              >
                {src ? (
                  // eslint-disable-next-line jsx-a11y/alt-text
                  <img src={src} width={112} height={112} />
                ) : (
                  letters
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: [{ name: "Mona Sans", data: font, weight: 700 }] },
  );
}

// Cached, so the pictures are drawn during the build. The paths are spelled out
// as far as possible, because the build packs every file they could match.
async function readFont() {
  "use cache";
  cacheLife("max");
  const file = await readFile(join(process.cwd(), "src/assets/mona-sans-bold.ttf"));
  return file.toString("base64");
}

/** The icon in the folder named like the app. */
async function readIcon(id: string) {
  "use cache";
  cacheLife("max");
  const file = await readFile(join(process.cwd(), "public/projects", id, "icon.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}
