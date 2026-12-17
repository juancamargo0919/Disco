"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import type { ConfigLogo } from "@/content/logos";
import { beneficiosPorDefecto, linkWhatsapp, type ConfigWeb } from "@/content/web";
import { LogoSvg, dibujosIconos, estilos, luz } from "@/components/logo";

// La página web de un emprendimiento. Se usa en la vista previa y en el link público (/t/...).
// Usa "@container" para verse bien tanto en la vista previa pequeña como en el celular.
// Tiene barra de menú, portada, franja animada, producto estrella, productos, beneficios,
// cómo pedir, nosotros, contacto, pie de página y botón flotante de WhatsApp.
export function PaginaWeb({
  config,
  logo,
  vistaPrevia = false,
}: {
  config: ConfigWeb;
  logo?: ConfigLogo | null;
  vistaPrevia?: boolean;
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const e = estilos[config.estilo];
  const Icono = dibujosIconos[config.icono];
  const Corazon = dibujosIconos.corazon;
  const Envios = dibujosIconos.envios;
  const Estrella = dibujosIconos.estrella;
  const { color1, color2 } = config;
  const oscuro = luz(color1) < luz(color2) ? color1 : color2;
  const claro = oscuro === color1 ? color2 : color1;

  // Cada plantilla cambia los colores y las formas; las secciones son las mismas.
  const temas = {
    clasica: {
      fondo: "#FFFFFF",
      texto: oscuro,
      suave: `${color1}1f`,
      heroFondo: color1,
      heroTexto: color2,
      acento: color1,
      acentoTexto: color2,
      contraste: oscuro,
      contrasteTexto: "#FFFFFF",
      tarjeta: "#FFFFFF",
      borde: `${oscuro}1a`,
      nav: "#FFFFFF",
      navTexto: oscuro,
    },
    tarjetas: {
      fondo: `linear-gradient(${color1}1a, ${color1}1a), #FFFFFF`,
      texto: oscuro,
      suave: "#FFFFFF",
      heroFondo: "transparent",
      heroTexto: oscuro,
      acento: color1,
      acentoTexto: color2,
      contraste: oscuro,
      contrasteTexto: "#FFFFFF",
      tarjeta: "#FFFFFF",
      borde: "transparent",
      nav: "#FFFFFFee",
      navTexto: oscuro,
    },
    vitrina: {
      fondo: "#111111",
      texto: "#FFFFFF",
      suave: "#1B1B1B",
      heroFondo: "#111111",
      heroTexto: "#FFFFFF",
      acento: claro,
      acentoTexto: "#111111",
      contraste: claro,
      contrasteTexto: "#111111",
      tarjeta: "#1B1B1B",
      borde: `${claro}40`,
      nav: "#111111ee",
      navTexto: "#FFFFFF",
    },
  } as const;
  const t = temas[config.plantilla];

  const titulo: CSSProperties = {
    fontFamily: e.letra,
    fontWeight: Math.max(e.grosor, 700),
    fontStyle: e.cursiva ? "italic" : "normal",
    letterSpacing: e.espacio / 4,
    textTransform: e.mayusculas ? "uppercase" : undefined,
    lineHeight: 1.05,
  };
  const r = Math.round(e.redondez * 64);
  const redondo = config.plantilla === "tarjetas" ? Math.max(r, 28) : r;
  const pildora = redondo === 0 ? 4 : 9999;
  const wa = config.whatsapp;
  const productos = config.productos.length
    ? config.productos
    : [{ nombre: "Tu producto estrella", precio: "$0", descripcion: "Agrega tus productos y aparecen aquí." }];
  const [estrella, ...resto] = productos;
  const beneficios = config.beneficios?.length ? config.beneficios : beneficiosPorDefecto;
  const iconosBeneficios = [Corazon, Envios, Estrella];
  const frase = config.frase || `Bienvenido a ${config.nombre}`;
  const sobre =
    config.sobre ||
    `Somos ${config.nombre}, un emprendimiento joven con muchas ganas de consentirte. Escríbenos y te atendemos rápido.`;

  // En la vista previa los links no hacen nada.
  const bloquear = (ev: MouseEvent) => ev.preventDefault();
  const externo = vistaPrevia
    ? { tabIndex: -1, onClick: bloquear }
    : { target: "_blank", rel: "noopener noreferrer" };
  const interno = (id: string) => ({
    href: `#${id}`,
    onClick: (ev: MouseEvent) => {
      setMenuAbierto(false);
      if (vistaPrevia) ev.preventDefault();
    },
    ...(vistaPrevia ? { tabIndex: -1 } : {}),
  });
  const pedir = (texto: string) => (wa ? linkWhatsapp(wa, texto) : undefined);
  const pedidoGeneral = `¡Hola, ${config.nombre}! Quiero hacer un pedido.`;

  const secciones = [
    { id: "productos", nombre: "Productos" },
    { id: "nosotros", nombre: "Nosotros" },
    { id: "como-pedir", nombre: "Cómo pedir" },
    { id: "contacto", nombre: "Contacto" },
  ];

  const marca = ({ tam }: { tam: number }) =>
    logo ? (
      <span className="shrink-0" style={{ width: tam, height: tam }}>
        <LogoSvg config={{ ...logo, plantilla: "sello" }} className="h-full w-full" />
      </span>
    ) : (
      <span
        className="flex shrink-0 items-center justify-center"
        style={{ width: tam, height: tam, borderRadius: redondo === 0 ? 4 : 9999, background: t.acento }}
      >
        <Icono size={tam * 0.55} color={t.acentoTexto} strokeWidth={e.trazo} />
      </span>
    );

  const botonPedir = ({
    texto,
    grande,
    fondo = t.contraste,
    tinta = t.contrasteTexto,
    etiqueta,
  }: {
    texto: string;
    grande?: boolean;
    fondo?: string;
    tinta?: string;
    etiqueta?: string;
  }) =>
    wa ? (
      <a
        href={pedir(texto)}
        {...externo}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap font-extrabold shadow-md transition hover:scale-[1.04] ${grande ? "px-8 py-4 text-lg" : "px-5 py-2 text-sm"}`}
        style={{ background: fondo, color: tinta, borderRadius: pildora }}
      >
        💬 {etiqueta ?? (grande ? "Pedir por WhatsApp" : "Pedir")}
      </a>
    ) : null;

  const encabezado = ({ antetitulo, texto, centrado }: { antetitulo: string; texto: string; centrado?: boolean }) => (
    <div className={`mb-10 ${centrado ? "text-center" : ""}`}>
      <span
        className="mb-3 inline-block px-4 py-1 text-xs font-extrabold uppercase tracking-widest"
        style={{ background: t.acento, color: t.acentoTexto, borderRadius: pildora }}
      >
        {antetitulo}
      </span>
      <h2 className="text-4xl @3xl:text-5xl" style={titulo}>
        {texto}
      </h2>
    </div>
  );

  // Dibujo de la portada: un círculo grande con el ícono, burbujas y el precio del favorito.
  const composicion = () => (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <span
        className="absolute inset-[8%]"
        style={{ background: config.plantilla === "vitrina" ? color1 : t.contraste, borderRadius: redondo === 0 ? 0 : "50%", transform: "rotate(-6deg)" }}
      />
      <span
        className="absolute inset-[14%] flex items-center justify-center"
        style={{ background: config.plantilla === "clasica" ? "#FFFFFF" : color1, borderRadius: redondo === 0 ? 0 : "50%" }}
      >
        <Icono size={170} color={config.plantilla === "clasica" ? oscuro : color2} strokeWidth={e.trazo} />
      </span>
      <span
        className="absolute left-0 top-[6%] flex h-20 w-20 items-center justify-center shadow-lg"
        style={{ background: "#FFFFFF", borderRadius: redondo === 0 ? 4 : 9999 }}
      >
        <Corazon size={38} color={oscuro} strokeWidth={e.trazo} />
      </span>
      <span
        className="absolute bottom-[10%] left-[2%] flex h-16 w-16 items-center justify-center shadow-lg"
        style={{ background: t.contraste, borderRadius: redondo === 0 ? 4 : 9999 }}
      >
        <Estrella size={30} color={t.contrasteTexto} strokeWidth={e.trazo} />
      </span>
      {estrella.precio && (
        <span
          className="absolute right-0 top-[58%] flex flex-col items-center px-5 py-3 shadow-xl"
          style={{ background: "#FFFFFF", color: oscuro, borderRadius: redondo === 0 ? 4 : 24, transform: "rotate(8deg)" }}
        >
          <span className="text-xs font-bold uppercase opacity-70">Desde</span>
          <span className="text-2xl font-extrabold">{estrella.precio}</span>
        </span>
      )}
    </div>
  );

  return (
    <div className="@container relative min-h-full" style={{ background: t.fondo, color: t.texto }}>
      {/* Barra de menú */}
      <nav
        className={`${vistaPrevia ? "relative" : "sticky"} top-0 z-30 backdrop-blur`}
        style={{ background: t.nav, color: t.navTexto, borderBottom: `1px solid ${config.plantilla === "vitrina" ? "#ffffff1a" : `${oscuro}14`}` }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a {...interno("inicio")} className="flex min-w-0 items-center gap-3">
            {marca({ tam: 44 })}
            <span className="truncate text-xl" style={titulo}>
              {config.nombre}
            </span>
          </a>
          <div className="hidden items-center gap-7 font-bold @3xl:flex">
            {secciones.map((s) => (
              <a key={s.id} {...interno(s.id)} className="transition hover:opacity-60">
                {s.nombre}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden @md:inline-flex">
              {botonPedir({ texto: pedidoGeneral })}
            </span>
            <button
              type="button"
              onClick={() => setMenuAbierto((a) => !a)}
              tabIndex={vistaPrevia ? -1 : undefined}
              aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuAbierto}
              className="flex h-11 w-11 items-center justify-center text-xl font-bold @3xl:hidden"
              style={{ background: t.acento, color: t.acentoTexto, borderRadius: pildora }}
            >
              {menuAbierto ? "✕" : "☰"}
            </button>
          </div>
        </div>
        {menuAbierto && (
          <div className="flex flex-col gap-1 px-5 pb-5 @3xl:hidden">
            {secciones.map((s) => (
              <a key={s.id} {...interno(s.id)} className="py-2 text-3xl" style={titulo}>
                {s.nombre}
              </a>
            ))}
            <div className="mt-3">
              {botonPedir({ texto: pedidoGeneral, grande: true })}
            </div>
          </div>
        )}
      </nav>

      {/* Portada */}
      <header id="inicio" className="relative overflow-hidden" style={{ background: t.heroFondo, color: t.heroTexto }}>
        {config.plantilla === "tarjetas" && (
          <>
            <span className="absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-60" style={{ background: color1 }} />
            <span className="absolute -bottom-20 right-10 h-56 w-56 rounded-full opacity-30" style={{ background: color2 }} />
          </>
        )}
        {config.plantilla === "vitrina" && (
          <span className="absolute -right-32 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: color1 }} />
        )}
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 @3xl:grid-cols-2 @3xl:py-24">
          <div className="text-center @3xl:text-left">
            <span
              className="mb-5 inline-block px-4 py-1 text-sm font-extrabold"
              style={{ background: t.contraste, color: t.contrasteTexto, borderRadius: pildora }}
            >
              ✨ {config.nombre}
            </span>
            <h1 className="text-5xl @3xl:text-7xl" style={titulo}>
              {frase}
            </h1>
            <p className="mt-5 text-lg opacity-85 @3xl:text-xl">
              {config.zona ? `Llegamos a ${config.zona}. ` : ""}Pide fácil por WhatsApp y recibe lo que te encanta.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 @3xl:justify-start">
              {botonPedir({ texto: pedidoGeneral, grande: true })}
              <a
                {...interno("productos")}
                className="inline-flex items-center px-8 py-4 text-lg font-extrabold transition hover:scale-[1.04]"
                style={{ border: `3px solid ${t.heroTexto}`, borderRadius: pildora }}
              >
                Ver productos ↓
              </a>
            </div>
          </div>
          {composicion()}
        </div>
        {config.plantilla === "clasica" && (
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-12 w-full" aria-hidden>
            <path d="M0 40 C 240 90 480 -10 720 40 S 1200 90 1440 40 V80 H0 Z" fill="#FFFFFF" />
          </svg>
        )}
      </header>

      {/* Franja que se mueve */}
      <div className="overflow-hidden py-4" style={{ background: t.contraste, color: t.contrasteTexto }} aria-hidden>
        <div className={`flex w-max gap-10 whitespace-nowrap text-2xl ${vistaPrevia ? "" : "web-cinta"}`} style={titulo}>
          {Array.from({ length: 2 }).flatMap((_, k) =>
            [config.nombre, ...beneficios, frase].map((x, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10">
                {x} <span>✦</span>
              </span>
            )),
          )}
        </div>
      </div>

      {/* Producto estrella */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div
          className="grid items-center gap-10 overflow-hidden p-8 @3xl:grid-cols-2 @3xl:p-14"
          style={{ background: config.plantilla === "vitrina" ? t.suave : t.acento, color: config.plantilla === "vitrina" ? "#FFFFFF" : t.acentoTexto, borderRadius: redondo }}
        >
          <div
            className="flex aspect-square items-center justify-center"
            style={{ background: config.plantilla === "vitrina" ? color1 : "#FFFFFF55", borderRadius: redondo === 0 ? 0 : "50%" }}
          >
            <Icono size={180} color={config.plantilla === "vitrina" ? color2 : t.acentoTexto} strokeWidth={e.trazo} />
          </div>
          <div>
            <span className="mb-4 inline-block px-4 py-1 text-sm font-extrabold" style={{ background: "#FFFFFF", color: oscuro, borderRadius: pildora }}>
              ⭐ El favorito de todos
            </span>
            <h2 className="text-5xl @3xl:text-6xl" style={titulo}>
              {estrella.nombre}
            </h2>
            {estrella.descripcion && <p className="mt-4 text-xl opacity-85">{estrella.descripcion}</p>}
            {estrella.precio && <p className="mt-6 text-5xl font-extrabold">{estrella.precio}</p>}
            <div className="mt-8">
              {botonPedir({ texto: `¡Hola! Quiero pedir: ${estrella.nombre}`, grande: true, etiqueta: "¡Lo quiero!", fondo: config.plantilla === "vitrina" ? claro : t.acentoTexto, tinta: config.plantilla === "vitrina" ? "#111111" : t.acento })}
            </div>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
        {encabezado({ antetitulo: "Nuestro menú", texto: "Todo lo que vendemos" })}
        <div className="grid gap-6 @md:grid-cols-2 @3xl:grid-cols-3">
          {(resto.length ? productos : [estrella]).map((p, i) => {
            const alterno = i % 2 === 1;
            const topFondo = config.plantilla === "vitrina" ? (alterno ? color2 : color1) : alterno ? t.contraste : t.acento;
            const topTinta = config.plantilla === "vitrina" ? (alterno ? color1 : color2) : alterno ? t.contrasteTexto : t.acentoTexto;
            return (
              <article
                key={i}
                className="flex flex-col overflow-hidden shadow-lg transition hover:-translate-y-1"
                style={{ background: t.tarjeta, borderRadius: redondo, border: `1px solid ${t.borde}` }}
              >
                <div className="relative flex h-44 items-center justify-center" style={{ background: topFondo }}>
                  <Icono size={84} color={topTinta} strokeWidth={e.trazo} />
                  {p.precio && (
                    <span
                      className="absolute right-4 top-4 px-3 py-1 text-sm font-extrabold"
                      style={{ background: "#FFFFFF", color: oscuro, borderRadius: pildora }}
                    >
                      {p.precio}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="text-2xl" style={titulo}>
                    {p.nombre}
                  </h3>
                  {p.descripcion && <p className="flex-1 opacity-75">{p.descripcion}</p>}
                  <div className="mt-3">
                    {botonPedir({ texto: `¡Hola! Quiero pedir: ${p.nombre}` })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="py-20" style={{ background: t.suave }}>
        <div className="mx-auto max-w-6xl px-5">
          {encabezado({ antetitulo: "Por qué elegirnos", texto: "Lo que nos hace especiales", centrado: true })}
          <div className="grid gap-6 @3xl:grid-cols-3">
            {beneficios.map((b, i) => {
              const Dibujo = iconosBeneficios[i % iconosBeneficios.length];
              return (
                <div
                  key={i}
                  className="flex flex-col items-center gap-4 p-8 text-center"
                  style={{ background: t.tarjeta, borderRadius: redondo, border: `1px solid ${t.borde}` }}
                >
                  <span
                    className="flex h-20 w-20 items-center justify-center"
                    style={{ background: t.acento, borderRadius: redondo === 0 ? 4 : 9999 }}
                  >
                    <Dibujo size={40} color={t.acentoTexto} strokeWidth={e.trazo} />
                  </span>
                  <p className="text-2xl" style={titulo}>
                    {b}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo pedir */}
      <section id="como-pedir" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        {encabezado({ antetitulo: "Así de fácil", texto: "Cómo hacer tu pedido", centrado: true })}
        <ol className="grid gap-6 @3xl:grid-cols-3">
          {[
            { t: "Elige", d: "Mira nuestros productos y escoge tus favoritos." },
            { t: "Escríbenos", d: "Toca “Pedir” y te llega un WhatsApp con tu pedido listo." },
            { t: "Disfruta", d: "Acordamos la entrega y lo recibes feliz." },
          ].map((paso, i) => (
            <li key={paso.t} className="flex flex-col items-center gap-3 text-center">
              <span
                className="flex h-20 w-20 items-center justify-center text-4xl font-extrabold"
                style={{ background: t.contraste, color: t.contrasteTexto, borderRadius: redondo === 0 ? 4 : 9999 }}
              >
                {i + 1}
              </span>
              <p className="text-3xl" style={titulo}>
                {paso.t}
              </p>
              <p className="max-w-xs text-lg opacity-75">{paso.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Nosotros */}
      <section id="nosotros" className="scroll-mt-20 px-5 pb-20">
        <div
          className="mx-auto grid max-w-6xl items-center gap-10 p-8 @3xl:grid-cols-[1fr_2fr] @3xl:p-14"
          style={{ background: t.contraste, color: t.contrasteTexto, borderRadius: redondo }}
        >
          <div className="flex justify-center">
            {marca({ tam: 180 })}
          </div>
          <div>
            <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-widest opacity-80">Nosotros</span>
            <h2 className="mb-4 text-4xl @3xl:text-5xl" style={titulo}>
              Hola, somos {config.nombre}
            </h2>
            <p className="text-xl opacity-90">{sobre}</p>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
        {encabezado({ antetitulo: "Contacto", texto: "¿Hablamos?", centrado: true })}
        <div className="grid gap-5 @md:grid-cols-2 @3xl:grid-cols-4">
          {[
            { icono: "💬", t: "WhatsApp", d: wa ? `+${wa}` : "Pronto" },
            { icono: "📸", t: "Instagram", d: config.instagram ? `@${config.instagram}` : "Pronto" },
            { icono: "🕐", t: "Horario", d: config.horario || "Escríbenos y te respondemos" },
            { icono: "📍", t: "Dónde estamos", d: config.zona || "Entregas en tu ciudad" },
          ].map((c) => (
            <div
              key={c.t}
              className="flex flex-col gap-2 p-6"
              style={{ background: t.tarjeta, borderRadius: redondo, border: `1px solid ${t.borde}`, boxShadow: "0 8px 24px #0000000f" }}
            >
              <span className="text-3xl">{c.icono}</span>
              <p className="font-extrabold">{c.t}</p>
              <p className="break-words opacity-75">{c.d}</p>
            </div>
          ))}
        </div>
        <div
          className="mt-10 flex flex-col items-center gap-5 p-10 text-center"
          style={{ background: config.plantilla === "vitrina" ? t.suave : t.acento, color: config.plantilla === "vitrina" ? "#FFFFFF" : t.acentoTexto, borderRadius: redondo }}
        >
          <p className="text-4xl @3xl:text-5xl" style={titulo}>
            ¿Se te antojó algo?
          </p>
          {botonPedir({ texto: pedidoGeneral, grande: true, fondo: config.plantilla === "vitrina" ? claro : t.acentoTexto, tinta: config.plantilla === "vitrina" ? "#111111" : t.acento })}
        </div>
      </section>

      {/* Pie de página */}
      <footer className="px-5 py-12" style={{ background: config.plantilla === "vitrina" ? "#000000" : oscuro, color: "#FFFFFF" }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 @3xl:flex-row @3xl:justify-between">
          <span className="flex items-center gap-3 text-2xl" style={titulo}>
            {marca({ tam: 48 })}
            {config.nombre}
          </span>
          <div className="flex flex-wrap justify-center gap-5 font-bold">
            {secciones.map((s) => (
              <a key={s.id} {...interno(s.id)} className="opacity-80 transition hover:opacity-100">
                {s.nombre}
              </a>
            ))}
          </div>
          <div className="flex gap-3">
            {wa && (
              <a href={pedir(pedidoGeneral)} {...externo} aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl">
                💬
              </a>
            )}
            {config.instagram && (
              <a href={`https://instagram.com/${config.instagram}`} {...externo} aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl">
                📸
              </a>
            )}
          </div>
        </div>
        <p className="mt-8 text-center text-sm opacity-60">© {config.nombre} · Página creada con Disco 💿</p>
      </footer>

      {/* Botón flotante de WhatsApp */}
      {wa && !vistaPrevia && (
        <a
          href={pedir(pedidoGeneral)}
          {...externo}
          aria-label="Pedir por WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-16 w-16 items-center justify-center rounded-full text-3xl shadow-2xl transition hover:scale-110"
          style={{ background: "#25D366" }}
        >
          💬
        </a>
      )}
    </div>
  );
}
