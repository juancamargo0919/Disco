"use client";

import { useEffect } from "react";
import { contar } from "@/lib/metricas";

// Si alguien llega a la landing tocando el sello "Hecho con Disco" de una web, lo cuenta en PostHog.
// No manda de qué web vino ni datos de la persona.
export function ContarLlegada() {
  useEffect(() => {
    const desde = new URLSearchParams(window.location.search).get("desde");
    if (desde === "web-cliente") contar("llego_desde_web_cliente");
  }, []);
  return null;
}
