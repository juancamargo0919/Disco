"use client";

import type { ReactNode, Ref } from "react";
import {
  Apple,
  Baby,
  BookOpen,
  Bike,
  Bird,
  Brush,
  Cake,
  CakeSlice,
  Camera,
  Candy,
  Car,
  Cat,
  Cherry,
  Clapperboard,
  Code,
  Coffee,
  Cookie,
  Croissant,
  Crown,
  CupSoda,
  Dog,
  Donut,
  Dumbbell,
  Fish,
  Flower2,
  Footprints,
  Gamepad2,
  Gem,
  Gift,
  Glasses,
  GraduationCap,
  Guitar,
  Hammer,
  Headphones,
  Heart,
  House,
  IceCreamCone,
  Laptop,
  Leaf,
  Lightbulb,
  Mic,
  Moon,
  Music,
  Palette,
  PawPrint,
  PenTool,
  Pencil,
  Pizza,
  Plane,
  Popcorn,
  Ribbon,
  Rocket,
  Salad,
  Sandwich,
  Scissors,
  Shell,
  Shirt,
  ShoppingBag,
  Smartphone,
  Smile,
  Sofa,
  Soup,
  Sparkles,
  Sprout,
  Star,
  Stethoscope,
  Store,
  Sun,
  Trophy,
  Truck,
  Utensils,
  Volleyball,
  Watch,
  Wrench,
  Zap,
  Activity,
  Anchor,
  Atom,
  Backpack,
  Banana,
  Bath,
  Bed,
  Beef,
  Bone,
  Bot,
  Briefcase,
  Bus,
  Calculator,
  ChartLine,
  ChefHat,
  Citrus,
  Cloud,
  Clover,
  CookingPot,
  Cpu,
  Diamond,
  Dice5,
  Disc3,
  Drama,
  Drum,
  Drumstick,
  Egg,
  Carrot,
  Feather,
  Film,
  Flame,
  FlaskConical,
  Globe,
  Grape,
  HandHeart,
  Handshake,
  Headset,
  IceCreamBowl,
  Key,
  Lamp,
  Lollipop,
  Map as Mapa,
  Medal,
  Megaphone,
  Microscope,
  Milk,
  Mountain,
  Package,
  Paintbrush,
  PartyPopper,
  Piano,
  Pill,
  Puzzle,
  Rabbit,
  Radio,
  Rainbow,
  Sailboat,
  Scale,
  Shield,
  ShoppingCart,
  Shrimp,
  Snowflake,
  SprayCan,
  Tag,
  Target,
  Tent,
  Ticket,
  TreePine,
  Turtle,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { ConfigLogo, EstiloLogo, IconoLogo } from "@/content/logos";

export const dibujosIconos: Record<IconoLogo, LucideIcon> = {
  pastel: Cake,
  postre: CakeSlice,
  helado: IceCreamCone,
  galleta: Cookie,
  dona: Donut,
  dulces: Candy,
  pan: Croissant,
  pizza: Pizza,
  sandwich: Sandwich,
  comida: Utensils,
  sopa: Soup,
  ensalada: Salad,
  fruta: Apple,
  cereza: Cherry,
  cafe: Coffee,
  bebidas: CupSoda,
  crispetas: Popcorn,
  ropa: Shirt,
  zapatos: Footprints,
  bolsos: ShoppingBag,
  joyas: Gem,
  corona: Crown,
  lazo: Ribbon,
  gafas: Glasses,
  relojes: Watch,
  belleza: Sparkles,
  brocha: Brush,
  peluqueria: Scissors,
  mascotas: PawPrint,
  perro: Dog,
  gato: Cat,
  pez: Fish,
  pajaro: Bird,
  flor: Flower2,
  planta: Sprout,
  hoja: Leaf,
  hogar: House,
  muebles: Sofa,
  concha: Shell,
  arte: Palette,
  diseno: PenTool,
  lapiz: Pencil,
  musica: Music,
  guitarra: Guitar,
  audifonos: Headphones,
  microfono: Mic,
  fotos: Camera,
  video: Clapperboard,
  libros: BookOpen,
  tecnologia: Laptop,
  celular: Smartphone,
  codigo: Code,
  videojuegos: Gamepad2,
  cohete: Rocket,
  rayo: Zap,
  deporte: Dumbbell,
  bici: Bike,
  balon: Volleyball,
  trofeo: Trophy,
  tienda: Store,
  envios: Truck,
  regalo: Gift,
  clases: GraduationCap,
  ideas: Lightbulb,
  arreglos: Wrench,
  herramientas: Hammer,
  autos: Car,
  viajes: Plane,
  salud: Stethoscope,
  bebe: Baby,
  corazon: Heart,
  estrella: Star,
  sonrisa: Smile,
  sol: Sun,
  luna: Moon,
  chupeta: Lollipop,
  cholado: IceCreamBowl,
  leche: Milk,
  huevo: Egg,
  verduras: Carrot,
  citricos: Citrus,
  uvas: Grape,
  banano: Banana,
  pollo: Drumstick,
  carne: Beef,
  mariscos: Shrimp,
  olla: CookingPot,
  chef: ChefHat,
  perfume: SprayCan,
  diamante: Diamond,
  mochila: Backpack,
  etiqueta: Tag,
  lampara: Lamp,
  cama: Bed,
  bano: Bath,
  llave: Key,
  conejo: Rabbit,
  tortuga: Turtle,
  hueso: Bone,
  trebol: Clover,
  pincel: Paintbrush,
  piano: Piano,
  tambor: Drum,
  disco: Disc3,
  radio: Radio,
  teatro: Drama,
  cine: Film,
  boletas: Ticket,
  robot: Bot,
  chip: Cpu,
  ciencia: FlaskConical,
  microscopio: Microscope,
  atomo: Atom,
  diadema: Headset,
  dados: Dice5,
  rompecabezas: Puzzle,
  medalla: Medal,
  diana: Target,
  pastilla: Pill,
  pulso: Activity,
  cuidado: HandHeart,
  fiesta: PartyPopper,
  megafono: Megaphone,
  maletin: Briefcase,
  acuerdo: Handshake,
  grafica: ChartLine,
  calculadora: Calculator,
  billetera: Wallet,
  carrito: ShoppingCart,
  paquete: Package,
  escudo: Shield,
  balanza: Scale,
  arbol: TreePine,
  montana: Mountain,
  carpa: Tent,
  velero: Sailboat,
  ancla: Anchor,
  nube: Cloud,
  arcoiris: Rainbow,
  copo: Snowflake,
  fuego: Flame,
  pluma: Feather,
  mapa: Mapa,
  mundo: Globe,
  bus: Bus,
};

// Cada estilo cambia la letra y las formas.
// Usamos letras que ya vienen en los computadores para que el logo descargado se vea igual.
export const estilos: Record<
  EstiloLogo,
  {
    letra: string;
    grosor: number;
    cursiva: boolean;
    espacio: number;
    mayusculas?: boolean;
    minusculas?: boolean;
    redondez: number;
    trazo: number;
    relleno: boolean;
  }
> = {
  divertido: {
    letra: "'Trebuchet MS', 'Chalkboard SE', 'Comic Sans MS', sans-serif",
    grosor: 800,
    cursiva: false,
    espacio: 0,
    redondez: 0.32,
    trazo: 2.5,
    relleno: true,
  },
  elegante: {
    letra: "Didot, 'Bodoni 72', Georgia, 'Times New Roman', serif",
    grosor: 400,
    cursiva: true,
    espacio: 1,
    redondez: 0.5,
    trazo: 1.25,
    relleno: true,
  },
  minimalista: {
    letra: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    grosor: 300,
    cursiva: false,
    espacio: 6,
    minusculas: true,
    redondez: 0,
    trazo: 1.5,
    relleno: false,
  },
  moderno: {
    letra: "'Avenir Next', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    grosor: 800,
    cursiva: false,
    espacio: 3,
    mayusculas: true,
    redondez: 0.18,
    trazo: 2,
    relleno: true,
  },
  fiesta: {
    letra: "'Marker Felt', 'Chalkboard SE', 'Comic Sans MS', cursive",
    grosor: 800,
    cursiva: false,
    espacio: 1,
    redondez: 0.5,
    trazo: 2.5,
    relleno: true,
  },
  profesional: {
    letra: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
    grosor: 600,
    cursiva: false,
    espacio: 1,
    redondez: 0.08,
    trazo: 1.75,
    relleno: true,
  },
  lujo: {
    letra: "Copperplate, 'Bodoni 72', Didot, Georgia, serif",
    grosor: 400,
    cursiva: false,
    espacio: 5,
    mayusculas: true,
    redondez: 0.5,
    trazo: 1.25,
    relleno: true,
  },
  retro: {
    letra: "'Cooper Black', 'American Typewriter', Rockwell, Georgia, serif",
    grosor: 800,
    cursiva: false,
    espacio: 0,
    redondez: 0.4,
    trazo: 2.25,
    relleno: true,
  },
  tierno: {
    letra: "'Chalkboard SE', 'Comic Sans MS', 'Trebuchet MS', sans-serif",
    grosor: 700,
    cursiva: false,
    espacio: 0,
    minusculas: true,
    redondez: 0.5,
    trazo: 2.25,
    relleno: true,
  },
  urbano: {
    letra: "Impact, 'Arial Black', 'Helvetica Neue', sans-serif",
    grosor: 900,
    cursiva: false,
    espacio: 2,
    mayusculas: true,
    redondez: 0,
    trazo: 2.75,
    relleno: true,
  },
  natural: {
    letra: "Optima, 'Gill Sans', Candara, 'Trebuchet MS', sans-serif",
    grosor: 500,
    cursiva: false,
    espacio: 2,
    redondez: 0.45,
    trazo: 1.5,
    relleno: true,
  },
};

// Adornos de cada estilo alrededor del sello (confeti, rayos, puntos…).
function AdornoSello({
  estilo,
  c1,
  c2,
}: {
  estilo: EstiloLogo;
  c1: string;
  c2: string;
}) {
  const vueltas = (n: number) =>
    Array.from({ length: n }, (_, i) => (i * 2 * Math.PI) / n);
  if (estilo === "divertido")
    return (
      <circle
        cx="200"
        cy="200"
        r="168"
        fill="none"
        stroke={c2}
        strokeWidth="8"
        strokeDasharray="20 14"
        strokeLinecap="round"
      />
    );
  if (estilo === "elegante")
    return (
      <>
        <circle
          cx="200"
          cy="200"
          r="172"
          fill="none"
          stroke={c2}
          strokeWidth="2"
        />
        <circle
          cx="200"
          cy="200"
          r="164"
          fill="none"
          stroke={c2}
          strokeWidth="1"
        />
      </>
    );
  if (estilo === "moderno")
    return (
      <circle
        cx="200"
        cy="200"
        r="166"
        fill="none"
        stroke={c2}
        strokeWidth="14"
      />
    );
  if (estilo === "fiesta")
    return (
      <>
        {vueltas(18).map((a, i) =>
          i % 3 === 0 ? (
            <circle
              key={i}
              cx={200 + 168 * Math.cos(a)}
              cy={200 + 168 * Math.sin(a)}
              r="7"
              fill={c2}
            />
          ) : (
            <rect
              key={i}
              x={194 + 168 * Math.cos(a)}
              y={196 + 168 * Math.sin(a)}
              width="12"
              height="8"
              rx="2"
              fill={c2}
              opacity={i % 3 === 1 ? 1 : 0.6}
              transform={`rotate(${(a * 180) / Math.PI + 30} ${200 + 168 * Math.cos(a)} ${200 + 168 * Math.sin(a)})`}
            />
          ),
        )}
      </>
    );
  if (estilo === "profesional")
    return (
      <>
        <circle
          cx="200"
          cy="200"
          r="170"
          fill="none"
          stroke={c2}
          strokeWidth="3"
        />
        <line
          x1="130"
          y1="248"
          x2="270"
          y2="248"
          stroke={c2}
          strokeWidth="2"
          opacity="0.6"
        />
      </>
    );
  if (estilo === "lujo")
    return (
      <>
        <circle
          cx="200"
          cy="200"
          r="174"
          fill="none"
          stroke={c2}
          strokeWidth="1.5"
        />
        <circle
          cx="200"
          cy="200"
          r="166"
          fill="none"
          stroke={c2}
          strokeWidth="4"
        />
        {[0, Math.PI].map((a, i) => (
          <rect
            key={i}
            x={194 + 166 * Math.cos(a + Math.PI / 2)}
            y={194 + 166 * Math.sin(a + Math.PI / 2)}
            width="12"
            height="12"
            fill={c1}
            stroke={c2}
            strokeWidth="2"
            transform={`rotate(45 ${200 + 166 * Math.cos(a + Math.PI / 2)} ${200 + 166 * Math.sin(a + Math.PI / 2)})`}
          />
        ))}
      </>
    );
  if (estilo === "retro")
    return (
      <>
        {vueltas(24).map((a, i) => (
          <line
            key={i}
            x1={200 + 158 * Math.cos(a)}
            y1={200 + 158 * Math.sin(a)}
            x2={200 + 180 * Math.cos(a)}
            y2={200 + 180 * Math.sin(a)}
            stroke={c2}
            strokeWidth="6"
            strokeLinecap="round"
          />
        ))}
      </>
    );
  if (estilo === "tierno")
    return (
      <>
        {vueltas(28).map((a, i) => (
          <circle
            key={i}
            cx={200 + 168 * Math.cos(a)}
            cy={200 + 168 * Math.sin(a)}
            r="5"
            fill={c2}
            opacity="0.7"
          />
        ))}
      </>
    );
  if (estilo === "urbano")
    return (
      <>
        <circle
          cx="200"
          cy="200"
          r="164"
          fill="none"
          stroke={c2}
          strokeWidth="18"
          strokeDasharray="60 18"
        />
      </>
    );
  if (estilo === "natural")
    return (
      <circle
        cx="200"
        cy="200"
        r="168"
        fill="none"
        stroke={c2}
        strokeWidth="3"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
    );
  return null;
}

// De los dos colores, el más oscuro: se usa para lo que va sobre fondo transparente.
export function luz(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
}

// Tamaño de letra para que el nombre quepa en el ancho disponible.
export function tamanoQueCabe(
  texto: string,
  base: number,
  ancho: number,
  espacio: number,
) {
  const largo = Math.max(texto.length, 1);
  const cabe = ancho / (largo * 0.62 + (largo * espacio) / base);
  return Math.max(14, Math.min(base, cabe));
}

// Efecto 3D: el logo sale "en relieve" con volumen, brillo y sombra.
// Es un filtro dentro del mismo dibujo, así que también sale al descargar el PNG.
function Filtro3D({ id, escala = 1 }: { id: string; escala?: number }) {
  const k = (n: number) => n * escala;
  return (
    <defs>
      <filter
        id={id}
        x="-15%"
        y="-15%"
        width="130%"
        height="140%"
        colorInterpolationFilters="sRGB"
      >
        <feColorMatrix
          in="SourceGraphic"
          type="matrix"
          values="0.55 0 0 0 0  0 0.55 0 0 0  0 0 0.55 0 0  0 0 0 1 0"
          result="oscuro"
        />
        <feOffset in="oscuro" dy={k(2)} result="c1" />
        <feOffset in="oscuro" dy={k(4)} result="c2" />
        <feOffset in="oscuro" dy={k(6)} result="c3" />
        <feOffset in="oscuro" dy={k(8)} result="c4" />
        <feGaussianBlur in="SourceAlpha" stdDeviation={k(9)} result="difuso" />
        <feOffset in="difuso" dy={k(16)} result="sombraMovida" />
        <feComponentTransfer in="sombraMovida" result="sombra">
          <feFuncA type="linear" slope="0.35" />
        </feComponentTransfer>
        <feGaussianBlur in="SourceAlpha" stdDeviation={k(3)} result="relieve" />
        <feSpecularLighting
          in="relieve"
          surfaceScale={k(4)}
          specularConstant="0.9"
          specularExponent="22"
          lightingColor="#FFFFFF"
          result="luzCruda"
        >
          <feDistantLight azimuth="235" elevation="45" />
        </feSpecularLighting>
        <feComposite
          in="luzCruda"
          in2="SourceAlpha"
          operator="in"
          result="luz"
        />
        <feMerge result="cuerpo">
          <feMergeNode in="sombra" />
          <feMergeNode in="c4" />
          <feMergeNode in="c3" />
          <feMergeNode in="c2" />
          <feMergeNode in="c1" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
        <feComposite
          in="luz"
          in2="cuerpo"
          operator="arithmetic"
          k1="0"
          k2="0.45"
          k3="1"
          k4="0"
        />
      </filter>
    </defs>
  );
}

export function LogoSvg({
  config,
  svgRef,
  className,
}: {
  config: ConfigLogo;
  svgRef?: Ref<SVGSVGElement>;
  className?: string;
}) {
  const e = estilos[config.estilo];
  const Icono = dibujosIconos[config.icono];
  const { color1, color2 } = config;
  const afuera = luz(color1) < luz(color2) ? color1 : color2;
  const tintaSello = e.relleno ? color2 : afuera;
  let nombre = config.nombre.trim() || "Mi marca";
  if (e.mayusculas) nombre = nombre.toUpperCase();
  if (e.minusculas) nombre = nombre.toLowerCase();
  const letra = {
    fontFamily: e.letra,
    fontWeight: e.grosor,
    fontStyle: e.cursiva ? "italic" : "normal",
    letterSpacing: e.espacio,
  } as const;
  // Si el logo es 3D, todo el dibujo va dentro del filtro de relieve.
  const idFiltro = `relieve-${config.plantilla}-${color1.slice(1)}${color2.slice(1)}`;
  const capa = (dibujo: ReactNode) =>
    config.tresD ? (
      <>
        <Filtro3D id={idFiltro} />
        <g filter={`url(#${idFiltro})`}>{dibujo}</g>
      </>
    ) : (
      dibujo
    );
  // Si solo el ícono es 3D, el dibujito lleva su propio relieve (más chico si el ícono es pequeño).
  const ico = (dibujo: ReactNode, tam: number) => {
    if (!config.iconoTresD) return dibujo;
    const id = `${idFiltro}-icono-${tam}`;
    return (
      <>
        <Filtro3D id={id} escala={tam / 160} />
        <g filter={`url(#${id})`}>{dibujo}</g>
      </>
    );
  };
  const comun = {
    ref: svgRef,
    xmlns: "http://www.w3.org/2000/svg",
    className,
    role: "img",
    "aria-label": `Logo de ${config.nombre}`,
  };

  if (config.plantilla === "sello") {
    const t = tamanoQueCabe(nombre, 40, 270, e.espacio);
    return (
      <svg viewBox="0 0 400 400" {...comun}>
        {capa(
          <>
            {e.relleno ? (
              <circle cx="200" cy="200" r="190" fill={color1} />
            ) : (
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke={afuera}
                strokeWidth="6"
              />
            )}
            {e.relleno && (
              <AdornoSello estilo={config.estilo} c1={color1} c2={color2} />
            )}
            {ico(
              <Icono
                x={140}
                y={78}
                size={120}
                color={tintaSello}
                strokeWidth={e.trazo}
              />,
              120,
            )}
            <text
              x="200"
              y="280"
              textAnchor="middle"
              dominantBaseline="middle"
              fill={tintaSello}
              fontSize={t}
              style={letra}
            >
              {nombre}
            </text>
          </>,
        )}
      </svg>
    );
  }

  if (config.plantilla === "horizontal") {
    const t = tamanoQueCabe(nombre, 64, 360, e.espacio);
    const radio = e.redondez * 200;
    return (
      <svg viewBox="0 0 640 240" {...comun}>
        {capa(
          <>
            {e.relleno ? (
              <rect
                x="20"
                y="20"
                width="200"
                height="200"
                rx={radio}
                fill={color1}
              />
            ) : (
              <rect
                x="24"
                y="24"
                width="192"
                height="192"
                fill="none"
                stroke={afuera}
                strokeWidth="6"
              />
            )}
            {ico(
              <Icono
                x={60}
                y={60}
                size={120}
                color={e.relleno ? color2 : afuera}
                strokeWidth={e.trazo}
              />,
              120,
            )}
            <text
              x="250"
              y="122"
              dominantBaseline="middle"
              fill={afuera}
              fontSize={t}
              style={letra}
            >
              {nombre}
            </text>
            <rect
              x="252"
              y={122 + t * 0.62}
              width={Math.min(360, nombre.length * t * 0.62)}
              height="6"
              rx="3"
              fill={e.relleno ? color1 : afuera}
              opacity={
                config.estilo === "elegante" || config.estilo === "lujo" ? 0 : 1
              }
            />
          </>,
        )}
      </svg>
    );
  }

  // Plantilla "inicial": la primera letra grande dentro de un cuadro.
  const inicial = (config.nombre.trim()[0] || "M").toUpperCase();
  const t = tamanoQueCabe(nombre, 44, 360, e.espacio);
  const radio = e.redondez * 240;
  return (
    <svg viewBox="0 0 400 420" {...comun}>
      {capa(
        <>
          {e.relleno ? (
            <rect
              x="80"
              y="20"
              width="240"
              height="240"
              rx={radio}
              fill={color1}
            />
          ) : (
            <rect
              x="84"
              y="24"
              width="232"
              height="232"
              fill="none"
              stroke={afuera}
              strokeWidth="6"
            />
          )}
          <text
            x="200"
            y="148"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={e.relleno ? color2 : afuera}
            fontSize="150"
            style={{ ...letra, letterSpacing: 0 }}
          >
            {inicial}
          </text>
          <circle
            cx="304"
            cy="244"
            r="40"
            fill={afuera}
            stroke={e.relleno ? color1 : "none"}
            strokeWidth="6"
          />
          {ico(
            <Icono
              x={280}
              y={220}
              size={48}
              color={afuera === color1 ? color2 : color1}
              strokeWidth={e.trazo}
            />,
            48,
          )}
          <text
            x="200"
            y="350"
            textAnchor="middle"
            dominantBaseline="middle"
            fill={afuera}
            fontSize={t}
            style={letra}
          >
            {nombre}
          </text>
        </>,
      )}
    </svg>
  );
}

// Convierte el logo en una imagen PNG con fondo transparente y la descarga.
export async function descargarLogo(
  svg: SVGSVGElement,
  nombre: string,
  prefijo = "logo",
  anchoFinal = 1200,
) {
  const [, , ancho, alto] = (svg.getAttribute("viewBox") ?? "0 0 400 400")
    .split(" ")
    .map(Number);
  const escala = anchoFinal / ancho;
  const copia = svg.cloneNode(true) as SVGSVGElement;
  copia.setAttribute("width", String(ancho * escala));
  copia.setAttribute("height", String(alto * escala));
  copia.removeAttribute("class");
  const xml = new XMLSerializer().serializeToString(copia);
  const imagen = new Image();
  imagen.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  await imagen.decode();
  const lienzo = document.createElement("canvas");
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  lienzo.getContext("2d")!.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
  const archivo = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const enlace = document.createElement("a");
  enlace.download = `${prefijo}-${archivo || "disco"}.png`;
  enlace.href = lienzo.toDataURL("image/png");
  enlace.click();
}
