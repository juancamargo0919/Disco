// Las opciones del creador de imágenes (anuncios para redes) de Disco.
// Los dibujos están en src/components/imagen.tsx.
import { categorias, paletasLogo, sugerirLogo, type EstiloLogo, type IconoLogo } from "@/content/logos";

export const formatosImagen = [
  { id: "post", nombre: "Post cuadrado", detalle: "Instagram y Facebook", alto: 1080 },
  { id: "historia", nombre: "Historia", detalle: "Estados de WhatsApp e historias", alto: 1920 },
] as const;

export const plantillasImagen = [
  { id: "oferta", nombre: "Oferta" },
  { id: "producto", nombre: "Producto" },
  { id: "anuncio", nombre: "Anuncio" },
] as const;

export type FormatoImagen = (typeof formatosImagen)[number]["id"];
export type PlantillaImagen = (typeof plantillasImagen)[number]["id"];

export type ConfigImagen = {
  marca: string;
  titulo: string;
  precio: string;
  oferta: string;
  llamado: string;
  formato: FormatoImagen;
  plantilla: PlantillaImagen;
  estilo: EstiloLogo;
  color1: string;
  color2: string;
  icono: IconoLogo;
};

export const ofertasSugeridas = [
  "2x1 solo este fin de semana",
  "¡Nuevo! Pruébalo ya",
  "10% de descuento hoy",
  "Envío gratis en tu barrio",
  "Edición limitada",
  "Ideal para regalar 🎁",
];

export const llamadosSugeridos = ["Pídelo por WhatsApp", "Escríbenos por DM", "¡Haz tu pedido ya!", "Separa el tuyo"];

function alAzar<T>(lista: readonly T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

// "Créala por mí": ícono, colores y estilo según el negocio, más una oferta y un llamado.
export function sugerirImagen(marca: string, tipo: string): Omit<ConfigImagen, "formato" | "plantilla" | "titulo" | "precio"> {
  const idea = sugerirLogo(marca, tipo);
  return {
    marca,
    oferta: alAzar(ofertasSugeridas),
    llamado: alAzar(llamadosSugeridos),
    estilo: idea.estilo,
    color1: idea.color1,
    color2: idea.color2,
    icono: idea.icono,
  };
}

export { categorias, paletasLogo };
