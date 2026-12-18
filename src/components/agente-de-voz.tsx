"use client";

import { createElement, useEffect } from "react";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";
import { sugerirLogo, estilosLogo, plantillasLogo, eventoArmarLogo, guardadoArmarLogo, ideaALogo, type PedidoLogo } from "@/content/logos";
import { eventoArmarWeb, guardadoArmarWeb, plantillasWeb, type PedidoWeb, type ProductoWeb } from "@/content/web";

// El socio de marketing de Disco (agente de voz de ElevenLabs).
// Aparece como un botón flotante abajo a la derecha.
const agenteId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
const rutaWeb = "/mi-espacio/web";
const rutaLogo = "/mi-espacio/logo";

type Datos = Record<string, unknown>;
const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const colorValido = (v: unknown) => (typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v.trim()) ? v.trim() : "");

// "Torta de chocolate - $30.000 - Para 10 personas; Brownie - $5.000" → lista de productos.
function leerProductos(v: unknown): ProductoWeb[] {
  return texto(v, 1200)
    .split(/[;\n]+/)
    .map((linea) => linea.split(/\s+[-–|]\s+/).map((x) => x.trim()))
    .filter(([nombre]) => nombre)
    .slice(0, 8)
    .map(([nombre, precio = "", ...desc]) => ({ nombre: nombre.slice(0, 40), precio: precio.slice(0, 14), descripcion: desc.join(" - ").slice(0, 90) }));
}

// Convierte lo que dijo el agente en datos para el creador de páginas web.
function armarPedido(d: Datos): PedidoWeb {
  const nombre = texto(d.nombre, 40);
  const tipo = texto(d.tipo_negocio, 80);
  const idea = sugerirLogo(nombre || "Mi negocio", tipo || nombre);
  const fondo = colorValido(d.color_fondo);
  const letras = colorValido(d.color_letras);
  const estilo = estilosLogo.find((e) => e.id === texto(d.estilo, 20))?.id;
  const plantilla = plantillasWeb.find((p) => p.id === texto(d.diseno, 20))?.id;
  const beneficios = texto(d.beneficios, 200).split(/[;\n]+/).map((b) => b.trim().slice(0, 50)).filter(Boolean).slice(0, 3);
  const pedido: PedidoWeb = {
    nombre: nombre || undefined,
    frase: texto(d.frase, 80) || undefined,
    sobre: texto(d.sobre_nosotros, 300) || undefined,
    whatsapp: texto(d.whatsapp, 20) || undefined,
    instagram: texto(d.instagram, 31) || undefined,
    horario: texto(d.horario, 60) || undefined,
    zona: texto(d.zona, 60) || undefined,
    beneficios: beneficios.length ? beneficios : undefined,
    productos: leerProductos(d.productos),
    icono: tipo || nombre ? idea.icono : undefined,
    estilo: estilo ?? (tipo ? idea.estilo : undefined),
    color1: fondo || (letras ? undefined : idea.color1),
    color2: letras || (fondo ? undefined : idea.color2),
    plantilla,
  };
  if (!pedido.productos?.length) delete pedido.productos;
  return pedido;
}

// Convierte lo que dijo el agente en un pedido para el creador de logos.
function armarLogo(d: Datos): PedidoLogo {
  const dibujo = texto(d.dibujo, 80);
  const fondo = colorValido(d.color_fondo);
  const letras = colorValido(d.color_letras);
  const pedido: PedidoLogo = {
    estilo: estilosLogo.find((e) => e.id === texto(d.estilo, 20))?.id,
    plantilla: plantillasLogo.find((p) => p.id === texto(d.forma, 20))?.id,
    icono: dibujo ? sugerirLogo("", dibujo).icono : undefined,
    color1: fondo || undefined,
    color2: letras || undefined,
  };
  return pedido;
}

// Las 3 ideas del cliente → 3 logos distintos (uno en sello, otro horizontal y otro con la inicial).
function armarTresLogos(d: Datos): PedidoLogo {
  const tipo = texto(d.tipo_negocio, 80);
  const ideas = [d.idea_1, d.idea_2, d.idea_3]
    .map((v) => texto(v, 80))
    .filter(Boolean)
    .map((idea, i) => ideaALogo(idea, tipo, plantillasLogo[i % plantillasLogo.length].id));
  return { ideas };
}

// Lleva un pedido a su pantalla: si ya está ahí, lo aplica; si no, lo guarda y navega.
function enviarA(ruta: string, evento: string, guardado: string, pedido: unknown, ir: (r: string) => void) {
  if (window.location.pathname === ruta) {
    window.dispatchEvent(new CustomEvent(evento, { detail: pedido }));
  } else {
    sessionStorage.setItem(guardado, JSON.stringify(pedido));
    ir(ruta);
  }
}

export function AgenteDeVoz() {
  const ruta = usePathname();
  const router = useRouter();

  // Le damos al agente una "herramienta": armar la página web en la pantalla Mi web.
  useEffect(() => {
    const widget = document.querySelector("elevenlabs-convai");
    if (!widget) return;
    const alLlamar = (evento: Event) => {
      const detalle = (evento as CustomEvent<{ config: { clientTools?: Record<string, (p: Datos) => string> } }>).detail;
      detalle.config.clientTools = {
        armar_pagina_web: (parametros: Datos) => {
          enviarA(rutaWeb, eventoArmarWeb, guardadoArmarWeb, armarPedido(parametros ?? {}), router.push);
          return "Listo: la página ya quedó armada en la pantalla Mi web. Dile a la persona que baje hasta 'Tus 5 diseños', toque su favorito y luego el botón 'Publicar mi web'. Si quiere cambiar algo, pregúntale qué y vuelve a usar la herramienta.";
        },
        crear_3_logos: (parametros: Datos) => {
          const pedido = armarTresLogos(parametros ?? {});
          if (!pedido.ideas?.length) return "No entendí las ideas. Pídele a la persona 3 ideas cortas para su logo y vuelve a intentarlo.";
          enviarA(rutaLogo, eventoArmarLogo, guardadoArmarLogo, pedido, router.push);
          return `Listo: ya se ven ${pedido.ideas.length} logos en la pantalla Mi logo, uno por cada idea. Dile a la persona que toque el que más le guste y luego 'Elegir este logo'. Si quiere ajustar uno (color, estilo o dibujo), usa la herramienta cambiar_logo.`;
        },
        cambiar_logo: (parametros: Datos) => {
          enviarA(rutaLogo, eventoArmarLogo, guardadoArmarLogo, armarLogo(parametros ?? {}), router.push);
          return "Listo: el logo nuevo ya se ve en la pantalla Mi logo. Dile a la persona que lo mire y, si le gusta, toque 'Elegir este logo' para guardarlo. Así también se actualiza en su página web. Si quiere otro cambio, vuelve a usar la herramienta.";
        },
      };
    };
    widget.addEventListener("elevenlabs-convai:call", alLlamar);
    return () => widget.removeEventListener("elevenlabs-convai:call", alLlamar);
  }, [router, ruta]);

  if (!agenteId) return null;
  return (
    <>
      {createElement("elevenlabs-convai", { "agent-id": agenteId })}
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="afterInteractive" />
    </>
  );
}
