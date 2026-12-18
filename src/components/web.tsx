"use client";

import { useEffect, useState, useTransition, type CSSProperties, type MouseEvent } from "react";
import type { ConfigLogo } from "@/content/logos";
import { beneficiosPorDefecto, formatearMoneda, linkWhatsapp, precioANumero, type ConfigWeb } from "@/content/web";
import { LogoSvg, dibujosIconos, estilos, luz } from "@/components/logo";
import { alternarFavorito, contarEnWeb, salirCliente } from "@/app/t/acciones";


// La página web de un emprendimiento. Se usa en la vista previa y en el link público (/t/...).
// Usa "@container" para verse bien tanto en la vista previa pequeña como en el celular.
// Tiene barra de menú, portada, franja animada, producto estrella, productos, beneficios,
// cómo pedir, nosotros, preguntas, contacto, pie de página, carrito de pedido y botón de WhatsApp.
// Los clientes pueden entrar con su cuenta y guardar sus productos favoritos ❤️.
export function PaginaWeb({
  config,
  logo,
  vistaPrevia = false,
  slug,
  cliente = null,
  favoritosIniciales = [],
}: {
  config: ConfigWeb;
  logo?: ConfigLogo | null;
  vistaPrevia?: boolean;
  slug?: string;
  cliente?: { nombre: string } | null;
  favoritosIniciales?: string[];
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [carrito, setCarrito] = useState<Record<string, number>>({});
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [favoritos, setFavoritos] = useState<string[]>(favoritosIniciales);
  const [, iniciarFavorito] = useTransition();
  const e = estilos[config.estilo];
  const Icono = dibujosIconos[config.icono];
  const Corazon = dibujosIconos.corazon;
  const Envios = dibujosIconos.envios;
  const Estrella = dibujosIconos.estrella;
  const { color1, color2 } = config;
  // "$ 5.000 COP" → 5000, para sumar el carrito en la moneda de la página.
  const aNumero = (precio: string) => precioANumero(precio, config.moneda);
  const pesos = (n: number) => formatearMoneda(n, config.moneda);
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
      fondo: `linear-gradient(${claro}14, ${claro}14), #FFFFFF`,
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
    profesional: {
      fondo: "#FFFFFF",
      texto: oscuro,
      suave: "#F5F6F8",
      heroFondo: "#F5F6F8",
      heroTexto: oscuro,
      acento: color1,
      acentoTexto: color2,
      contraste: oscuro,
      contrasteTexto: "#FFFFFF",
      tarjeta: "#FFFFFF",
      borde: `${oscuro}1a`,
      nav: "#FFFFFFee",
      navTexto: oscuro,
    },
    fiesta: {
      fondo: "#FFFFFF",
      texto: oscuro,
      suave: `${color1}1a`,
      heroFondo: `radial-gradient(circle at 12% 18%, #FFFFFF55 0, transparent 32%), radial-gradient(circle at 88% 85%, ${color2}40 0, transparent 38%), linear-gradient(135deg, ${color1}, ${color1}cc)`,
      heroTexto: color2,
      acento: color1,
      acentoTexto: color2,
      contraste: oscuro,
      contrasteTexto: "#FFFFFF",
      tarjeta: "#FFFFFF",
      borde: `${oscuro}12`,
      nav: "#FFFFFFee",
      navTexto: oscuro,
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
  const redondo =
    config.plantilla === "tarjetas" || config.plantilla === "fiesta"
      ? Math.max(r, 28)
      : config.plantilla === "profesional"
        ? Math.min(r, 10)
        : r;
  const pildora = redondo === 0 ? 4 : 9999;
  const wa = config.whatsapp;
  const productos = config.productos.length
    ? config.productos
    : [{ nombre: "Tu producto estrella", precio: "$0", descripcion: "Agrega tus productos y aparecen aquí." }];
  const [estrella, ...resto] = productos;
  const beneficios = config.beneficios?.length ? config.beneficios : beneficiosPorDefecto;
  const iconosBeneficios = [Corazon, Envios, Estrella];
  // Íconos en 3D: capas de sombra que les dan grosor, más una sombra suave abajo.
  const relieve = (tam: number) => {
    if (!config.iconos3D) return undefined;
    const p = Math.max(1, Math.round(tam / 40));
    const capa = "rgba(0,0,0,0.28)";
    return {
      filter: [1, 2, 3, 4].map((i) => `drop-shadow(0 ${i * p}px 0 ${capa})`).join(" ") + ` drop-shadow(0 ${p * 7}px ${p * 5}px rgba(0,0,0,0.25))`,
    };
  };
  const frase = config.frase || `Bienvenido a ${config.nombre}`;
  const sobre =
    config.sobre ||
    `Somos ${config.nombre}, un emprendimiento joven con muchas ganas de consentirte. Escríbenos y te atendemos rápido.`;

  // "Mis números": cuenta la visita y cada toque en un botón de WhatsApp (solo en la web publicada).
  useEffect(() => {
    if (vistaPrevia || !slug) return;
    contarEnWeb(slug, "visita");
    const alTocar = (ev: Event) => {
      const enlace = (ev.target as HTMLElement | null)?.closest?.("a");
      if (enlace?.href.startsWith("https://wa.me/")) contarEnWeb(slug, "whatsapp");
    };
    document.addEventListener("click", alTocar);
    return () => document.removeEventListener("click", alTocar);
  }, [vistaPrevia, slug]);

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

  // Carrito: el cliente arma su pedido y lo manda completo por WhatsApp.
  const enCarrito = Object.entries(carrito).filter(([, n]) => n > 0);
  const cuantos = enCarrito.reduce((a, [, n]) => a + n, 0);
  const precioDe = (nombre: string) => config.productos.find((p) => p.nombre === nombre)?.precio ?? "";
  const total = enCarrito.reduce((a, [nombre, n]) => a + (aNumero(precioDe(nombre)) ?? 0) * n, 0);
  const todosConPrecio = enCarrito.every(([nombre]) => aNumero(precioDe(nombre)) !== null);
  const cambiar = (nombre: string, mas: number) => {
    if (vistaPrevia) return;
    setCarrito((c) => ({ ...c, [nombre]: Math.max(0, (c[nombre] ?? 0) + mas) }));
  };
  const agregar = (nombre: string) => {
    if (vistaPrevia) return;
    cambiar(nombre, 1);
    setCarritoAbierto(true);
  };
  const mensajePedido = [
    `¡Hola, ${config.nombre}! Quiero hacer este pedido:`,
    ...enCarrito.map(([nombre, n]) => `• ${n} x ${nombre}${precioDe(nombre) ? ` (${precioDe(nombre)})` : ""}`),
    total > 0 ? `Total${todosConPrecio ? "" : " aproximado"}: ${pesos(total)}` : "",
    cliente ? `Mi nombre: ${cliente.nombre}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  // Favoritos ❤️: solo con sesión iniciada. Si no ha entrado, lo llevamos a entrar.
  const origen = process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI
    ? new URL(process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).origin
    : "";
  const linkEntrar = slug ? `${origen}/t/${slug}/entrar` : "#";
  const esFavorito = (nombre: string) => favoritos.includes(nombre);
  const tocarFavorito = (nombre: string) => {
    if (vistaPrevia || !slug) return;
    if (!cliente) {
      window.location.assign(linkEntrar);
      return;
    }
    setFavoritos((f) => (f.includes(nombre) ? f.filter((x) => x !== nombre) : [...f, nombre]));
    iniciarFavorito(async () => {
      const guardados = await alternarFavorito(slug, nombre).catch(() => null);
      if (guardados) setFavoritos(guardados);
    });
  };
  const misFavoritos = config.productos.filter((p) => favoritos.includes(p.nombre));

  const secciones = [
    { id: "productos", nombre: "Productos" },
    { id: "nosotros", nombre: "Nosotros" },
    { id: "como-pedir", nombre: "Cómo pedir" },
    { id: "preguntas", nombre: "Preguntas" },
    { id: "contacto", nombre: "Contacto" },
  ];
  const preguntas = [
    { p: "¿Cómo hago un pedido?", r: "Agrega tus productos al carrito 🛒 y toca “Enviar pedido”. Te llega un WhatsApp con todo listo para mandarnos." },
    { p: "¿Hacen domicilios?", r: config.zona ? `Sí, llegamos a ${config.zona}. Escríbenos y acordamos la entrega.` : "Escríbenos por WhatsApp y acordamos cómo te lo hacemos llegar." },
    { p: "¿En qué horario atienden?", r: config.horario || "Escríbenos cuando quieras y te respondemos lo antes posible." },
    { p: "¿Cómo puedo pagar?", r: "Cuando nos escribas te contamos las formas de pago disponibles." },
    { p: "¿Para qué creo una cuenta?", r: "Con tu cuenta guardas tus productos favoritos ❤️ y los encuentras rápido la próxima vez." },
  ];

  // Botón de cuenta del cliente: "Entrar" o su nombre.
  const cuenta = () =>
    cliente ? (
      <span className="flex items-center gap-2">
        <a {...interno("favoritos")} className="hidden whitespace-nowrap font-bold @md:inline" title="Mis favoritos">
          👋 Hola, {cliente.nombre}
        </a>
        <form action={salirCliente}>
          <button type="submit" className="whitespace-nowrap px-3 py-2 text-sm font-bold opacity-70 transition hover:opacity-100">
            Salir
          </button>
        </form>
      </span>
    ) : (
      <a
        href={vistaPrevia ? "#" : linkEntrar}
        onClick={vistaPrevia ? bloquear : undefined}
        tabIndex={vistaPrevia ? -1 : undefined}
        className="whitespace-nowrap px-4 py-2 text-sm font-extrabold transition hover:opacity-70"
        style={{ border: `2px solid ${t.navTexto}`, borderRadius: pildora }}
      >
        👤 Entrar
      </a>
    );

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
        <Icono size={tam * 0.55} color={t.acentoTexto} strokeWidth={e.trazo} style={relieve(tam * 0.55)} />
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

  // Color de los textos pequeños de arriba de cada título (que siempre se lean bien).
  const tintaAcento = config.plantilla === "vitrina" ? claro : luz(color1) > 0.75 ? oscuro : color1;
  const encabezado = ({
    antetitulo,
    texto,
    sub,
    centrado,
  }: {
    antetitulo: string;
    texto: string;
    sub?: string;
    centrado?: boolean;
  }) => (
    <div className={`mb-12 ${centrado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em]" style={{ color: tintaAcento }}>
        {antetitulo}
      </p>
      <h2 className="text-3xl @3xl:text-5xl" style={titulo}>
        {texto}
      </h2>
      {sub && <p className="mt-4 text-lg opacity-70">{sub}</p>}
    </div>
  );

  // Vitrina de la portada: una tarjeta elegante con el producto estrella y su precio.
  const composicion = () => (
    <div className="relative mx-auto w-full max-w-[440px]">
      <span
        aria-hidden
        className="absolute -inset-6 opacity-40 blur-3xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${color1}, transparent 60%), radial-gradient(circle at 70% 70%, ${color2}, transparent 60%)` }}
      />
      <div
        className="relative overflow-hidden shadow-2xl"
        style={{ background: config.plantilla === "vitrina" ? "#1B1B1B" : "#FFFFFF", color: config.plantilla === "vitrina" ? "#FFFFFF" : oscuro, borderRadius: Math.min(redondo, 32) }}
      >
        <div
          className="relative flex aspect-[4/3] items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${color1}, ${color1}cc 55%, ${color2}66)` }}
        >
          {estrella.foto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={estrella.foto} alt={estrella.nombre} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <>
              <span aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20" style={{ background: color2 }} />
              <span aria-hidden className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full opacity-15" style={{ background: "#FFFFFF" }} />
              <Icono size={140} color={color2} strokeWidth={e.trazo} style={relieve(140)} />
            </>
          )}
          <span
            className="absolute left-4 top-4 px-3 py-1 text-xs font-extrabold shadow"
            style={{ background: "#FFFFFF", color: oscuro, borderRadius: pildora }}
          >
            ⭐ El más pedido
          </span>
        </div>
        <div className="p-6">
          <p className="text-2xl" style={titulo}>
            {estrella.nombre}
          </p>
          {estrella.descripcion && <p className="mt-1 line-clamp-2 text-sm opacity-70">{estrella.descripcion}</p>}
          {estrella.precio && <p className="mt-3 text-2xl font-extrabold">{estrella.precio}</p>}
        </div>
      </div>
      <div
        className="absolute -right-3 -top-6 hidden items-center gap-3 px-4 py-3 shadow-xl @md:flex"
        style={{ background: "#FFFFFF", color: oscuro, borderRadius: Math.min(redondo, 20) }}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full text-lg" style={{ background: "#25D36622" }}>
          💬
        </span>
        <span className="text-sm leading-tight">
          <strong className="block">Pide por WhatsApp</strong>
          <span className="opacity-60">Te respondemos rápido</span>
        </span>
      </div>
    </div>
  );

  // Sellos de confianza de la portada (solo con datos reales del emprendimiento).
  const sellos = [
    wa ? "💬 Atención por WhatsApp" : null,
    config.zona ? `🛵 Domicilios en ${config.zona}` : "🛵 Te lo hacemos llegar",
    config.horario ? `🕐 ${config.horario}` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="@container relative min-h-full" style={{ background: t.fondo, color: t.texto }}>
      {/* Barra de anuncios */}
      <div className="px-5 py-2 text-center text-sm font-bold" style={{ background: t.contraste, color: t.contrasteTexto }}>
        {config.zona ? `🛵 Domicilios en ${config.zona}` : "🛵 Pide fácil y rápido"} · 💬 Atención por WhatsApp
        {cliente ? ` · ¡Hola, ${cliente.nombre}! 👋` : ""}
      </div>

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
            {(slug || vistaPrevia) && cuenta()}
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
            <span className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-3xl" style={{ background: color2 }} />
            <span className="absolute -bottom-24 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl" style={{ background: color1 }} />
          </>
        )}
        {config.plantilla === "vitrina" && (
          <span className="absolute -right-32 top-10 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: color1 }} />
        )}
        {config.plantilla === "fiesta" &&
          ["8% 12%", "22% 78%", "48% 8%", "70% 88%", "90% 20%", "60% 45%", "35% 40%", "82% 60%"].map((pos, i) => {
            const [x, y] = pos.split(" ");
            return (
              <span
                key={i}
                aria-hidden
                className="absolute h-3 w-6 rounded-sm"
                style={{ left: x, top: y, background: i % 2 ? color2 : "#FFFFFF", opacity: 0.55, transform: `rotate(${i * 37}deg)` }}
              />
            );
          })}
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 @3xl:grid-cols-[1.1fr_1fr] @3xl:px-10 @3xl:py-28">
          <div className="text-center @3xl:text-left">
            <span
              className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 text-sm font-bold"
              style={{ background: `${t.heroTexto}14`, border: `1px solid ${t.heroTexto}26`, borderRadius: pildora }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: "#25D366" }} /> {config.nombre} · Pedidos abiertos
            </span>
            <h1 className="mx-auto max-w-xl text-4xl [text-wrap:balance] @md:text-5xl @3xl:mx-0 @3xl:text-6xl" style={titulo}>
              {frase}
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg opacity-80 @3xl:mx-0 @3xl:text-xl">
              {config.zona ? `Llegamos a ${config.zona}. ` : ""}Arma tu pedido en minutos y recíbelo sin complicaciones.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3 @3xl:justify-start">
              {botonPedir({ texto: pedidoGeneral, grande: true })}
              <a
                {...interno("productos")}
                className="inline-flex items-center px-8 py-4 text-lg font-extrabold transition hover:scale-[1.04]"
                style={{ border: `2px solid ${t.heroTexto}40`, borderRadius: pildora }}
              >
                Ver productos
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold opacity-80 @3xl:justify-start">
              {sellos.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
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
      <div className="overflow-hidden py-3" style={{ background: t.contraste, color: t.contrasteTexto }} aria-hidden>
        <div className={`flex w-max gap-10 whitespace-nowrap text-lg opacity-90 ${vistaPrevia ? "" : "web-cinta"}`} style={titulo}>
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
      <section className="mx-auto max-w-6xl px-6 py-24 @3xl:px-10">
        <div
          className="grid items-center gap-10 overflow-hidden p-8 @3xl:grid-cols-2 @3xl:p-14"
          style={{ background: config.plantilla === "vitrina" ? t.suave : t.acento, color: config.plantilla === "vitrina" ? "#FFFFFF" : t.acentoTexto, borderRadius: redondo }}
        >
          <div
            className="relative flex aspect-square items-center justify-center overflow-hidden"
            style={{ background: config.plantilla === "vitrina" ? color1 : "#FFFFFF55", borderRadius: redondo === 0 ? 0 : estrella.foto ? Math.min(redondo, 32) : "50%" }}
          >
            {estrella.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={estrella.foto} alt={estrella.nombre} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <Icono size={180} color={config.plantilla === "vitrina" ? color2 : t.acentoTexto} strokeWidth={e.trazo} style={relieve(180)} />
            )}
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
      <section id="productos" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 @3xl:px-10">
        {encabezado({ antetitulo: "Catálogo", texto: "Nuestros productos", sub: "Agrégalos al carrito y envíanos tu pedido completo por WhatsApp." })}
        <div className="grid gap-6 @md:grid-cols-2 @3xl:grid-cols-3">
          {(resto.length ? productos : [estrella]).map((p, i) => {
            const alterno = i % 2 === 1;
            const topFondo = config.plantilla === "vitrina" ? (alterno ? color2 : color1) : alterno ? t.contraste : t.acento;
            const topTinta = config.plantilla === "vitrina" ? (alterno ? color1 : color2) : alterno ? t.contrasteTexto : t.acentoTexto;
            return (
              <article
                key={i}
                className="group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{ background: t.tarjeta, borderRadius: Math.min(redondo, 28), border: `1px solid ${t.borde === "transparent" ? `${oscuro}12` : t.borde}`, boxShadow: "0 10px 30px #0000000d" }}
              >
                <div
                  className="relative flex aspect-[4/3] items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${topFondo}, ${topFondo}d9)` }}
                >
                  {p.foto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.foto}
                      alt={p.nombre}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <span aria-hidden className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-15" style={{ background: topTinta }} />
                      <span className="transition duration-300 group-hover:scale-110">
                        <Icono size={84} color={topTinta} strokeWidth={e.trazo} style={relieve(84)} />
                      </span>
                    </>
                  )}
                  {i === 0 && config.productos.length > 1 && (
                    <span
                      className="absolute bottom-4 left-4 px-3 py-1 text-xs font-extrabold"
                      style={{ background: "#FFFFFF", color: oscuro, borderRadius: pildora }}
                    >
                      ⭐ Más pedido
                    </span>
                  )}
                  {config.productos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => tocarFavorito(p.nombre)}
                      tabIndex={vistaPrevia ? -1 : undefined}
                      aria-label={esFavorito(p.nombre) ? `Quitar ${p.nombre} de favoritos` : `Guardar ${p.nombre} en favoritos`}
                      title={cliente ? "Guardar en mis favoritos" : "Entra para guardar tus favoritos"}
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow transition hover:scale-110"
                    >
                      {esFavorito(p.nombre) ? "❤️" : "🤍"}
                    </button>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl @3xl:text-2xl" style={titulo}>
                    {p.nombre}
                  </h3>
                  {p.descripcion && <p className="mt-2 flex-1 text-sm leading-relaxed opacity-70">{p.descripcion}</p>}
                  <div className="mt-5 flex flex-col gap-3 pt-4" style={{ borderTop: `1px solid ${t.texto}14` }}>
                    {p.precio && <span className="text-2xl font-extrabold leading-tight">{p.precio}</span>}
                    <span className="flex items-center gap-2">
                      {config.productos.length > 0 && wa && (
                        <button
                          type="button"
                          onClick={() => agregar(p.nombre)}
                          tabIndex={vistaPrevia ? -1 : undefined}
                          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap px-5 py-3 text-sm font-extrabold shadow-sm transition hover:scale-[1.02]"
                          style={{ background: t.contraste, color: t.contrasteTexto, borderRadius: pildora }}
                        >
                          🛒 {carrito[p.nombre] ? `Agregado (${carrito[p.nombre]})` : "Agregar"}
                        </button>
                      )}
                      {wa && (
                        <a
                          href={pedir(`¡Hola! Quiero pedir: ${p.nombre}`)}
                          {...externo}
                          aria-label={`Pedir ${p.nombre} por WhatsApp`}
                          title="Pedir por WhatsApp"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg transition hover:scale-110"
                          style={{ background: "#25D36622" }}
                        >
                          💬
                        </a>
                      )}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mis favoritos (solo para el cliente que entró) */}
      {cliente && (
        <section id="favoritos" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 @3xl:px-10">
          <div className="p-8" style={{ background: t.suave, borderRadius: redondo, border: `1px solid ${t.borde}` }}>
            <h2 className="mb-2 text-3xl" style={titulo}>
              ❤️ Tus favoritos, {cliente.nombre}
            </h2>
            {misFavoritos.length ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {misFavoritos.map((p) => (
                  <button
                    key={p.nombre}
                    type="button"
                    onClick={() => agregar(p.nombre)}
                    className="px-5 py-3 font-bold shadow-sm transition hover:scale-[1.03]"
                    style={{ background: t.tarjeta, borderRadius: pildora, border: `1px solid ${t.borde}` }}
                  >
                    {p.nombre} {p.precio && <span className="opacity-60">· {p.precio}</span>} 🛒
                  </button>
                ))}
              </div>
            ) : (
              <p className="opacity-75">Toca el 🤍 de un producto para guardarlo aquí.</p>
            )}
          </div>
        </section>
      )}

      {/* Por qué elegirnos */}
      <section className="py-20" style={{ background: t.suave }}>
        <div className="mx-auto max-w-6xl px-5">
          {encabezado({ antetitulo: "Por qué elegirnos", texto: "Lo que nos hace especiales", sub: `En ${config.nombre} cuidamos cada detalle para que vuelvas.`, centrado: true })}
          <div className="grid gap-6 @3xl:grid-cols-3">
            {beneficios.map((b, i) => {
              const Dibujo = iconosBeneficios[i % iconosBeneficios.length];
              return (
                <div
                  key={i}
                  className="flex flex-col items-start gap-5 p-8 text-left transition hover:-translate-y-1"
                  style={{ background: t.tarjeta, borderRadius: Math.min(redondo, 24), border: `1px solid ${t.borde === "transparent" ? `${oscuro}12` : t.borde}`, boxShadow: "0 10px 30px #0000000d" }}
                >
                  <span
                    className="flex h-14 w-14 items-center justify-center"
                    style={{ background: t.acento, borderRadius: Math.min(redondo, 16) }}
                  >
                    <Dibujo size={28} color={t.acentoTexto} strokeWidth={e.trazo} style={relieve(28)} />
                  </span>
                  <p className="text-xl @3xl:text-2xl" style={titulo}>
                    {b}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cómo pedir */}
      <section id="como-pedir" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 @3xl:px-10">
        {encabezado({ antetitulo: "Así de fácil", texto: "Cómo hacer tu pedido", sub: "Tres pasos y listo. Sin registros ni complicaciones.", centrado: true })}
        <ol className="grid gap-6 @3xl:grid-cols-3">
          {[
            { t: "Elige", d: "Mira nuestros productos y escoge tus favoritos." },
            { t: "Escríbenos", d: "Toca “Pedir” y te llega un WhatsApp con tu pedido listo." },
            { t: "Disfruta", d: "Acordamos la entrega y lo recibes feliz." },
          ].map((paso, i) => (
            <li key={paso.t} className="flex flex-col items-center gap-3 text-center">
              <span
                className="flex h-16 w-16 items-center justify-center text-2xl font-extrabold shadow-lg"
                style={{ background: t.contraste, color: t.contrasteTexto, borderRadius: redondo === 0 ? 4 : 9999 }}
              >
                {i + 1}
              </span>
              <p className="text-2xl" style={titulo}>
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

      {/* Preguntas frecuentes */}
      <section id="preguntas" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-20">
        {encabezado({ antetitulo: "Ayuda", texto: "Preguntas frecuentes", centrado: true })}
        <div className="flex flex-col gap-3">
          {preguntas.map((q) => (
            <details
              key={q.p}
              className="group p-5"
              style={{ background: t.tarjeta, borderRadius: Math.min(redondo, 20), border: `1px solid ${t.borde}` }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold">
                {q.p}
                <span className="text-2xl transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 opacity-80">{q.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 @3xl:px-10">
        {encabezado({ antetitulo: "Contacto", texto: "¿Hablamos?", sub: "Escríbenos por el canal que prefieras.", centrado: true })}
        <div className="grid gap-5 @md:grid-cols-2 @3xl:grid-cols-4">
          {[
            { icono: "💬", t: "WhatsApp", d: wa ? `+${wa}` : "No disponible" },
            { icono: "📸", t: "Instagram", d: config.instagram ? `@${config.instagram}` : "No disponible" },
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
      <footer className="px-6 pt-16 pb-28 @3xl:px-10" style={{ background: config.plantilla === "vitrina" ? "#000000" : oscuro, color: "#FFFFFF" }}>
        <div className="mx-auto grid max-w-6xl gap-10 @3xl:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <span className="flex items-center gap-3 text-2xl" style={titulo}>
              {marca({ tam: 48 })}
              {config.nombre}
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-70">{sobre}</p>
            <div className="mt-5 flex gap-3">
              {wa && (
                <a href={pedir(pedidoGeneral)} {...externo} aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20">
                  💬
                </a>
              )}
              {config.instagram && (
                <a href={`https://instagram.com/${config.instagram}`} {...externo} aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl transition hover:bg-white/20">
                  📸
                </a>
              )}
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] opacity-60">Navegación</p>
            <ul className="flex flex-col gap-2.5">
              {secciones.map((s) => (
                <li key={s.id}>
                  <a {...interno(s.id)} className="opacity-80 transition hover:opacity-100">
                    {s.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] opacity-60">Contacto</p>
            <ul className="flex flex-col gap-2.5 text-sm opacity-80">
              {wa && <li>💬 +{wa}</li>}
              {config.instagram && <li>📸 @{config.instagram}</li>}
              {config.horario && <li>🕐 {config.horario}</li>}
              {config.zona && <li>📍 {config.zona}</li>}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs @md:flex-row">
          <span className="opacity-60">© {config.nombre}. Todos los derechos reservados.</span>
          <a
            href="https://disco-r3vb.vercel.app/?desde=web-cliente"
            {...externo}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0B1F4D] shadow-sm transition hover:scale-105"
            aria-label="Hecho con Disco: crea tu página gratis"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFC93C] text-[11px] font-extrabold">D</span>
            <span>
              Hecho con Disco <span className="font-semibold opacity-60">· Crea la tuya gratis</span>
            </span>
          </a>
        </div>
      </footer>

      {/* Carrito de pedido */}
      {cuantos > 0 && !vistaPrevia && (
        <button
          type="button"
          onClick={() => setCarritoAbierto(true)}
          aria-label="Ver mi pedido"
          className="fixed bottom-24 right-5 z-40 flex h-16 items-center gap-2 rounded-full px-5 text-lg font-extrabold shadow-2xl transition hover:scale-105"
          style={{ background: t.contraste, color: t.contrasteTexto }}
        >
          🛒 {cuantos}
        </button>
      )}
      {carritoAbierto && !vistaPrevia && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setCarritoAbierto(false)}>
          <aside
            className="flex h-full w-full max-w-sm flex-col gap-4 overflow-y-auto p-6 shadow-2xl"
            style={{ background: "#FFFFFF", color: "#111111" }}
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl" style={titulo}>
                🛒 Tu pedido
              </h2>
              <button type="button" onClick={() => setCarritoAbierto(false)} aria-label="Cerrar" className="text-2xl">
                ✕
              </button>
            </div>
            {enCarrito.length === 0 ? (
              <p className="opacity-70">Tu carrito está vacío. Toca “🛒 Agregar” en un producto.</p>
            ) : (
              <>
                <ul className="flex flex-col gap-3">
                  {enCarrito.map(([nombre, n]) => (
                    <li key={nombre} className="flex items-center justify-between gap-3 rounded-2xl border p-3">
                      <span>
                        <span className="block font-bold">{nombre}</span>
                        <span className="text-sm opacity-60">{precioDe(nombre)}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <button type="button" onClick={() => cambiar(nombre, -1)} aria-label={`Quitar un ${nombre}`} className="h-9 w-9 rounded-full border text-lg font-bold">
                          −
                        </button>
                        <span className="w-6 text-center font-extrabold">{n}</span>
                        <button type="button" onClick={() => cambiar(nombre, 1)} aria-label={`Agregar otro ${nombre}`} className="h-9 w-9 rounded-full border text-lg font-bold">
                          +
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
                {total > 0 && (
                  <p className="flex justify-between text-xl font-extrabold">
                    <span>Total{todosConPrecio ? "" : " aprox."}</span>
                    <span>{pesos(total)}</span>
                  </p>
                )}
                <a
                  href={pedir(mensajePedido)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-extrabold text-white shadow-lg transition hover:scale-[1.02]"
                  style={{ background: "#25D366" }}
                >
                  💬 Enviar pedido por WhatsApp
                </a>
                <button type="button" onClick={() => setCarrito({})} className="text-sm font-bold underline opacity-60">
                  Vaciar carrito
                </button>
              </>
            )}
          </aside>
        </div>
      )}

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
