"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import { producto } from "@/content/producto";
import { BotonSoloPro } from "@/components/mi-plan";
import { guardarLogo } from "@/app/mi-espacio/acciones";
import { contar } from "@/lib/metricas";
import {
  categorias,
  estilosLogo,
  paletasLogo,
  plantillasLogo,
  sugerirLogo,
  type ConfigLogo,
  type EstiloLogo,
  type IconoLogo,
  type PlantillaLogo,
  eventoArmarLogo,
  guardadoArmarLogo,
  type PedidoLogo,
  type IdeaLogo,
} from "@/content/logos";
import { LogoSvg, dibujosIconos } from "@/components/logo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

const chip = (activo: boolean) =>
  activo ? { background: secundario, borderColor: secundario, color: "#fff" } : { borderColor: borde };

// ① Estilo: los 4 estilos de letra y formas.
export function SelectorEstilo({ estilo, alCambiar }: { estilo: EstiloLogo; alCambiar: (e: EstiloLogo) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {estilosLogo.map((e) => (
        <button
          key={e.id}
          type="button"
          onClick={() => alCambiar(e.id)}
          className="rounded-full border-2 px-4 py-2 font-semibold transition"
          style={chip(estilo === e.id)}
        >
          {e.nombre}
        </button>
      ))}
    </div>
  );
}

// ② Colores: 16 parejas listas o los colores que la persona quiera.
export function SelectorColores({
  color1,
  color2,
  alCambiar,
}: {
  color1: string;
  color2: string;
  alCambiar: (fondo: string, letras: string) => void;
}) {
  return (
    <>
      <div className="grid grid-cols-8 gap-2">
        {paletasLogo.map(([a, b]) => {
          const activa = a === color1 && b === color2;
          return (
            <button
              key={a + b}
              type="button"
              aria-label={`Colores ${a} y ${b}`}
              onClick={() => alCambiar(a, b)}
              className="aspect-square rounded-full border-2 transition hover:scale-110"
              style={{
                background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)`,
                borderColor: activa ? oscuro : borde,
                outline: activa ? `3px solid ${principal}` : "none",
              }}
            />
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">
        <span>O elige los tuyos:</span>
        <label className="flex items-center gap-1">
          Fondo
          <input type="color" value={color1} onChange={(e) => alCambiar(e.target.value, color2)} className="h-8 w-10 cursor-pointer" />
        </label>
        <label className="flex items-center gap-1">
          Letras
          <input type="color" value={color2} onChange={(e) => alCambiar(color1, e.target.value)} className="h-8 w-10 cursor-pointer" />
        </label>
      </div>
    </>
  );
}

// ③ Ícono: categorías y sus dibujos.
export function SelectorIcono({ icono, alCambiar }: { icono: IconoLogo; alCambiar: (i: IconoLogo) => void }) {
  const [categoria, setCategoria] = useState(
    () => categorias.find((c) => c.iconos.some((i) => i.id === icono))?.id ?? "comida",
  );
  // Si el ícono cambia desde afuera ("Créalo por mí"), mostramos su categoría.
  const [ultimo, setUltimo] = useState(icono);
  if (ultimo !== icono) {
    setUltimo(icono);
    setCategoria(categorias.find((c) => c.iconos.some((i) => i.id === icono))?.id ?? categoria);
  }
  const iconosDeCategoria = categorias.find((c) => c.id === categoria)?.iconos ?? [];
  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        {categorias.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategoria(c.id)}
            className="rounded-full border-2 px-3 py-1 text-sm font-semibold transition"
            style={chip(categoria === c.id)}
          >
            {c.nombre}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
        {iconosDeCategoria.map((i) => {
          const Dibujo = dibujosIconos[i.id];
          const activo = icono === i.id;
          return (
            <button
              key={i.id}
              type="button"
              title={i.nombre}
              onClick={() => alCambiar(i.id)}
              className="flex flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 transition hover:scale-105"
              style={activo ? { background: principal, borderColor: principal } : { borderColor: borde }}
            >
              <Dibujo size={24} color={oscuro} />
              <span className="text-[11px] leading-tight">{i.nombre}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

// Un paso numerado del creador: ① Estilo, ② Colores, ③ Ícono.
export function Paso({ numero, titulo, children }: { numero: number; titulo: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border-2 bg-white p-5" style={{ borderColor: borde }}>
      <h3 className="mb-3 flex items-center gap-2 text-lg font-bold">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full text-base font-extrabold"
          style={{ background: principal, color: oscuro }}
        >
          {numero}
        </span>
        {titulo}
      </h3>
      {children}
    </div>
  );
}

// El creador de logos: Disco lo crea por ti, o lo armas tú en 3 pasos, y ves 3 opciones al instante.
export function CreadorLogo({
  nombreInicial,
  tipoEmprendimiento,
  logoGuardado,
  alGuardar,
  soloPrueba = false,
}: {
  nombreInicial: string;
  tipoEmprendimiento: string;
  logoGuardado: ConfigLogo | null;
  alGuardar: (logo: ConfigLogo) => void;
  // Prueba gratis: puede diseñar, pero no guardar ni descargar.
  soloPrueba?: boolean;
}) {
  const [nombre, setNombre] = useState(logoGuardado?.nombre ?? nombreInicial);
  const [estilo, setEstilo] = useState<EstiloLogo>(logoGuardado?.estilo ?? "divertido");
  const [color1, setColor1] = useState(logoGuardado?.color1 ?? paletasLogo[0][0]);
  const [color2, setColor2] = useState(logoGuardado?.color2 ?? paletasLogo[0][1]);
  const [icono, setIcono] = useState<IconoLogo>(logoGuardado?.icono ?? "pastel");
  const [tresD, setTresD] = useState(logoGuardado?.tresD ?? false);
  const [iconoTresD, setIconoTresD] = useState(logoGuardado?.iconoTresD ?? false);
  const [elegida, setElegida] = useState<PlantillaLogo | null>(null);
  const [ideas, setIdeas] = useState<IdeaLogo[]>([]);
  const [guardando, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<{ texto: string; bien: boolean } | null>(null);

  const config = (plantilla: PlantillaLogo): ConfigLogo => ({
    nombre: nombre.trim() || nombreInicial,
    estilo,
    color1,
    color2,
    icono,
    plantilla,
    tresD,
    iconoTresD,
  });

  // Pone en el creador una de las ideas del socio de marketing.
  const usarIdea = (i: IdeaLogo) => {
    setEstilo(i.estilo);
    setColor1(i.color1);
    setColor2(i.color2);
    setIcono(i.icono);
    setElegida(i.plantilla);
  };

  // El socio de marketing puede cambiar el logo: llega un pedido y lo aplicamos.
  useEffect(() => {
    const recibir = (evento: Event) => {
      const p = (evento as CustomEvent<PedidoLogo>).detail ?? {};
      if (p.ideas?.length) {
        setIdeas(p.ideas);
        usarIdea(p.ideas[0]);
        setMensaje({ texto: "🎙️ Tu socio de marketing te armó un logo por cada idea. Toca tu favorito y luego \"Elegir este logo\".", bien: true });
        return;
      }
      if (p.estilo) setEstilo(p.estilo);
      if (p.color1) setColor1(p.color1);
      if (p.color2) setColor2(p.color2);
      if (p.icono) setIcono(p.icono);
      setElegida((actual) => p.plantilla ?? actual ?? "sello");
      setMensaje({ texto: "🎙️ Tu socio de marketing te armó este logo. Si te gusta, toca \"Elegir este logo\".", bien: true });
    };
    window.addEventListener(eventoArmarLogo, recibir);
    const pendiente = sessionStorage.getItem(guardadoArmarLogo);
    if (pendiente) {
      sessionStorage.removeItem(guardadoArmarLogo);
      try {
        recibir(new CustomEvent(eventoArmarLogo, { detail: JSON.parse(pendiente) }));
      } catch {
        /* si viene dañado, lo ignoramos */
      }
    }
    return () => window.removeEventListener(eventoArmarLogo, recibir);
  }, []);

  // "Créalo por mí": Disco escoge estilo, colores, ícono y una de las 3 opciones.
  const crearPorMi = () => {
    const idea = sugerirLogo(nombre.trim() || nombreInicial, tipoEmprendimiento);
    setEstilo(idea.estilo);
    setColor1(idea.color1);
    setColor2(idea.color2);
    setIcono(idea.icono);
    setElegida(plantillasLogo[Math.floor(Math.random() * plantillasLogo.length)].id);
    setMensaje({ texto: "✨ ¡Listo! Disco te armó un logo. Si te gusta, elígelo; si no, tócalo otra vez.", bien: true });
  };

  const elegir = () => {
    if (!elegida) {
      setMensaje({ texto: "Primero toca la opción que más te guste.", bien: false });
      return;
    }
    setMensaje(null);
    iniciar(async () => {
      try {
        const logo = await guardarLogo(config(elegida));
        contar("logo_elegido", { estilo: logo.estilo, plantilla: logo.plantilla });
        alGuardar(logo);
        setMensaje({ texto: "¡Listo! Tu logo quedó en Mis guardados → Mi logo 🎉", bien: true });
      } catch {
        setMensaje({ texto: "No pudimos guardar tu logo. Intenta de nuevo.", bien: false });
      }
    });
  };

  return (
    <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde, background: `${principal}0d` }}>
      <h2 className="mb-1 text-2xl font-extrabold">Crea tu logo 🎨</h2>
      <p className="mb-6 text-muted">Deja que Disco lo cree por ti, o ármalo tú en 3 pasos.</p>

      {/* Créalo por mí */}
      <div
        className="mb-6 flex flex-col items-start gap-3 rounded-2xl p-5 text-white md:flex-row md:items-center md:justify-between"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div>
          <p className="text-lg font-bold">¿No sabes por dónde empezar?</p>
          <p className="text-white/85">Disco lee de qué es tu emprendimiento y te arma un logo.</p>
        </div>
        <button
          type="button"
          onClick={crearPorMi}
          className="shrink-0 rounded-full px-7 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.04]"
          style={{ background: principal, color: oscuro }}
        >
          Créalo por mí ✨
        </button>
      </div>

      <label className="mb-6 flex flex-col gap-1 font-semibold">
        Nombre en el logo
        <input
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          maxLength={40}
          className="rounded-xl border-2 bg-white px-4 py-3 font-normal outline-none focus:border-current md:max-w-md"
          style={{ borderColor: borde }}
        />
      </label>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Paso numero={1} titulo="Estilo">
            <SelectorEstilo estilo={estilo} alCambiar={setEstilo} />
          </Paso>

          <Paso numero={2} titulo="Colores">
            <SelectorColores color1={color1} color2={color2} alCambiar={(a, b) => { setColor1(a); setColor2(b); }} />
          </Paso>

          <SelectorDosTres
            titulo="¿Cómo quieres el logo completo?"
            etiqueta="Logo en 2D o 3D"
            valor={tresD}
            alCambiar={setTresD}
          />
        </div>

        <Paso numero={3} titulo="Ícono">
          <SelectorIcono icono={icono} alCambiar={setIcono} />
          <div className="mt-3">
            <SelectorDosTres titulo="¿Y el ícono?" etiqueta="Ícono en 2D o 3D" valor={iconoTresD} alCambiar={setIconoTresD} />
          </div>
        </Paso>
      </div>

      {ideas.length > 0 && (
        <>
          <h3 className="mb-1 mt-8 text-xl font-bold">🎙️ Tus ideas hechas logo · toca tu favorita</h3>
          <p className="mb-3 text-sm text-muted">Tu socio de marketing armó un logo con cada idea que le contaste.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {ideas.map((i, n) => {
              const activa =
                elegida === i.plantilla && icono === i.icono && color1 === i.color1 && color2 === i.color2 && estilo === i.estilo;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => usarIdea(i)}
                  className="flex flex-col items-center gap-3 rounded-2xl border-2 bg-white p-5 transition hover:scale-[1.02]"
                  style={{ borderColor: activa ? secundario : borde, borderWidth: activa ? 4 : 2 }}
                >
                  <LogoSvg config={{ ...i, nombre: nombre.trim() || nombreInicial }} className="h-44 w-full" />
                  <span className="text-center font-semibold">
                    {activa ? "✅ " : ""}Idea {n + 1}: {i.idea}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <h3 className="mb-3 mt-8 text-xl font-bold">Tus 3 opciones · toca tu favorita</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {plantillasLogo.map((p) => {
          const activa = elegida === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setElegida(p.id)}
              className="flex flex-col items-center gap-3 rounded-2xl border-2 bg-white p-5 transition hover:scale-[1.02]"
              style={{ borderColor: activa ? secundario : borde, borderWidth: activa ? 4 : 2 }}
            >
              <LogoSvg config={config(p.id)} className="h-44 w-full" />
              <span className="font-semibold">
                {activa ? "✅ " : ""}
                {p.nombre}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {soloPrueba ? (
          <BotonSoloPro que="Guardar y descargar tu logo" />
        ) : (
          <>
            <button
              type="button"
              onClick={elegir}
              disabled={guardando}
              className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
              style={{ background: principal, color: oscuro }}
            >
              {guardando ? "Guardando…" : "Elegir este logo"}
            </button>
            <span className="text-sm text-muted">⭐ Incluido en Disco Pro</span>
          </>
        )}
      </div>
      {mensaje && (
        <p className={`mt-3 font-semibold ${mensaje.bien ? "text-green-700" : "text-red-600"}`}>{mensaje.texto}</p>
      )}
    </section>
  );
}

// Botones para elegir 2D (plano) o 3D (con volumen). Se usa para el logo, el ícono y los íconos de la web.
export function SelectorDosTres({
  titulo,
  etiqueta,
  valor,
  alCambiar,
}: {
  titulo: string;
  etiqueta: string;
  valor: boolean;
  alCambiar: (v: boolean) => void;
}) {
  const borde = `${secundario}33`;
  return (
    <div className="rounded-2xl border-2 bg-white p-4" style={{ borderColor: borde }}>
      <p className="mb-3 font-bold">{titulo}</p>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={etiqueta}>
        {[
          { v: false, t: "▢ 2D", d: "Plano y limpio" },
          { v: true, t: "🧊 3D", d: "Con volumen y sombra" },
        ].map((o) => (
          <button
            key={o.t}
            type="button"
            role="radio"
            aria-checked={valor === o.v}
            onClick={() => alCambiar(o.v)}
            className="flex flex-col items-center rounded-xl border-2 px-3 py-3 transition hover:scale-[1.02]"
            style={valor === o.v ? { borderColor: secundario, background: secundario, color: "#fff" } : { borderColor: borde }}
          >
            <span className="text-lg font-extrabold">{o.t}</span>
            <span className="text-xs opacity-80">{o.d}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
