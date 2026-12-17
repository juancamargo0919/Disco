"use client";

import { useEffect, useRef } from "react";
import { dibujosIconos } from "@/components/logo";
import type { ConfigLogo } from "@/content/logos";
import type { ConfigWeb } from "@/content/web";

// Pone el logo del emprendimiento como ícono de la pestaña del navegador (y su nombre como título).
export function IconoPestana({ web, logo }: { web: ConfigWeb; logo: ConfigLogo | null }) {
  const ref = useRef<SVGSVGElement>(null);
  const fondo = logo?.color1 ?? web.color1;
  const tinta = logo?.color2 ?? web.color2;
  const Icono = dibujosIconos[logo?.icono ?? web.icono] ?? dibujosIconos.estrella;

  useEffect(() => {
    document.title = web.nombre;
    if (!ref.current) return;
    const url = `data:image/svg+xml,${encodeURIComponent(ref.current.outerHTML)}`;
    const enlaces = document.querySelectorAll<HTMLLinkElement>("link[rel~='icon'], link[rel='apple-touch-icon']");
    if (enlaces.length === 0) {
      const nuevo = document.createElement("link");
      nuevo.rel = "icon";
      document.head.appendChild(nuevo);
      nuevo.href = url;
    }
    enlaces.forEach((l) => {
      l.href = url;
      l.type = "image/svg+xml";
    });
  }, [web.nombre, fondo, tinta, Icono]);

  return (
    <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" className="hidden" aria-hidden>
      <circle cx="32" cy="32" r="32" fill={fondo} />
      {Icono && <Icono x={14} y={14} width={36} height={36} color={tinta} strokeWidth={2.4} />}
    </svg>
  );
}
