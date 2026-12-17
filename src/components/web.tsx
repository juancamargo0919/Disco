"use client";

import type { CSSProperties } from "react";
import type { ConfigLogo } from "@/content/logos";
import { linkWhatsapp, type ConfigWeb } from "@/content/web";
import { LogoSvg, dibujosIconos, estilos, luz } from "@/components/logo";

// La página web de un emprendimiento. Se usa en la vista previa y en el link público (/t/...).
// Usa "@container" para verse igual de bien en la vista previa pequeña y en el celular.
export function PaginaWeb({
  config,
  logo,
  vistaPrevia = false,
}: {
  config: ConfigWeb;
  logo?: ConfigLogo | null;
  vistaPrevia?: boolean;
}) {
  const e = estilos[config.estilo];
  const Icono = dibujosIconos[config.icono];
  const { color1, color2 } = config;
  const oscuro = luz(color1) < luz(color2) ? color1 : color2;
  const claro = oscuro === color1 ? color2 : color1;
  const titulo: CSSProperties = {
    fontFamily: e.letra,
    fontWeight: Math.max(e.grosor, 600),
    fontStyle: e.cursiva ? "italic" : "normal",
    letterSpacing: e.espacio / 4,
    textTransform: e.mayusculas ? "uppercase" : undefined,
  };
  const redondez = `${Math.round(e.redondez * 48)}px`;
  const wa = config.whatsapp;
  const pedir = (texto: string) => (wa ? linkWhatsapp(wa, texto) : undefined);
  const enlace = vistaPrevia ? { tabIndex: -1, onClick: (ev: { preventDefault: () => void }) => ev.preventDefault() } : { target: "_blank", rel: "noopener noreferrer" };
  const productos = config.productos.length
    ? config.productos
    : [{ nombre: "Tu primer producto", precio: "$0", descripcion: "Agrega tus productos y aparecen aquí." }];

  const Marca = ({ tam }: { tam: number }) =>
    logo ? (
      <LogoSvg config={{ ...logo, plantilla: "sello" }} className="shrink-0" />
    ) : (
      <span
        className="flex shrink-0 items-center justify-center"
        style={{ width: tam, height: tam, borderRadius: redondez === "0px" ? 0 : "9999px", background: color1 }}
      >
        <Icono size={tam * 0.55} color={color2} strokeWidth={e.trazo} />
      </span>
    );

  const BotonPedir = ({ texto, fondo, tinta, grande }: { texto: string; fondo: string; tinta: string; grande?: boolean }) =>
    wa ? (
      <a
        href={pedir(texto)}
        {...enlace}
        className={`inline-flex items-center justify-center gap-2 font-extrabold transition hover:scale-[1.03] ${grande ? "px-8 py-4 text-lg" : "px-5 py-2 text-sm"}`}
        style={{ background: fondo, color: tinta, borderRadius: redondez === "0px" ? 4 : 9999 }}
      >
        💬 {grande ? "Pedir por WhatsApp" : "Pedir"}
      </a>
    ) : null;

  const Pie = ({ color }: { color: string }) => (
    <footer className="flex flex-col items-center gap-2 px-6 py-10 text-center text-sm" style={{ color }}>
      {config.instagram && (
        <a href={`https://instagram.com/${config.instagram}`} {...enlace} className="font-bold underline">
          📸 @{config.instagram}
        </a>
      )}
      <span className="opacity-70">Página creada gratis con Disco 💿</span>
    </footer>
  );

  // Plantilla "Clásica": portada de color y productos en lista.
  if (config.plantilla === "clasica") {
    return (
      <div className="@container min-h-full bg-white" style={{ color: oscuro }}>
        <header className="px-6 py-14 text-center @3xl:py-24" style={{ background: color1, color: color2 }}>
          <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center [&>svg]:h-28 [&>svg]:w-28">
            <Marca tam={112} />
          </div>
          <h1 className="text-4xl @3xl:text-6xl" style={titulo}>{config.nombre}</h1>
          {config.frase && <p className="mx-auto mt-4 max-w-xl text-lg opacity-90 @3xl:text-xl">{config.frase}</p>}
          <div className="mt-8">
            <BotonPedir texto={`¡Hola, ${config.nombre}! Quiero hacer un pedido.`} fondo={color2} tinta={color1} grande />
          </div>
        </header>
        {config.sobre && (
          <section className="mx-auto max-w-3xl px-6 py-12 text-center">
            <h2 className="mb-3 text-2xl" style={titulo}>Sobre nosotros</h2>
            <p className="text-lg opacity-80">{config.sobre}</p>
          </section>
        )}
        <section className="mx-auto max-w-3xl px-6 pb-6">
          <h2 className="mb-6 text-center text-3xl" style={titulo}>Nuestros productos</h2>
          <ul className="flex flex-col divide-y" style={{ borderColor: `${oscuro}22` }}>
            {productos.map((p, i) => (
              <li key={i} className="flex flex-col gap-3 py-5 @md:flex-row @md:items-center @md:justify-between">
                <div>
                  <p className="text-xl font-bold">{p.nombre}</p>
                  {p.descripcion && <p className="opacity-70">{p.descripcion}</p>}
                </div>
                <div className="flex items-center gap-4">
                  {p.precio && <span className="text-xl font-extrabold">{p.precio}</span>}
                  <BotonPedir texto={`¡Hola! Quiero pedir: ${p.nombre}`} fondo={color1} tinta={color2} />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <Pie color={oscuro} />
      </div>
    );
  }

  // Plantilla "Tarjetas": fondo claro y productos en tarjetas.
  if (config.plantilla === "tarjetas") {
    return (
      <div className="@container min-h-full" style={{ background: `${color1}1f`, color: oscuro }}>
        <nav className="flex items-center justify-between gap-3 bg-white px-6 py-4 shadow-sm">
          <span className="flex items-center gap-3 text-xl [&>svg]:h-10 [&>svg]:w-10" style={titulo}>
            <Marca tam={40} />
            {config.nombre}
          </span>
          <BotonPedir texto={`¡Hola, ${config.nombre}! Quiero hacer un pedido.`} fondo={oscuro} tinta="#FFFFFF" />
        </nav>
        <header className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-14 text-center @3xl:flex-row @3xl:text-left">
          <div className="flex-1">
            <h1 className="text-4xl @3xl:text-6xl" style={titulo}>{config.frase || config.nombre}</h1>
            {config.sobre && <p className="mt-4 text-lg opacity-80">{config.sobre}</p>}
            <div className="mt-8">
              <BotonPedir texto={`¡Hola, ${config.nombre}! Quiero hacer un pedido.`} fondo={color1} tinta={color2} grande />
            </div>
          </div>
          <span className="flex h-56 w-56 shrink-0 items-center justify-center" style={{ background: color1, borderRadius: redondez === "0px" ? 0 : "9999px" }}>
            <Icono size={120} color={color2} strokeWidth={e.trazo} />
          </span>
        </header>
        <section className="mx-auto max-w-5xl px-6 pb-8">
          <h2 className="mb-6 text-3xl" style={titulo}>Lo que vendemos</h2>
          <div className="grid gap-5 @md:grid-cols-2 @3xl:grid-cols-3">
            {productos.map((p, i) => (
              <div key={i} className="flex flex-col overflow-hidden bg-white shadow-md" style={{ borderRadius: redondez }}>
                <div className="flex h-28 items-center justify-center" style={{ background: i % 2 ? color2 : color1 }}>
                  <Icono size={56} color={i % 2 ? color1 : color2} strokeWidth={e.trazo} />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="text-lg font-bold">{p.nombre}</p>
                  {p.descripcion && <p className="flex-1 text-sm opacity-70">{p.descripcion}</p>}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xl font-extrabold">{p.precio}</span>
                    <BotonPedir texto={`¡Hola! Quiero pedir: ${p.nombre}`} fondo={oscuro} tinta="#FFFFFF" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <Pie color={oscuro} />
      </div>
    );
  }

  // Plantilla "Vitrina": fondo oscuro, moderna.
  return (
    <div className="@container min-h-full" style={{ background: "#111111", color: "#FFFFFF" }}>
      <header className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 @3xl:grid-cols-2 @3xl:py-24">
        <div>
          <span className="mb-5 inline-block px-4 py-1 text-sm font-bold" style={{ background: claro, color: "#111111", borderRadius: 9999 }}>
            {config.nombre}
          </span>
          <h1 className="text-4xl leading-tight @3xl:text-6xl" style={{ ...titulo, color: claro }}>
            {config.frase || config.nombre}
          </h1>
          {config.sobre && <p className="mt-5 text-lg text-white/75">{config.sobre}</p>}
          <div className="mt-8">
            <BotonPedir texto={`¡Hola, ${config.nombre}! Quiero hacer un pedido.`} fondo={claro} tinta="#111111" grande />
          </div>
        </div>
        <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
          <span className="absolute inset-0 rotate-6" style={{ background: color1, borderRadius: redondez }} />
          <span className="absolute inset-4 -rotate-3" style={{ background: color2, borderRadius: redondez }} />
          <Icono size={120} color={color1} strokeWidth={e.trazo} className="relative" />
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-6 pb-8">
        <h2 className="mb-6 text-3xl" style={{ ...titulo, color: claro }}>Productos</h2>
        <div className="grid gap-4 @md:grid-cols-2">
          {productos.map((p, i) => (
            <div key={i} className="flex items-center justify-between gap-4 border p-5" style={{ borderColor: `${claro}55`, borderRadius: redondez }}>
              <div>
                <p className="text-lg font-bold">{p.nombre}</p>
                {p.descripcion && <p className="text-sm text-white/65">{p.descripcion}</p>}
                {p.precio && <p className="mt-1 text-xl font-extrabold" style={{ color: claro }}>{p.precio}</p>}
              </div>
              <BotonPedir texto={`¡Hola! Quiero pedir: ${p.nombre}`} fondo={claro} tinta="#111111" />
            </div>
          ))}
        </div>
      </section>
      <Pie color="#FFFFFF" />
    </div>
  );
}
