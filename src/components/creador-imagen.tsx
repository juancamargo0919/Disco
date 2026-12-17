"use client";

import { useRef, useState } from "react";
import { producto } from "@/content/producto";
import { contar } from "@/lib/metricas";
import {
  formatosImagen,
  llamadosSugeridos,
  ofertasSugeridas,
  plantillasImagen,
  sugerirImagen,
  type ConfigImagen,
  type FormatoImagen,
  type PlantillaImagen,
} from "@/content/imagenes";
import type { ConfigLogo, EstiloLogo, IconoLogo } from "@/content/logos";
import { ImagenSvg } from "@/components/imagen";
import { descargarLogo } from "@/components/logo";
import { Paso, SelectorColores, SelectorEstilo, SelectorIcono } from "@/components/creador-logo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

function Campo({
  etiqueta,
  valor,
  alCambiar,
  max,
  ejemplo,
  sugerencias,
}: {
  etiqueta: string;
  valor: string;
  alCambiar: (v: string) => void;
  max: number;
  ejemplo: string;
  sugerencias?: string[];
}) {
  return (
    <label className="flex flex-col gap-1 font-semibold">
      {etiqueta}
      <input
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        maxLength={max}
        placeholder={ejemplo}
        className="rounded-xl border-2 bg-white px-4 py-3 font-normal outline-none focus:border-current"
        style={{ borderColor: borde }}
      />
      {sugerencias && (
        <span className="mt-1 flex flex-wrap gap-1">
          {sugerencias.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => alCambiar(s)}
              className="rounded-full px-3 py-1 text-xs font-semibold transition hover:scale-105"
              style={{ background: `${principal}33` }}
            >
              {s}
            </button>
          ))}
        </span>
      )}
    </label>
  );
}

// Creador de imágenes de publicidad: Disco la crea por ti, o la armas tú, y descargas tu favorita.
export function CreadorImagen({
  marcaInicial,
  tipoEmprendimiento,
  logo,
}: {
  marcaInicial: string;
  tipoEmprendimiento: string;
  logo: ConfigLogo | null;
}) {
  const [marca, setMarca] = useState(logo?.nombre ?? marcaInicial);
  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");
  const [oferta, setOferta] = useState(ofertasSugeridas[0]);
  const [llamado, setLlamado] = useState(llamadosSugeridos[0]);
  const [formato, setFormato] = useState<FormatoImagen>("post");
  const [estilo, setEstilo] = useState<EstiloLogo>(logo?.estilo ?? "divertido");
  const [color1, setColor1] = useState(logo?.color1 ?? "#FFC93C");
  const [color2, setColor2] = useState(logo?.color2 ?? "#0B1F4D");
  const [icono, setIcono] = useState<IconoLogo>(logo?.icono ?? "estrella");
  const [elegida, setElegida] = useState<PlantillaImagen | null>(null);
  const [mensaje, setMensaje] = useState<{ texto: string; bien: boolean } | null>(null);
  const refs = useRef<Partial<Record<PlantillaImagen, SVGSVGElement | null>>>({});

  const config = (plantilla: PlantillaImagen): ConfigImagen => ({
    marca: marca.trim() || marcaInicial,
    titulo,
    precio,
    oferta,
    llamado,
    formato,
    plantilla,
    estilo,
    color1,
    color2,
    icono,
  });

  const crearPorMi = () => {
    const idea = sugerirImagen(marca.trim() || marcaInicial, tipoEmprendimiento);
    setOferta(idea.oferta);
    setLlamado(idea.llamado);
    // Si ya tiene logo, mantenemos sus colores para que todo combine.
    if (!logo) {
      setEstilo(idea.estilo);
      setColor1(idea.color1);
      setColor2(idea.color2);
      setIcono(idea.icono);
    }
    if (!titulo.trim()) setTitulo(tipoEmprendimiento.trim() || "Mi producto estrella");
    setElegida(plantillasImagen[Math.floor(Math.random() * plantillasImagen.length)].id);
    setMensaje({ texto: "✨ ¡Listo! Disco te armó un anuncio. Cambia lo que quieras y descárgalo.", bien: true });
  };

  const descargar = async () => {
    if (!elegida) {
      setMensaje({ texto: "Primero toca la opción que más te guste.", bien: false });
      return;
    }
    const svg = refs.current[elegida];
    if (!svg) return;
    await descargarLogo(svg, `${marca}-${titulo || elegida}`, "anuncio", 1080);
    contar("imagen_descargada", { formato, plantilla: elegida });
    setMensaje({ texto: "⬇️ ¡Descargada! Súbela a tus redes o a tu estado de WhatsApp.", bien: true });
  };

  const historia = formato === "historia";

  return (
    <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde, background: `${principal}0d` }}>
      <h2 className="mb-1 text-2xl font-extrabold">Crea tus imágenes 🖼️</h2>
      <p className="mb-6 text-muted">Anuncios listos para Instagram y WhatsApp. ¡Gratis y todas las que quieras!</p>

      <div
        className="mb-6 flex flex-col items-start gap-3 rounded-2xl p-5 text-white md:flex-row md:items-center md:justify-between"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div>
          <p className="text-lg font-bold">¿Sin ideas?</p>
          <p className="text-white/85">
            Disco te arma un anuncio{logo ? " con los colores de tu logo" : ""}. Tú solo pones tu producto y precio.
          </p>
        </div>
        <button
          type="button"
          onClick={crearPorMi}
          className="shrink-0 rounded-full px-7 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.04]"
          style={{ background: principal, color: oscuro }}
        >
          Créala por mí ✨
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Paso numero={1} titulo="¿Qué quieres anunciar?">
            <div className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Producto o mensaje" valor={titulo} alCambiar={setTitulo} max={40} ejemplo="Ej: Torta de chocolate" />
              <Campo etiqueta="Precio (opcional)" valor={precio} alCambiar={setPrecio} max={14} ejemplo="Ej: $30.000" />
              <Campo etiqueta="Nombre de tu marca" valor={marca} alCambiar={setMarca} max={40} ejemplo="Ej: Postres Luna" />
              <Campo etiqueta="Botón" valor={llamado} alCambiar={setLlamado} max={28} ejemplo="Ej: Pídelo por WhatsApp" />
            </div>
            <div className="mt-4">
              <Campo
                etiqueta="Oferta (opcional)"
                valor={oferta}
                alCambiar={setOferta}
                max={50}
                ejemplo="Ej: 2x1 este fin de semana"
                sugerencias={ofertasSugeridas.slice(0, 4)}
              />
            </div>
          </Paso>
          <Paso numero={2} titulo="Tamaño">
            <div className="flex flex-wrap gap-2">
              {formatosImagen.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormato(f.id)}
                  className="flex flex-col rounded-2xl border-2 px-4 py-2 text-left transition"
                  style={
                    formato === f.id
                      ? { background: secundario, borderColor: secundario, color: "#fff" }
                      : { borderColor: borde }
                  }
                >
                  <span className="font-bold">{f.nombre}</span>
                  <span className="text-xs opacity-80">{f.detalle}</span>
                </button>
              ))}
            </div>
          </Paso>
          <Paso numero={3} titulo="Estilo">
            <SelectorEstilo estilo={estilo} alCambiar={setEstilo} />
          </Paso>
        </div>
        <div className="flex flex-col gap-4">
          <Paso numero={4} titulo="Colores">
            <SelectorColores color1={color1} color2={color2} alCambiar={(a, b) => { setColor1(a); setColor2(b); }} />
          </Paso>
          <Paso numero={5} titulo="Ícono">
            <SelectorIcono icono={icono} alCambiar={setIcono} />
          </Paso>
        </div>
      </div>

      <h3 className="mb-3 mt-8 text-xl font-bold">Tus 3 opciones · toca tu favorita</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {plantillasImagen.map((p) => {
          const activa = elegida === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setElegida(p.id)}
              className="flex flex-col items-center gap-3 rounded-2xl border-2 bg-white p-4 transition hover:scale-[1.02]"
              style={{ borderColor: activa ? secundario : borde, borderWidth: activa ? 4 : 2 }}
            >
              <ImagenSvg
                config={config(p.id)}
                svgRef={(el) => {
                  refs.current[p.id] = el;
                }}
                className={`w-full rounded-lg shadow ${historia ? "mx-auto max-w-[220px]" : ""}`}
              />
              <span className="font-semibold">
                {activa ? "✅ " : ""}
                {p.nombre}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={descargar}
          className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
          style={{ background: principal, color: oscuro }}
        >
          ⬇️ Descargar imagen
        </button>
        <span className="text-sm text-muted">¡Gratis! Crea todas las imágenes que quieras ✨</span>
      </div>
      {mensaje && (
        <p className={`mt-3 font-semibold ${mensaje.bien ? "text-green-700" : "text-red-600"}`}>{mensaje.texto}</p>
      )}
    </section>
  );
}
