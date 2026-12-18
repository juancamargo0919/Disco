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

export type ProductoWeb = { nombre: string; precio: string; descripcion: string };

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

// Revisa que la página solo use opciones que existen (se usa en el servidor antes de guardar).
export function limpiarWeb(c: ConfigWeb): ConfigWeb | null {
  const nombre = corto(c?.nombre, 40);
  if (!nombre) return null;
  if (!plantillasWeb.some((p) => p.id === c.plantilla)) return null;
  if (!estilosLogo.some((e) => e.id === c.estilo)) return null;
  if (!iconosLogo.some((i) => i.id === c.icono)) return null;
  if (!colorValido.test(c.color1) || !colorValido.test(c.color2)) return null;
  const productos = (Array.isArray(c.productos) ? c.productos : [])
    .map((p) => ({ nombre: corto(p?.nombre, 40), precio: corto(p?.precio, 14), descripcion: corto(p?.descripcion, 90) }))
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
