import { ImageResponse } from "next/og";
import { producto } from "@/content/producto";

// Dibuja el ícono de la app de Disco (la "D" amarilla) del tamaño que pida el celular.
export function iconoApp(tam: number) {
  const { principal, oscuro } = producto.colores;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: principal,
          color: oscuro,
          fontSize: Math.round(tam * 0.62),
          fontWeight: 800,
        }}
      >
        D
      </div>
    ),
    { width: tam, height: tam },
  );
}
