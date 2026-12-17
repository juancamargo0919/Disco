import { ImageResponse } from "next/og";

// Ícono de Disco cuando alguien guarda la página en la pantalla de inicio del celular.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFC93C",
          color: "#0B1F4D",
          fontSize: 120,
          fontWeight: 800,
        }}
      >
        D
      </div>
    ),
    size,
  );
}
