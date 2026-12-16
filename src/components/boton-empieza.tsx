"use client";

import { producto } from "@/content/producto";
import { contar } from "@/lib/metricas";

const { principal, secundario, oscuro } = producto.colores;

// El botón principal de Disco: "Empieza" (o "Comienza" si ya entró).
// Cada toque se cuenta en PostHog.
export function BotonEmpieza({
  href = "/sign-up",
  fondo = "amarillo",
  texto = producto.botonPrincipal,
}: {
  href?: string;
  fondo?: "amarillo" | "azul";
  texto?: string;
}) {
  const estilo =
    fondo === "amarillo"
      ? { background: principal, color: oscuro }
      : { background: secundario, color: "#fff" };
  return (
    <a
      href={href}
      onClick={() => contar("boton_empieza_tocado", { texto, lugar: fondo === "amarillo" ? "arriba" : "abajo" })}
      className="rounded-full px-9 py-4 text-lg font-extrabold shadow-xl transition hover:scale-[1.04]"
      style={estilo}
    >
      {texto} →
    </a>
  );
}
