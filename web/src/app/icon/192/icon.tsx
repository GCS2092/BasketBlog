import { ImageResponse } from "next/og";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon192() {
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
          borderRadius: 36,
        }}
      >
        <span style={{ fontSize: 86, lineHeight: 1 }}>🏀</span>
      </div>
    ),
    { ...size }
  );
}
