
import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Rajender Rajan - Drupal Technical Lead and Solution Architect";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          padding: "75px",
          background: "#080d18",
          color: "#f1f5f9",
          fontFamily: "Arial",
          border: "2px solid #273449",
        }}
      >
        <div
          style={{
            color: "#a5b4fc",
            fontSize: 25,
            fontWeight: 700,
            marginBottom: 35,
          }}
        >
          PORTFOLIO / SOLUTION ARCHITECTURE
        </div>

        <div
          style={{
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1.2,
          }}
        >
          Rajender Rajan
        </div>

        <div
          style={{
            color: "#818cf8",
            fontSize: 34,
            fontWeight: 700,
            marginTop: 20,
          }}
        >
          Drupal Technical Lead | Solution Architect
        </div>

        <div
          style={{
            color: "#94a3b8",
            fontSize: 25,
            marginTop: 25,
          }}
        >
          Headless Development | Cloud Solutions | Technical Leadership
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 55,
            fontSize: 21,
            color: "#cbd5e1",
          }}
        >
          Drupal 11 · React · Next.js · AWS
        </div>
      </div>
    ),
    size
  );
}
