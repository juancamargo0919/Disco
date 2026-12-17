"use client";

import type { Ref } from "react";
import type { ConfigImagen } from "@/content/imagenes";
import { dibujosIconos, estilos, luz, tamanoQueCabe } from "@/components/logo";

// Parte un texto en renglones de máximo "largo" letras.
function renglones(texto: string, largo: number, maximo = 3) {
  const palabras = texto.trim().split(/\s+/).filter(Boolean);
  const lineas: string[] = [];
  for (const p of palabras) {
    const ultima = lineas[lineas.length - 1];
    if (ultima && (ultima + " " + p).length <= largo) lineas[lineas.length - 1] = ultima + " " + p;
    else lineas.push(p);
  }
  return lineas.slice(0, maximo);
}

// Un anuncio para redes (post cuadrado o historia) dibujado con la marca del emprendimiento.
export function ImagenSvg({
  config,
  svgRef,
  className,
}: {
  config: ConfigImagen;
  svgRef?: Ref<SVGSVGElement>;
  className?: string;
}) {
  const e = estilos[config.estilo];
  const Icono = dibujosIconos[config.icono];
  const { color1, color2 } = config;
  const oscuro = luz(color1) < luz(color2) ? color1 : color2;
  const claro = oscuro === color1 ? color2 : color1;
  const A = 1080;
  const H = config.formato === "historia" ? 1920 : 1080;
  const y = (f: number) => f * H;
  const historia = config.formato === "historia";
  const ajustar = (t: string) => (e.mayusculas ? t.toUpperCase() : e.minusculas ? t.toLowerCase() : t);
  const letra = {
    fontFamily: e.letra,
    fontWeight: e.grosor,
    fontStyle: e.cursiva ? "italic" : "normal",
    letterSpacing: e.espacio,
  } as const;
  const marca = ajustar(config.marca.trim() || "Mi marca");
  const titulo = ajustar(config.titulo.trim() || "Mi producto");
  const lineasTitulo = renglones(titulo, historia ? 14 : 16);
  const tamTitulo = Math.min(
    historia ? 120 : 104,
    ...lineasTitulo.map((l) => tamanoQueCabe(l, historia ? 120 : 104, 900, e.espacio)),
  );
  const lineasOferta = renglones(config.oferta, 26, 2);
  const radio = e.redondez * 120;
  const comun = {
    ref: svgRef,
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: `0 0 ${A} ${H}`,
    className,
    role: "img",
    "aria-label": `Anuncio de ${config.marca}: ${config.titulo}`,
  };

  const tituloSvg = ({ cy, color, ancla = "middle", x = A / 2 }: { cy: number; color: string; ancla?: "middle" | "start"; x?: number }) => (
    <text x={x} textAnchor={ancla} fill={color} fontSize={tamTitulo} style={letra}>
      {lineasTitulo.map((l, i) => (
        <tspan key={i} x={x} y={cy + (i - (lineasTitulo.length - 1) / 2) * tamTitulo * 1.1} dominantBaseline="middle">
          {l}
        </tspan>
      ))}
    </text>
  );

  const llamado = ({ cy, fondo, tinta }: { cy: number; fondo: string; tinta: string }) =>
    config.llamado.trim() ? (
      <g>
        <rect x={A / 2 - 380} y={cy - 56} width={760} height={112} rx={56} fill={fondo} />
        <text x={A / 2} y={cy} textAnchor="middle" dominantBaseline="middle" fill={tinta} fontSize={tamanoQueCabe(config.llamado, 52, 660, 0)} style={{ ...letra, letterSpacing: 0 }}>
          {config.llamado}
        </text>
      </g>
    ) : null;

  const oferta = ({ cy, color }: { cy: number; color: string }) => (
    <text x={A / 2} textAnchor="middle" fill={color} fontSize={54} style={{ ...letra, letterSpacing: 0, fontWeight: 600 }}>
      {lineasOferta.map((l, i) => (
        <tspan key={i} x={A / 2} y={cy + i * 66} dominantBaseline="middle">
          {l}
        </tspan>
      ))}
    </text>
  );

  // Plantilla "Oferta": fondo de color, ícono grande y el precio en un círculo.
  if (config.plantilla === "oferta") {
    return (
      <svg {...comun}>
        <rect width={A} height={H} fill={color1} />
        <circle cx={A - 60} cy={y(0.08)} r={260} fill={color2} opacity={0.18} />
        <circle cx={80} cy={y(0.9)} r={220} fill={color2} opacity={0.12} />
        {config.estilo === "divertido" && (
          <rect x={30} y={30} width={A - 60} height={H - 60} rx={60} fill="none" stroke={color2} strokeWidth={10} strokeDasharray="34 22" strokeLinecap="round" />
        )}
        {config.estilo === "elegante" && <rect x={40} y={40} width={A - 80} height={H - 80} fill="none" stroke={color2} strokeWidth={3} />}
        <text x={A / 2} y={y(historia ? 0.1 : 0.1)} textAnchor="middle" dominantBaseline="middle" fill={color2} fontSize={tamanoQueCabe(marca, 52, 800, e.espacio)} style={letra}>
          {marca}
        </text>
        <Icono x={A / 2 - (historia ? 190 : 140)} y={y(historia ? 0.17 : 0.17)} size={historia ? 380 : 280} color={color2} strokeWidth={e.trazo} />
        {tituloSvg({ cy: y(historia ? 0.5 : 0.56), color: color2 })}
        {config.precio.trim() && (
          <g>
            <circle cx={historia ? A / 2 : A - 200} cy={y(historia ? 0.64 : 0.22)} r={historia ? 140 : 120} fill={color2} />
            <text x={historia ? A / 2 : A - 200} y={y(historia ? 0.64 : 0.22)} textAnchor="middle" dominantBaseline="middle" fill={color1} fontSize={tamanoQueCabe(config.precio, 64, historia ? 230 : 200, 0)} style={{ ...letra, letterSpacing: 0, fontWeight: 800 }}>
              {config.precio}
            </text>
          </g>
        )}
        {config.oferta.trim() && oferta({ cy: y(historia ? 0.76 : 0.72), color: color2 })}
        {llamado({ cy: y(historia ? 0.88 : 0.87), fondo: color2, tinta: color1 })}
      </svg>
    );
  }

  // Plantilla "Producto": fondo blanco y una tarjeta de color con el ícono.
  if (config.plantilla === "producto") {
    const alto = historia ? 820 : 470;
    return (
      <svg {...comun}>
        <rect width={A} height={H} fill="#FFFFFF" />
        <rect x={70} y={y(historia ? 0.07 : 0.07)} width={A - 140} height={alto} rx={radio} fill={e.relleno ? color1 : "none"} stroke={e.relleno ? "none" : oscuro} strokeWidth={6} />
        <Icono x={A / 2 - alto * 0.3} y={y(historia ? 0.07 : 0.07) + alto * 0.2} size={alto * 0.6} color={e.relleno ? color2 : oscuro} strokeWidth={e.trazo} />
        {config.oferta.trim() && (
          <g>
            <rect x={110} y={y(historia ? 0.07 : 0.07) + 30} width={Math.min(560, 40 + config.oferta.length * 22)} height={74} rx={37} fill={oscuro} />
            <text x={140} y={y(historia ? 0.07 : 0.07) + 67} dominantBaseline="middle" fill="#FFFFFF" fontSize={Math.min(38, 520 / Math.max(config.oferta.length, 1) * 1.7)} style={{ ...letra, letterSpacing: 0, fontWeight: 700 }}>
              {config.oferta.length > 26 ? config.oferta.slice(0, 25) + "…" : config.oferta}
            </text>
          </g>
        )}
        {tituloSvg({ cy: y(historia ? 0.6 : 0.64), color: oscuro })}
        {config.precio.trim() && (
          <text x={A / 2} y={y(historia ? 0.71 : 0.8)} textAnchor="middle" dominantBaseline="middle" fill={claro === "#FFFFFF" ? oscuro : claro} stroke={oscuro} strokeWidth={claro === "#FFFFFF" ? 0 : 2} fontSize={historia ? 110 : 84} style={{ ...letra, letterSpacing: 0, fontWeight: 800 }}>
            {config.precio}
          </text>
        )}
        {historia && llamado({ cy: y(0.82), fondo: color1, tinta: color2 })}
        <rect x={0} y={H - (historia ? 150 : 110)} width={A} height={historia ? 150 : 110} fill={oscuro} />
        <text x={A / 2} y={H - (historia ? 75 : 55)} textAnchor="middle" dominantBaseline="middle" fill="#FFFFFF" fontSize={tamanoQueCabe(marca, 48, 800, e.espacio)} style={letra}>
          {marca}
        </text>
      </svg>
    );
  }

  // Plantilla "Anuncio": dos bloques de color, el mensaje arriba y el ícono abajo.
  const corte = y(historia ? 0.55 : 0.58);
  return (
    <svg {...comun}>
      <rect width={A} height={H} fill={color2} />
      <rect y={corte} width={A} height={H - corte} fill={color1} />
      <path d={`M0 ${corte} Q ${A / 2} ${corte - 120} ${A} ${corte}`} fill={color1} />
      <text x={90} y={y(0.08)} dominantBaseline="middle" fill={color1} fontSize={tamanoQueCabe(marca, 48, 700, e.espacio)} style={letra}>
        {marca}
      </text>
      {tituloSvg({ cy: y(historia ? 0.25 : 0.27), color: color1 })}
      {config.oferta.trim() && oferta({ cy: y(historia ? 0.38 : 0.44), color: color1 })}
      <Icono x={historia ? 110 : 90} y={corte + (historia ? 80 : 30)} size={historia ? 360 : 300} color={color2} strokeWidth={e.trazo} />
      {config.precio.trim() && (
        <text x={A - 90} y={corte + (historia ? 260 : 180)} textAnchor="end" dominantBaseline="middle" fill={color2} fontSize={tamanoQueCabe(config.precio, historia ? 120 : 100, 480, 0)} style={{ ...letra, letterSpacing: 0, fontWeight: 800 }}>
          {config.precio}
        </text>
      )}
      {llamado({ cy: H - (historia ? 200 : 90), fondo: color2, tinta: color1 })}
    </svg>
  );
}
