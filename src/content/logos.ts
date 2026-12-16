// Las opciones del creador de logos de Disco.
// Aquí solo van los nombres; los dibujos están en src/components/logo.tsx.

export const estilosLogo = [
  { id: "divertido", nombre: "Divertido 🎉" },
  { id: "elegante", nombre: "Elegante ✨" },
  { id: "minimalista", nombre: "Minimalista ◻️" },
  { id: "moderno", nombre: "Moderno ⚡" },
] as const;

export const plantillasLogo = [
  { id: "sello", nombre: "Sello" },
  { id: "horizontal", nombre: "Horizontal" },
  { id: "inicial", nombre: "Inicial" },
] as const;

// Parejas de colores: el primero es el de fondo y el segundo el de las letras.
export const paletasLogo: [string, string][] = [
  ["#FFC93C", "#0B1F4D"],
  ["#F4A6C1", "#6B3E26"],
  ["#2F80ED", "#FFFFFF"],
  ["#1D9E75", "#04342C"],
  ["#7F77DD", "#FFFFFF"],
  ["#FF7A59", "#2C2C2C"],
  ["#111111", "#FFC93C"],
  ["#F5E6CC", "#8A5A2B"],
];

export const iconosLogo = [
  { id: "pastel", nombre: "Pastel" },
  { id: "postre", nombre: "Postre" },
  { id: "helado", nombre: "Helado" },
  { id: "pan", nombre: "Pan" },
  { id: "pizza", nombre: "Pizza" },
  { id: "comida", nombre: "Comida" },
  { id: "cafe", nombre: "Café" },
  { id: "ropa", nombre: "Ropa" },
  { id: "belleza", nombre: "Belleza" },
  { id: "peluqueria", nombre: "Peluquería" },
  { id: "joyas", nombre: "Joyas" },
  { id: "flor", nombre: "Flores" },
  { id: "planta", nombre: "Plantas" },
  { id: "mascotas", nombre: "Mascotas" },
  { id: "musica", nombre: "Música" },
  { id: "deporte", nombre: "Deporte" },
  { id: "tecnologia", nombre: "Tecnología" },
  { id: "videojuegos", nombre: "Videojuegos" },
  { id: "arte", nombre: "Arte" },
  { id: "fotos", nombre: "Fotos" },
  { id: "libros", nombre: "Libros" },
  { id: "viajes", nombre: "Viajes" },
  { id: "tienda", nombre: "Tienda" },
  { id: "corazon", nombre: "Corazón" },
] as const;

export type EstiloLogo = (typeof estilosLogo)[number]["id"];
export type PlantillaLogo = (typeof plantillasLogo)[number]["id"];
export type IconoLogo = (typeof iconosLogo)[number]["id"];

export type ConfigLogo = {
  nombre: string;
  estilo: EstiloLogo;
  color1: string;
  color2: string;
  icono: IconoLogo;
  plantilla: PlantillaLogo;
};

const colorValido = /^#[0-9a-fA-F]{6}$/;

// Revisa que un logo solo use opciones que existen (se usa en el servidor antes de guardar).
export function limpiarLogo(c: ConfigLogo): ConfigLogo | null {
  const nombre = String(c?.nombre ?? "").trim().slice(0, 40);
  if (!nombre) return null;
  if (!estilosLogo.some((e) => e.id === c.estilo)) return null;
  if (!plantillasLogo.some((p) => p.id === c.plantilla)) return null;
  if (!iconosLogo.some((i) => i.id === c.icono)) return null;
  if (!colorValido.test(c.color1) || !colorValido.test(c.color2)) return null;
  return { nombre, estilo: c.estilo, color1: c.color1, color2: c.color2, icono: c.icono, plantilla: c.plantilla };
}
