// Las opciones del creador de logos de Disco.
// Aquí solo van los nombres; los dibujos están en src/components/logo.tsx.

export const estilosLogo = [
  { id: "divertido", nombre: "Divertido 🎉" },
  { id: "elegante", nombre: "Elegante ✨" },
  { id: "minimalista", nombre: "Minimalista ◻️" },
  { id: "moderno", nombre: "Moderno ⚡" },
  { id: "fiesta", nombre: "Fiesta 🎊" },
  { id: "profesional", nombre: "Profesional 💼" },
  { id: "lujo", nombre: "Lujo 👑" },
  { id: "retro", nombre: "Retro 📼" },
  { id: "tierno", nombre: "Tierno 🧸" },
  { id: "urbano", nombre: "Urbano 🛹" },
  { id: "natural", nombre: "Natural 🌿" },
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
  // Fiesta
  ["#FF006E", "#FFFFFF"],
  ["#8338EC", "#FFBE0B"],
  ["#3A86FF", "#FFBE0B"],
  ["#FB5607", "#FFFFFF"],
  ["#06D6A0", "#073B4C"],
  ["#FFD166", "#EF476F"],
  // Profesional
  ["#0F172A", "#E2E8F0"],
  ["#1E3A8A", "#FFFFFF"],
  ["#F8FAFC", "#0F172A"],
  ["#14532D", "#FDE68A"],
  // Lujo
  ["#000000", "#D4AF37"],
  ["#4A0E2E", "#F2D0A4"],
  // Retro
  ["#F1E3D3", "#5C4033"],
  ["#E76F51", "#264653"],
  ["#2A9D8F", "#FFFFFF"],
  // Tierno y pastel
  ["#CDB4DB", "#5A189A"],
  ["#BDE0FE", "#023E8A"],
  ["#FFAFCC", "#7B2CBF"],
  ["#FF4D6D", "#FFF0F3"],
  // Natural
  ["#CCD5AE", "#3A5A40"],
  ["#DDB892", "#3E2723"],
  ["#FEFAE0", "#606C38"],
  // Urbano
  ["#212529", "#39FF14"],
  ["#FFE600", "#000000"],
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
      { id: "chupeta", nombre: "Chupeta", pistas: ["chupeta", "bombón", "colombina"] },
      { id: "cholado", nombre: "Cholado", pistas: ["cholado", "salpicón", "copa", "yogur"] },
      { id: "leche", nombre: "Malteada", pistas: ["malteada", "leche", "lácteo", "kumis"] },
      { id: "huevo", nombre: "Huevos", pistas: ["huevo", "desayuno"] },
      { id: "verduras", nombre: "Verduras", pistas: ["verdura", "zanahoria", "mercado", "huerta"] },
      { id: "citricos", nombre: "Cítricos", pistas: ["limón", "naranja", "cítrico", "mandarina"] },
      { id: "uvas", nombre: "Uvas", pistas: ["uva", "mora"] },
      { id: "banano", nombre: "Banano", pistas: ["banano", "plátano", "patacón"] },
      { id: "pollo", nombre: "Pollo", pistas: ["pollo", "alitas", "broaster"] },
      { id: "carne", nombre: "Carne", pistas: ["carne", "asado", "parrilla", "chorizo"] },
      { id: "mariscos", nombre: "Mariscos", pistas: ["marisco", "camarón", "ceviche"] },
      { id: "olla", nombre: "Olla", pistas: ["olla", "casera", "sancocho", "ajiaco"] },
      { id: "chef", nombre: "Chef", pistas: ["chef", "cocinero", "catering", "banquete"] },
    ],
  },
  {
    id: "moda",
    nombre: "Moda y belleza 💅",
    estilo: "elegante",
    paletas: [2, 3, 11, 12, 13, 26, 27, 33],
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
      { id: "perfume", nombre: "Perfume", pistas: ["perfume", "fragancia", "loción", "aroma"] },
      { id: "diamante", nombre: "Diamante", pistas: ["diamante", "lujo", "premium"] },
      { id: "mochila", nombre: "Mochila", pistas: ["mochila", "maleta", "morral"] },
      { id: "etiqueta", nombre: "Etiqueta", pistas: ["etiqueta", "descuento", "promo", "outlet"] },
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
      { id: "lampara", nombre: "Lámpara", pistas: ["lámpara", "luz", "iluminación"] },
      { id: "cama", nombre: "Cama", pistas: ["cama", "cojín", "sábana", "almohada"] },
      { id: "bano", nombre: "Baño", pistas: ["baño", "jabón", "aseo", "limpieza"] },
      { id: "llave", nombre: "Llave", pistas: ["llave", "cerrajer", "arriendo"] },
      { id: "conejo", nombre: "Conejo", pistas: ["conejo", "hámster"] },
      { id: "tortuga", nombre: "Tortuga", pistas: ["tortuga", "reptil"] },
      { id: "hueso", nombre: "Hueso", pistas: ["hueso", "snack para perro", "veterinari"] },
      { id: "trebol", nombre: "Trébol", pistas: ["trébol", "suerte"] },
    ],
  },
  {
    id: "arte",
    nombre: "Arte y música 🎵",
    estilo: "divertido",
    paletas: [10, 11, 4, 14, 0, 17, 29],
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
      { id: "pincel", nombre: "Pincel", pistas: ["pincel", "mural", "acuarela"] },
      { id: "piano", nombre: "Piano", pistas: ["piano", "teclado"] },
      { id: "tambor", nombre: "Tambor", pistas: ["tambor", "batería", "percusión"] },
      { id: "disco", nombre: "Disco", pistas: ["disco", "vinilo", "discoteca"] },
      { id: "radio", nombre: "Radio", pistas: ["radio", "emisora"] },
      { id: "teatro", nombre: "Teatro", pistas: ["teatro", "actuación", "show"] },
      { id: "cine", nombre: "Cine", pistas: ["película", "cortometraje", "cineasta"] },
      { id: "boletas", nombre: "Boletas", pistas: ["boleta", "entrada", "concierto"] },
    ],
  },
  {
    id: "tecnologia",
    nombre: "Tecnología y deporte ⚽",
    estilo: "moderno",
    paletas: [6, 14, 12, 13, 7, 38, 39, 22],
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
      { id: "robot", nombre: "Robot", pistas: ["robot", "robótica", "inteligencia artificial"] },
      { id: "chip", nombre: "Chip", pistas: ["chip", "electrónica", "hardware"] },
      { id: "ciencia", nombre: "Ciencia", pistas: ["ciencia", "química", "laboratorio", "experimento"] },
      { id: "microscopio", nombre: "Microscopio", pistas: ["microscopio", "biología"] },
      { id: "atomo", nombre: "Átomo", pistas: ["átomo", "física"] },
      { id: "diadema", nombre: "Diadema gamer", pistas: ["stream", "twitch", "esport"] },
      { id: "dados", nombre: "Dados", pistas: ["dado", "juego de mesa", "parqués"] },
      { id: "rompecabezas", nombre: "Rompecabezas", pistas: ["rompecabezas", "puzzle", "lego"] },
      { id: "medalla", nombre: "Medalla", pistas: ["medalla", "carrera", "maratón"] },
      { id: "diana", nombre: "Diana", pistas: ["diana", "meta", "objetivo", "tiro"] },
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
      { id: "pastilla", nombre: "Farmacia", pistas: ["farmacia", "droguería", "vitamina", "pastilla"] },
      { id: "pulso", nombre: "Pulso", pistas: ["pulso", "cardio", "entrenador"] },
      { id: "cuidado", nombre: "Cuidado", pistas: ["cuidar", "voluntari", "fundación", "donación"] },
    ],
  },
  {
    id: "fiestas",
    nombre: "Fiestas y negocios 🎊",
    estilo: "fiesta",
    paletas: [16, 17, 18, 19, 22, 23, 26],
    iconos: [
      { id: "fiesta", nombre: "Fiesta", pistas: ["fiesta", "evento", "decoración de fiesta", "piñata", "celebración"] },
      { id: "megafono", nombre: "Megáfono", pistas: ["publicidad", "marketing", "anuncio", "megáfono"] },
      { id: "maletin", nombre: "Maletín", pistas: ["empresa", "oficina", "profesional", "abogad"] },
      { id: "acuerdo", nombre: "Acuerdo", pistas: ["acuerdo", "socio", "alianza", "negociación"] },
      { id: "grafica", nombre: "Gráfica", pistas: ["finanzas", "inversión", "ahorro", "contabilidad"] },
      { id: "calculadora", nombre: "Calculadora", pistas: ["calculadora", "matemática", "cuentas"] },
      { id: "billetera", nombre: "Billetera", pistas: ["billetera", "dinero", "plata", "pago"] },
      { id: "carrito", nombre: "Carrito", pistas: ["carrito", "supermercado", "minimercado", "tienda online"] },
      { id: "paquete", nombre: "Paquete", pistas: ["paquete", "caja", "empaque", "mensajería"] },
      { id: "escudo", nombre: "Escudo", pistas: ["seguridad", "escudo", "protección"] },
      { id: "balanza", nombre: "Balanza", pistas: ["balanza", "justicia", "legal"] },
    ],
  },
  {
    id: "naturaleza",
    nombre: "Naturaleza y viajes 🏕️",
    estilo: "natural",
    paletas: [35, 36, 37, 25, 7, 28],
    iconos: [
      { id: "arbol", nombre: "Árbol", pistas: ["árbol", "bosque", "pino", "navidad"] },
      { id: "montana", nombre: "Montaña", pistas: ["montaña", "senderismo", "caminata", "aventura"] },
      { id: "carpa", nombre: "Carpa", pistas: ["camping", "carpa", "acampar"] },
      { id: "velero", nombre: "Velero", pistas: ["velero", "barco", "náutic"] },
      { id: "ancla", nombre: "Ancla", pistas: ["ancla", "marinero", "puerto"] },
      { id: "nube", nombre: "Nube", pistas: ["nube", "cielo"] },
      { id: "arcoiris", nombre: "Arcoíris", pistas: ["arcoíris", "colores", "diversidad"] },
      { id: "copo", nombre: "Copo de nieve", pistas: ["frío", "nieve", "congelad", "invierno"] },
      { id: "fuego", nombre: "Fuego", pistas: ["fuego", "picante", "hot", "ají"] },
      { id: "pluma", nombre: "Pluma", pistas: ["pluma", "poesía", "liviano"] },
      { id: "mapa", nombre: "Mapa", pistas: ["mapa", "guía", "ruta"] },
      { id: "mundo", nombre: "Mundo", pistas: ["mundo", "internacional", "idioma", "inglés"] },
      { id: "bus", nombre: "Bus", pistas: ["bus", "transporte", "excursión", "ruta escolar"] },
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
  // true = logo en 3D (con volumen y sombra). Si no está, es 2D.
  tresD?: boolean;
  // Solo el ícono (el dibujito) con volumen, aparte del logo completo.
  iconoTresD?: boolean;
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
  return { nombre, estilo: c.estilo, color1: c.color1, color2: c.color2, icono: c.icono, plantilla: c.plantilla, tresD: c.tresD === true, iconoTresD: c.iconoTresD === true };
}

function sinTildes(t: string) {
  return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function alAzar<T>(lista: readonly T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

// De qué categoría es un emprendimiento (comida, moda, hogar, arte, tecnología, servicios, fiestas o naturaleza).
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
  [["neon", "fosforescent"], ["#212529", "#39FF14"]],
  [["pastel"], ["#CDB4DB", "#5A189A"]],
  [["turques", "aguamarina"], ["#2A9D8F", "#FFFFFF"]],
  [["vino", "burdeos", "granate"], ["#4A0E2E", "#F2D0A4"]],
  [["azul oscuro", "navy", "marino"], ["#1E3A8A", "#FFFFFF"]],
];
const estilosPorPalabra: [string[], EstiloLogo][] = [
  [["fiest", "party", "rumba", "celebr", "festiv"], "fiesta"],
  [["profesional", "serio", "empresa", "corporat", "formal"], "profesional"],
  [["lujo", "lujos", "premium", "exclusiv", "dorad"], "lujo"],
  [["retro", "vintage", "antigu", "clasic"], "retro"],
  [["tiern", "cute", "kawaii", "dulcecit"], "tierno"],
  [["urban", "calle", "street", "skate", "rap", "graffiti"], "urbano"],
  [["natural", "organic", "ecologic", "artesanal", "rustic"], "natural"],
  [["elegant", "fino", "sofistic"], "elegante"],
  [["minimal", "simple", "sencill", "limpi"], "minimalista"],
  [["modern", "futur", "tecno"], "moderno"],
  [["divertid", "alegre", "colorid", "juvenil"], "divertido"],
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
