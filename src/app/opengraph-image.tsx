import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Awais Soomro — Official Founder Profile";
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
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: "#181716",
          padding: "56px 72px",
          fontFamily: "Georgia, serif",
          borderTop: "10px solid #181716",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #d8d8d8",
            paddingBottom: "20px",
          }}
        >
          <div
            style={{
              fontSize: "16px",
              letterSpacing: "0.18em",
              color: "#b81d24",
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            FOUNDER PROFILE · TECHNOLOGY, AI &amp; VENTURES
          </div>
          <div
            style={{
              fontSize: "15px",
              color: "#666666",
              fontFamily: "sans-serif",
            }}
          >
            PAKISTAN · GLOBAL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "84px",
              lineHeight: 1.0,
              fontWeight: 600,
              letterSpacing: "-0.025em",
            }}
          >
            Awais Soomro
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#181716",
              fontFamily: "sans-serif",
              fontWeight: 500,
            }}
          >
            AI Founder, Software Architect &amp; Venture Builder
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#525252",
              lineHeight: 1.5,
              maxWidth: "940px",
              fontFamily: "sans-serif",
            }}
          >
            Building safer autonomous AI software, digital payment tools, automated security
            systems, and modern consumer brands for a global audience.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #181716",
            paddingTop: "20px",
            fontSize: "16px",
            fontFamily: "sans-serif",
            color: "#333333",
          }}
        >
          <span>Nexus Protocol · LocalPDF · VeriMandate · Sovereign Memory · Paragon Falcon</span>
          <span style={{ fontWeight: 700 }}>30+ SHIPPED BUILDS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
