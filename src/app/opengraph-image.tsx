import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sell Crafto — We grow Amazon brands";
export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          background: "#0B0B14",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-80px",
            top: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(59,15,145,0.15) 45%, transparent 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #3B0F91, #7C3AED)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "12px solid transparent",
                borderRight: "12px solid transparent",
                borderBottom: "20px solid #F97316",
                transform: "translateY(-2px)",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              color: "#F6F4FF",
            }}
          >
            Sell Crafto
          </div>
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "#F6F4FF",
            maxWidth: "900px",
          }}
        >
          We grow Amazon brands
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: 28,
            color: "#9D5CFF",
            letterSpacing: "-0.02em",
          }}
        >
          Listings · Reviews · Ads · Creative
        </div>
      </div>
    ),
    { ...size },
  );
}
