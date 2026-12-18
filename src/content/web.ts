// Las opciones del creador de páginas web de Disco.
// El diseño de la página está en src/components/web.tsx.
import { estilosLogo, iconosLogo, type EstiloLogo, type IconoLogo } from "@/content/logos";

export const plantillasWeb = [
  { id: "clasica", nombre: "Clásica", detalle: "Portada de color y fondo blanco" },
  { id: "tarjetas", nombre: "Divertida", detalle: "Formas redondas y colores suaves" },
  { id: "vitrina", nombre: "Oscura", detalle: "Moderna y elegante, con fondo negro" },
  { id: "profesional", nombre: "Profesional", detalle: "Limpia y seria, como la de una empresa" },
  { id: "fiesta", nombre: "Fiesta", detalle: "Colores vivos, degradado y confeti" },
] as const;

export type PlantillaWeb = (typeof plantillasWeb)[number]["id"];

export type ProductoWeb = { nombre: string; precio: string; descripcion: string; foto?: string };

// Monedas para los precios. Disco pone los puntos, las comas y el nombre de la moneda.
export const monedasWeb = [
  { id: "COP", nombre: "Peso colombiano", local: "es-CO", decimales: 0 },
  { id: "USD", nombre: "Dólar", local: "en-US", decimales: 2 },
  { id: "MXN", nombre: "Peso mexicano", local: "es-MX", decimales: 2 },
  { id: "EUR", nombre: "Euro", local: "es-ES", decimales: 2 },
  { id: "PEN", nombre: "Sol peruano", local: "es-PE", decimales: 2 },
  { id: "CLP", nombre: "Peso chileno", local: "es-CL", decimales: 0 },
  { id: "ARS", nombre: "Peso argentino", local: "es-AR", decimales: 2 },
] as const;
export type MonedaWeb = (typeof monedasWeb)[number]["id"];
const datosMoneda = (m?: string) => monedasWeb.find((x) => x.id === m) ?? monedasWeb[0];

// Lee el número de un precio escrito de cualquier forma: "5000", "$5.000", "12,50", "$ 5.000 COP".
export function precioANumero(texto: string, moneda?: string): number | null {
  const limpio = String(texto ?? "").replace(/[A-Za-z$€/\s]/g, "");
  if (!/\d/.test(limpio) || /[^\d.,]/.test(limpio)) return null;
  const m = datosMoneda(moneda);
  let n: number;
  if (m.decimales === 0) {
    n = Number(limpio.replace(/[.,]/g, ""));
  } else {
    // Si al final hay un punto o una coma con 1 o 2 números, son los centavos.
    const partes = limpio.match(/^(.*?)(?:[.,](\d{1,2}))?$/);
    const entero = (partes?.[1] ?? limpio).replace(/[.,]/g, "");
    n = Number(`${entero}.${partes?.[2] ?? "0"}`);
  }
  return Number.isFinite(n) && n > 0 ? n : null;
}

// Escribe un número como precio bonito: 5000 → "$ 5.000 COP".
export function formatearMoneda(n: number, moneda?: string) {
  const m = datosMoneda(moneda);
  const texto = new Intl.NumberFormat(m.local, {
    style: "currency",
    currency: m.id,
    minimumFractionDigits: Number.isInteger(n) ? 0 : m.decimales,
    maximumFractionDigits: m.decimales,
  }).format(n);
  return `${texto} ${m.id}`;
}

// Convierte lo que escribió el cliente en un precio bonito. Si no son números, devuelve null.
export function formatearPrecio(texto: string, moneda?: string) {
  const n = precioANumero(texto, moneda);
  return n === null ? null : formatearMoneda(n, moneda);
}

export type ConfigWeb = {
  nombre: string;
  frase: string;
  sobre: string;
  whatsapp: string;
  instagram: string;
  horario: string;
  zona: string;
  beneficios: string[];
  productos: ProductoWeb[];
  plantilla: PlantillaWeb;
  moneda?: MonedaWeb;
  // Íconos de la web con volumen (3D) o planos (2D).
  iconos3D?: boolean;
  estilo: EstiloLogo;
  color1: string;
  color2: string;
  icono: IconoLogo;
};

export const maxProductos = 8;
// Límites de Disco Pro: 1 página web por cuenta y hasta 20 cambios publicados al día.
export const websPorCuenta = 1;
export const cambiosWebPorDia = 20;
export const beneficiosPorDefecto = ["Hecho con amor", "Te atendemos rápido por WhatsApp", "Precios justos"];
const colorValido = /^#[0-9a-fA-F]{6}$/;
const corto = (t: unknown, n: number) => String(t ?? "").trim().slice(0, n);

// Deja solo números en el WhatsApp. Si es un celular de Colombia (10 números que empiezan por 3), le pone el 57.
export function limpiarWhatsapp(t: string) {
  const n = String(t ?? "").replace(/\D/g, "");
  if (n.length === 10 && n.startsWith("3")) return "57" + n;
  return n.length >= 8 && n.length <= 15 ? n : "";
}

// Solo se aceptan fotos que Disco subió a su propio almacén ("fotos-web").
function fotoValida(foto: unknown) {
  const base = process.env.SUPABASE_URL;
  return (
    typeof foto === "string" &&
    !!base &&
    /^[a-f0-9]{32}\.jpg$/.test(foto.split("/").pop() ?? "") &&
    foto === `${base.replace(/\/$/, "")}/storage/v1/object/public/fotos-web/${foto.split("/").pop()}`
  );
}

// Revisa que la página solo use opciones que existen (se usa en el servidor antes de guardar).
export function limpiarWeb(c: ConfigWeb): ConfigWeb | null {
  const nombre = corto(c?.nombre, 40);
  if (!nombre) return null;
  if (!plantillasWeb.some((p) => p.id === c.plantilla)) return null;
  if (!estilosLogo.some((e) => e.id === c.estilo)) return null;
  if (!iconosLogo.some((i) => i.id === c.icono)) return null;
  if (!colorValido.test(c.color1) || !colorValido.test(c.color2)) return null;
  const productos = (Array.isArray(c.productos) ? c.productos : [])
    .map((p) => ({
      nombre: corto(p?.nombre, 40),
      precio: corto(p?.precio, 24),
      descripcion: corto(p?.descripcion, 90),
      ...(fotoValida(p?.foto) ? { foto: String(p.foto) } : {}),
    }))
    .filter((p) => p.nombre)
    .slice(0, maxProductos);
  return {
    nombre,
    frase: corto(c.frase, 80),
    sobre: corto(c.sobre, 300),
    whatsapp: limpiarWhatsapp(c.whatsapp),
    instagram: corto(c.instagram, 30).replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, ""),
    horario: corto(c.horario, 60),
    zona: corto(c.zona, 60),
    beneficios: (Array.isArray(c.beneficios) ? c.beneficios : []).map((b) => corto(b, 50)).filter(Boolean).slice(0, 3),
    productos,
    plantilla: c.plantilla,
    moneda: monedasWeb.some((m) => m.id === c.moneda) ? c.moneda : "COP",
    iconos3D: c.iconos3D === true,
    estilo: c.estilo,
    color1: c.color1,
    color2: c.color2,
    icono: c.icono,
  };
}

// Convierte el nombre en un link: "Postres Luna" → "postres-luna".
export function crearSlug(nombre: string) {
  return (
    nombre
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
      .replace(/-+$/g, "") || "mi-negocio"
  );
}

// Mensaje de WhatsApp listo para pedir.
export function linkWhatsapp(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

// Lo que el socio de marketing le manda a la pantalla Mi web cuando arma la página hablando.
export const eventoArmarWeb = "disco:armar-web";
export const guardadoArmarWeb = "disco-armar-web";
export type PedidoWeb = Partial<Omit<ConfigWeb, "productos">> & { productos?: Partial<ProductoWeb>[] };

// El link corto y bonito donde viven las páginas de los clientes.
export const linkBase = "https://midisco.vercel.app";
