import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fraunces = await readFile(join(process.cwd(), "src/app/og-assets/fraunces-og.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#101518",
          backgroundImage: "radial-gradient(circle at 1px 1px, #29343a 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 34,
            fontWeight: 600,
            color: "#3eb7c1",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 44,
              height: 44,
              border: "3px solid #3eb7c1",
              borderRadius: 12,
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            <svg width="32" height="22" viewBox="20 110 165 90">
              <path d="m 31.114161,124.06713 48.978946,-0.17368 -0.173683,-4.51579 1.736842,-0.86842 86.668414,0.34737 6.6,2.25789 -0.34737,10.76842 -12.85263,2.08421 -12.85263,5.73158 -8.33685,7.29474 -4.51578,7.81579 -0.52106,6.07895 10.07369,6.59999 7.98947,17.02106 -0.34737,5.90526 h -11.98421 l -9.9,-4.68947 -13.72105,-2.43158 -13.2,0.86842 -11.810519,5.38421 -13.894736,0.52105 v -5.38421 l 5.731579,-12.85263 6.599999,-7.29474 6.252633,-3.82105 -3.300002,-8.68421 -18.410526,-5.03684 -18.063157,-6.77368 -21.189473,-10.94211 z" fill="#3eb7c1" />
            </svg>
          </div>
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 44,
            fontSize: 60,
            lineHeight: 1.15,
            fontFamily: "Fraunces",
            fontWeight: 500,
            color: "#f3f5f2",
            maxWidth: 900,
          }}
        >
          {site.tagline}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, style: "normal", weight: 500 }] },
  );
}
