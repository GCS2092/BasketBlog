import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon512() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
          borderRadius: 96,
        }}
      >
        <span style={{ fontSize: 230, lineHeight: 1 }}>🏀</span>
      </div>
    ),
    { ...size }
  );
}
