"use client";

import type { Ref } from "react";
import {
  Apple, Baby, BookOpen, Bike, Bird, Brush, Cake, CakeSlice, Camera, Candy, Car, Cat, Cherry,
  Clapperboard, Code, Coffee, Cookie, Croissant, Crown, CupSoda, Dog, Donut, Dumbbell, Fish,
  Flower2, Footprints, Gamepad2, Gem, Gift, Glasses, GraduationCap, Guitar, Hammer, Headphones,
  Heart, House, IceCreamCone, Laptop, Leaf, Lightbulb, Mic, Moon, Music, Palette, PawPrint,
  PenTool, Pencil, Pizza, Plane, Popcorn, Ribbon, Rocket, Salad, Sandwich, Scissors, Shell, Shirt,
  ShoppingBag, Smartphone, Smile, Sofa, Soup, Sparkles, Sprout, Star, Stethoscope, Store, Sun,
  Trophy, Truck, Utensils, Volleyball, Watch, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";
import type { ConfigLogo, EstiloLogo, IconoLogo } from "@/content/logos";

export const dibujosIconos: Record<IconoLogo, LucideIcon> = {
  pastel: Cake, postre: CakeSlice, helado: IceCreamCone, galleta: Cookie, dona: Donut, dulces: Candy,
  pan: Croissant, pizza: Pizza, sandwich: Sandwich, comida: Utensils, sopa: Soup, ensalada: Salad,
  fruta: Apple, cereza: Cherry, cafe: Coffee, bebidas: CupSoda, crispetas: Popcorn,
  ropa: Shirt, zapatos: Footprints, bolsos: ShoppingBag, joyas: Gem, corona: Crown, lazo: Ribbon,
  gafas: Glasses, relojes: Watch, belleza: Sparkles, brocha: Brush, peluqueria: Scissors,
  mascotas: PawPrint, perro: Dog, gato: Cat, pez: Fish, pajaro: Bird, flor: Flower2, planta: Sprout,
  hoja: Leaf, hogar: House, muebles: Sofa, concha: Shell,
  arte: Palette, diseno: PenTool, lapiz: Pencil, musica: Music, guitarra: Guitar, audifonos: Headphones,
  microfono: Mic, fotos: Camera, video: Clapperboard, libros: BookOpen,
  tecnologia: Laptop, celular: Smartphone, codigo: Code, videojuegos: Gamepad2, cohete: Rocket,
  rayo: Zap, deporte: Dumbbell, bici: Bike, balon: Volleyball, trofeo: Trophy,
  tienda: Store, envios: Truck, regalo: Gift, clases: GraduationCap, ideas: Lightbulb,
  arreglos: Wrench, herramientas: Hammer, autos: Car, viajes: Plane, salud: Stethoscope, bebe: Baby,
  corazon: Heart, estrella: Star, sonrisa: Smile, sol: Sun, luna: Moon,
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
};

// De los dos colores, el más oscuro: se usa para lo que va sobre fondo transparente.
export function luz(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
}

// Tamaño de letra para que el nombre quepa en el ancho disponible.
export function tamanoQueCabe(texto: string, base: number, ancho: number, espacio: number) {
  const largo = Math.max(texto.length, 1);
  const cabe = ancho / (largo * 0.62 + (largo * espacio) / base);
  return Math.max(14, Math.min(base, cabe));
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
        {e.relleno ? (
          <circle cx="200" cy="200" r="190" fill={color1} />
        ) : (
          <circle cx="200" cy="200" r="186" fill="none" stroke={afuera} strokeWidth="6" />
        )}
        {config.estilo === "divertido" && (
          <circle cx="200" cy="200" r="168" fill="none" stroke={color2} strokeWidth="8" strokeDasharray="20 14" strokeLinecap="round" />
        )}
        {config.estilo === "elegante" && (
          <>
            <circle cx="200" cy="200" r="172" fill="none" stroke={color2} strokeWidth="2" />
            <circle cx="200" cy="200" r="164" fill="none" stroke={color2} strokeWidth="1" />
          </>
        )}
        {config.estilo === "moderno" && (
          <circle cx="200" cy="200" r="166" fill="none" stroke={color2} strokeWidth="14" />
        )}
        <Icono x={140} y={78} size={120} color={tintaSello} strokeWidth={e.trazo} />
        <text x="200" y="280" textAnchor="middle" dominantBaseline="middle" fill={tintaSello} fontSize={t} style={letra}>
          {nombre}
        </text>
      </svg>
    );
  }

  if (config.plantilla === "horizontal") {
    const t = tamanoQueCabe(nombre, 64, 360, e.espacio);
    const radio = e.redondez * 200;
    return (
      <svg viewBox="0 0 640 240" {...comun}>
        {e.relleno ? (
          <rect x="20" y="20" width="200" height="200" rx={radio} fill={color1} />
        ) : (
          <rect x="24" y="24" width="192" height="192" fill="none" stroke={afuera} strokeWidth="6" />
        )}
        <Icono x={60} y={60} size={120} color={e.relleno ? color2 : afuera} strokeWidth={e.trazo} />
        <text x="250" y="122" dominantBaseline="middle" fill={afuera} fontSize={t} style={letra}>
          {nombre}
        </text>
        <rect x="252" y={122 + t * 0.62} width={Math.min(360, nombre.length * t * 0.62)} height="6" rx="3" fill={e.relleno ? color1 : afuera} opacity={config.estilo === "elegante" ? 0 : 1} />
      </svg>
    );
  }

  // Plantilla "inicial": la primera letra grande dentro de un cuadro.
  const inicial = (config.nombre.trim()[0] || "M").toUpperCase();
  const t = tamanoQueCabe(nombre, 44, 360, e.espacio);
  const radio = e.redondez * 240;
  return (
    <svg viewBox="0 0 400 420" {...comun}>
      {e.relleno ? (
        <rect x="80" y="20" width="240" height="240" rx={radio} fill={color1} />
      ) : (
        <rect x="84" y="24" width="232" height="232" fill="none" stroke={afuera} strokeWidth="6" />
      )}
      <text x="200" y="148" textAnchor="middle" dominantBaseline="middle" fill={e.relleno ? color2 : afuera} fontSize="150" style={{ ...letra, letterSpacing: 0 }}>
        {inicial}
      </text>
      <circle cx="304" cy="244" r="40" fill={afuera} stroke={e.relleno ? color1 : "none"} strokeWidth="6" />
      <Icono x={280} y={220} size={48} color={afuera === color1 ? color2 : color1} strokeWidth={e.trazo} />
      <text x="200" y="350" textAnchor="middle" dominantBaseline="middle" fill={afuera} fontSize={t} style={letra}>
        {nombre}
      </text>
    </svg>
  );
}

// Convierte el logo en una imagen PNG con fondo transparente y la descarga.
export async function descargarLogo(svg: SVGSVGElement, nombre: string, prefijo = "logo", anchoFinal = 1200) {
  const [, , ancho, alto] = (svg.getAttribute("viewBox") ?? "0 0 400 400").split(" ").map(Number);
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
