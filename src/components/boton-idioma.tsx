"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { producto } from "@/content/producto";
import type { Idioma } from "@/content/idiomas";
import { guardarIdioma } from "@/app/idioma";
import { contar } from "@/lib/metricas";

const { principal } = producto.colores;
const OSCURO = producto.colores.oscuro;

// El botón ES / EN de la landing. Guarda el idioma y vuelve a pintar la página.
export function BotonIdioma({ idioma, etiqueta }: { idioma: Idioma; etiqueta: string }) {
  const router = useRouter();
  const [cargando, iniciar] = useTransition();

  // Le dice al navegador (y a Google) en qué idioma está la landing.
  useEffect(() => {
    document.documentElement.lang = idioma;
    return () => {
      document.documentElement.lang = "es";
    };
  }, [idioma]);

  function cambiar(nuevo: Idioma) {
    if (nuevo === idioma) return;
    contar("idioma_cambiado", { idioma: nuevo });
    iniciar(async () => {
      await guardarIdioma(nuevo);
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={etiqueta}
      className={`flex shrink-0 rounded-full border border-white/40 bg-[#0B1F4D]/50 p-0.5 text-xs font-extrabold backdrop-blur transition ${cargando ? "opacity-60" : ""}`}
    >
      {(["es", "en"] as const).map((id) => {
        const activo = id === idioma;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={activo}
            onClick={() => cambiar(id)}
            className="rounded-full px-2.5 py-1.5 transition"
            style={activo ? { background: principal, color: OSCURO } : { color: "#FFFFFF" }}
          >
            {id.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
