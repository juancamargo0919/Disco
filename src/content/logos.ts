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
  ["#FFD6E0", "#C2185B"],
  ["#F5E6CC", "#8A5A2B"],
  ["#FF7A59", "#2C2C2C"],
  ["#E63946", "#FFFFFF"],
  ["#2F80ED", "#FFFFFF"],
  ["#A8DADC", "#1D3557"],
  ["#1D9E75", "#04342C"],
  ["#B7E4C7", "#2D6A4F"],
  ["#7F77DD", "#FFFFFF"],
  ["#E0C3FC", "#4A1D7A"],
  ["#111111", "#FFC93C"],
  ["#111111", "#FFFFFF"],
  ["#0B1F4D", "#5CE1E6"],
  ["#FFFFFF", "#111111"],
];

// Íconos agrupados por categoría. Las "pistas" ayudan a "Créalo por mí" a escoger.
export const categoriasLogo = [
  {
    id: "comida",
    nombre: "Comida 🍰",
    estilo: "divertido",
    paletas: [0, 1, 2, 3, 4],
    iconos: [
      { id: "pastel", nombre: "Pastel", pistas: ["pastel", "torta", "cumple", "reposter"] },
      { id: "postre", nombre: "Postre", pistas: ["postre", "cheesecake", "brownie"] },
      { id: "helado", nombre: "Helado", pistas: ["helado", "paleta", "nieve"] },
      { id: "galleta", nombre: "Galleta", pistas: ["galleta", "cookie"] },
      { id: "dona", nombre: "Dona", pistas: ["dona", "donut"] },
      { id: "dulces", nombre: "Dulces", pistas: ["dulce", "chuche", "caramelo", "golosina", "chocolate"] },
      { id: "pan", nombre: "Pan", pistas: ["pan", "panader", "croissant", "arepa"] },
      { id: "pizza", nombre: "Pizza", pistas: ["pizza"] },
      { id: "sandwich", nombre: "Sándwich", pistas: ["sandwich", "sánduche", "hamburguesa", "perro"] },
      { id: "comida", nombre: "Comida", pistas: ["comida", "almuerzo", "restaurante", "cocina", "empanada"] },
      { id: "sopa", nombre: "Sopa", pistas: ["sopa", "caldo"] },
      { id: "ensalada", nombre: "Ensalada", pistas: ["ensalada", "saludable", "fit", "vegan"] },
      { id: "fruta", nombre: "Fruta", pistas: ["fruta", "jugo", "manzana"] },
      { id: "cereza", nombre: "Cereza", pistas: ["cereza", "fresa"] },
      { id: "cafe", nombre: "Café", pistas: ["café", "chocolate caliente", "aromática"] },
      { id: "bebidas", nombre: "Bebidas", pistas: ["bebida", "limonada", "batido", "smoothie", "soda"] },
      { id: "crispetas", nombre: "Crispetas", pistas: ["crispeta", "palomita", "snack", "cine"] },
    ],
  },
  {
    id: "moda",
    nombre: "Moda y belleza 💅",
    estilo: "elegante",
    paletas: [2, 3, 11, 12, 13],
    iconos: [
      { id: "ropa", nombre: "Ropa", pistas: ["ropa", "camiseta", "moda", "buzo", "estampad"] },
      { id: "zapatos", nombre: "Zapatos", pistas: ["zapato", "tenis", "calzado"] },
      { id: "bolsos", nombre: "Bolsos", pistas: ["bolso", "cartera", "tienda de ropa"] },
      { id: "joyas", nombre: "Joyas", pistas: ["joya", "manilla", "pulsera", "arete", "collar", "bisuter"] },
      { id: "corona", nombre: "Corona", pistas: ["corona", "reina", "rey", "princesa"] },
      { id: "lazo", nombre: "Lazo", pistas: ["lazo", "moño", "accesorio", "regalo"] },
      { id: "gafas", nombre: "Gafas", pistas: ["gafa", "lente"] },
      { id: "relojes", nombre: "Relojes", pistas: ["reloj"] },
      { id: "belleza", nombre: "Belleza", pistas: ["belleza", "uñas", "maquillaje", "spa", "skincare"] },
      { id: "brocha", nombre: "Brocha", pistas: ["brocha", "pestaña", "cejas"] },
      { id: "peluqueria", nombre: "Peluquería", pistas: ["pelo", "peluquer", "barber", "corte"] },
    ],
  },
  {
    id: "hogar",
    nombre: "Hogar y mascotas 🐶",
    estilo: "minimalista",
    paletas: [8, 9, 3, 7, 15],
    iconos: [
      { id: "mascotas", nombre: "Mascotas", pistas: ["mascota", "huella"] },
      { id: "perro", nombre: "Perro", pistas: ["perro", "canino"] },
      { id: "gato", nombre: "Gato", pistas: ["gato", "felino"] },
      { id: "pez", nombre: "Pez", pistas: ["pez", "acuario", "pesca"] },
      { id: "pajaro", nombre: "Pájaro", pistas: ["pájaro", "ave"] },
      { id: "flor", nombre: "Flores", pistas: ["flor", "ramo", "floristería"] },
      { id: "planta", nombre: "Plantas", pistas: ["planta", "jardín", "suculenta", "matera"] },
      { id: "hoja", nombre: "Hoja", pistas: ["natural", "orgánico", "ecológico", "hoja", "reciclaje"] },
      { id: "hogar", nombre: "Hogar", pistas: ["hogar", "casa", "decoración", "vela"] },
      { id: "muebles", nombre: "Muebles", pistas: ["mueble", "sofá"] },
      { id: "concha", nombre: "Concha", pistas: ["playa", "mar", "concha"] },
    ],
  },
  {
    id: "arte",
    nombre: "Arte y música 🎵",
    estilo: "divertido",
    paletas: [10, 11, 4, 14, 0],
    iconos: [
      { id: "arte", nombre: "Arte", pistas: ["arte", "pintura", "cuadro", "manualidad"] },
      { id: "diseno", nombre: "Diseño", pistas: ["diseño", "gráfico", "logo"] },
      { id: "lapiz", nombre: "Lápiz", pistas: ["dibujo", "ilustración", "lápiz", "papelería"] },
      { id: "musica", nombre: "Música", pistas: ["música", "canción", "dj"] },
      { id: "guitarra", nombre: "Guitarra", pistas: ["guitarra", "banda", "instrumento"] },
      { id: "audifonos", nombre: "Audífonos", pistas: ["audífono", "podcast"] },
      { id: "microfono", nombre: "Micrófono", pistas: ["micrófono", "canto", "karaoke"] },
      { id: "fotos", nombre: "Fotos", pistas: ["foto", "cámara"] },
      { id: "video", nombre: "Video", pistas: ["video", "película", "youtube", "tiktok", "contenido"] },
      { id: "libros", nombre: "Libros", pistas: ["libro", "lectura", "cuento", "escrit"] },
    ],
  },
  {
    id: "tecnologia",
    nombre: "Tecnología y deporte ⚽",
    estilo: "moderno",
    paletas: [6, 14, 12, 13, 7],
    iconos: [
      { id: "tecnologia", nombre: "Computador", pistas: ["computador", "tecnolog", "laptop", "software"] },
      { id: "celular", nombre: "Celular", pistas: ["celular", "app", "móvil", "funda", "carcasa"] },
      { id: "codigo", nombre: "Código", pistas: ["código", "programa", "página web", "web"] },
      { id: "videojuegos", nombre: "Videojuegos", pistas: ["videojuego", "gamer", "juego", "consola"] },
      { id: "cohete", nombre: "Cohete", pistas: ["cohete", "startup", "innovación"] },
      { id: "rayo", nombre: "Rayo", pistas: ["energía", "rápido", "rayo", "eléctric"] },
      { id: "deporte", nombre: "Pesas", pistas: ["gym", "gimnasio", "pesas", "entrenamiento", "fitness"] },
      { id: "bici", nombre: "Bicicleta", pistas: ["bici", "ciclismo"] },
      { id: "balon", nombre: "Balón", pistas: ["balón", "fútbol", "voleibol", "deporte", "básquet"] },
      { id: "trofeo", nombre: "Trofeo", pistas: ["trofeo", "campeón", "torneo"] },
    ],
  },
  {
    id: "servicios",
    nombre: "Servicios y más 🛠️",
    estilo: "moderno",
    paletas: [0, 5, 6, 10, 15],
    iconos: [
      { id: "tienda", nombre: "Tienda", pistas: ["tienda", "negocio", "venta", "emprendimiento"] },
      { id: "envios", nombre: "Envíos", pistas: ["envío", "domicilio", "entrega"] },
      { id: "regalo", nombre: "Regalo", pistas: ["regalo", "detalle", "ancheta", "sorpresa"] },
      { id: "clases", nombre: "Clases", pistas: ["clase", "tutor", "curso", "enseñ", "profe"] },
      { id: "ideas", nombre: "Idea", pistas: ["idea", "asesor", "consultor"] },
      { id: "arreglos", nombre: "Arreglos", pistas: ["arreglo", "reparación", "taller"] },
      { id: "herramientas", nombre: "Herramientas", pistas: ["construcción", "carpinter", "herramienta"] },
      { id: "autos", nombre: "Autos", pistas: ["carro", "auto", "lavado", "moto"] },
      { id: "viajes", nombre: "Viajes", pistas: ["viaje", "turismo", "tour"] },
      { id: "salud", nombre: "Salud", pistas: ["salud", "médic", "enfermer", "bienestar"] },
      { id: "bebe", nombre: "Bebé", pistas: ["bebé", "niño", "infantil"] },
      { id: "corazon", nombre: "Corazón", pistas: ["amor", "corazón", "cuidado"] },
      { id: "estrella", nombre: "Estrella", pistas: ["estrella", "brillo"] },
      { id: "sonrisa", nombre: "Sonrisa", pistas: ["feliz", "sonrisa", "alegr"] },
      { id: "sol", nombre: "Sol", pistas: ["sol", "verano"] },
      { id: "luna", nombre: "Luna", pistas: ["luna", "noche"] },
    ],
  },
] as const;

type CategoriaLogo = {
  id: string;
  nombre: string;
  estilo: EstiloLogo;
  paletas: readonly number[];
  iconos: readonly { id: IconoLogo; nombre: string; pistas: readonly string[] }[];
};

// La misma lista, con un tipo más simple para recorrerla.
export const categorias: readonly CategoriaLogo[] = categoriasLogo;
export const iconosLogo = categorias.flatMap((c) => c.iconos);

export type EstiloLogo = (typeof estilosLogo)[number]["id"];
export type PlantillaLogo = (typeof plantillasLogo)[number]["id"];
export type IconoLogo = (typeof categoriasLogo)[number]["iconos"][number]["id"];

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

function sinTildes(t: string) {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function alAzar<T>(lista: readonly T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

// De qué categoría es un emprendimiento (comida, moda, hogar, arte, tecnología o servicios).
export function detectarCategoria(nombre: string, tipo: string): string {
  const texto = sinTildes(`${tipo} ${nombre}`);
  const palabras = texto.split(/[^a-z0-9]+/).filter(Boolean);
  const coincide = (pista: string) => {
    const p = sinTildes(pista);
    if (p.includes(" ")) return texto.includes(p);
    return palabras.some((w) => (p.length <= 3 ? w === p : w.startsWith(p)));
  };
  return categorias.find((c) => c.iconos.some((i) => i.pistas.some(coincide)))?.id ?? "servicios";
}

// "Créalo por mí": Disco lee de qué es el emprendimiento y escoge ícono, colores y estilo.
// Cada vez que se toca da una propuesta un poco distinta.
export function sugerirLogo(nombre: string, tipo: string): Omit<ConfigLogo, "plantilla"> {
  const texto = sinTildes(`${tipo} ${nombre}`);
  const palabras = texto.split(/[^a-z0-9]+/).filter(Boolean);
  // Las pistas cortas tienen que ser la palabra completa ("pan" no debe encontrar "pantalón").
  const coincide = (pista: string) => {
    const p = sinTildes(pista);
    if (p.includes(" ")) return texto.includes(p);
    return palabras.some((w) => (p.length <= 3 ? w === p : w.startsWith(p)));
  };
  const encontrados = categorias.flatMap((c) =>
    c.iconos
      .filter((i) => i.pistas.some(coincide))
      .map((i) => ({ categoria: c, icono: i })),
  );
  const eleccion = encontrados.length
    ? alAzar(encontrados)
    : { categoria: categorias[5], icono: alAzar(categorias[5].iconos.slice(0, 5)) };
  const [color1, color2] = paletasLogo[alAzar(eleccion.categoria.paletas)];
  const estilo: EstiloLogo =
    Math.random() < 0.7 ? eleccion.categoria.estilo : alAzar(estilosLogo).id;
  return { nombre, estilo, color1, color2, icono: eleccion.icono.id };
}

// Una de las 3 ideas que el cliente le cuenta al socio de marketing, ya convertida en logo.
export type IdeaLogo = Omit<ConfigLogo, "nombre"> & { idea: string };

// Lo que el socio de marketing le pide al creador de logos.
export type PedidoLogo = Partial<Pick<ConfigLogo, "estilo" | "color1" | "color2" | "icono" | "plantilla">> & {
  ideas?: IdeaLogo[];
};

// Palabras de color → pareja de colores (fondo, letras).
const coloresPorPalabra: [string[], [string, string]][] = [
  [["rosad", "rosa", "fucsia"], ["#FFD6E0", "#C2185B"]],
  [["roj"], ["#E63946", "#FFFFFF"]],
  [["azul", "celeste"], ["#2F80ED", "#FFFFFF"]],
  [["verde"], ["#B7E4C7", "#2D6A4F"]],
  [["morad", "lila", "violeta"], ["#E0C3FC", "#4A1D7A"]],
  [["amarill", "dorad", "oro"], ["#FFC93C", "#0B1F4D"]],
  [["naranj"], ["#FF7A59", "#2C2C2C"]],
  [["cafe", "marron", "chocolate"], ["#F5E6CC", "#8A5A2B"]],
  [["negr", "oscur"], ["#111111", "#FFC93C"]],
  [["blanc"], ["#FFFFFF", "#111111"]],
];
const estilosPorPalabra: [string[], EstiloLogo][] = [
  [["elegant", "fino", "lujo", "clasic"], "elegante"],
  [["minimal", "simple", "sencill", "limpi"], "minimalista"],
  [["modern", "futur", "tecno"], "moderno"],
  [["divertid", "alegre", "colorid", "tierno", "juvenil"], "divertido"],
];

// Convierte una idea dicha con palabras ("una galleta rosada y elegante") en un logo.
export function ideaALogo(idea: string, tipo: string, plantilla: PlantillaLogo): IdeaLogo {
  const t = sinTildes(idea);
  const base = sugerirLogo("", `${idea} ${tipo}`);
  const conIdea = sugerirLogo("", idea);
  const icono = categorias.some((c) => c.iconos.some((i) => i.pistas.some((p) => t.includes(sinTildes(p)))))
    ? conIdea.icono
    : base.icono;
  const colores = coloresPorPalabra.find(([ps]) => ps.some((p) => t.includes(p)))?.[1];
  const estilo = estilosPorPalabra.find(([ps]) => ps.some((p) => t.includes(p)))?.[1] ?? base.estilo;
  return {
    idea: idea.trim().slice(0, 60),
    estilo,
    color1: colores?.[0] ?? base.color1,
    color2: colores?.[1] ?? base.color2,
    icono,
    plantilla,
  };
}
export const eventoArmarLogo = "disco:armar-logo";
export const guardadoArmarLogo = "disco-armar-logo";
