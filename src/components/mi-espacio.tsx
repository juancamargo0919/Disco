"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import { alternarGuardado, guardarEmprendimiento } from "@/app/mi-espacio/acciones";
import { crearTipsConIA } from "@/app/mi-espacio/tips-ia";
import type { TipIA } from "@/content/tips-ia";
import type { Emprendimiento, HerramientaPrueba, MiPlan, TipoGuardado } from "@/lib/datos";
import { contar } from "@/lib/metricas";
import { detectarCategoria, type ConfigLogo } from "@/content/logos";
import {
  ideasProductos,
  materiaPrima,
  todaLaMateriaPrima,
  todasLasIdeasProductos,
} from "@/content/crecer";
import { CreadorLogo } from "@/components/creador-logo";
import { CreadorImagen } from "@/components/creador-imagen";
import { CreadorWeb } from "@/components/creador-web";
import type { ConfigWeb } from "@/content/web";
import { CandadoPro, PantallaPlan, PruebaGratis } from "@/components/mi-plan";
import { DondeVender, MiProyecto } from "@/components/mi-proyecto";
import { MisMaterias } from "@/components/mis-materias";
import { LogoSvg, descargarLogo } from "@/components/logo";
import {
  ideasLogo,
  necesidades,
  textosRedes,
  tips,
  type Necesidad,
} from "@/content/ejemplo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// Las 4 pantallas de Mi espacio, que se cambian con el menú.
export type Seccion = "tips" | "logo" | "imagenes" | "web" | "crecer" | "guardados" | "plan" | "proyecto" | "vender";

type Pestana = "tips" | "logos" | "textos" | "productos" | "materia" | "milogo";

const tipoDePestana: Record<Exclude<Pestana, "milogo">, TipoGuardado> = {
  tips: "tip",
  logos: "logo",
  textos: "texto",
  productos: "producto",
  materia: "materia",
};

// Una tarjeta con su estrella para guardar o quitar de "Mis guardados".
function Tarjeta({
  titulo,
  texto,
  guardado,
  alTocar,
}: {
  titulo: string;
  texto: string;
  guardado: boolean;
  alTocar: () => void;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border-2 bg-white p-5" style={{ borderColor: borde }}>
      <div className="flex-1">
        <h4 className="mb-1 text-lg font-bold">{titulo}</h4>
        <p className="text-muted">{texto}</p>
      </div>
      <button
        type="button"
        onClick={alTocar}
        aria-label={guardado ? "Quitar de mis guardados" : "Guardar"}
        className="h-11 w-11 shrink-0 rounded-full text-2xl transition hover:scale-110"
        style={{ background: guardado ? principal : `${principal}26` }}
      >
        {guardado ? "⭐" : "☆"}
      </button>
    </div>
  );
}

// Aviso cuando todavía no ha contado de su emprendimiento.
function FaltaEmprendimiento({ que }: { que: string }) {
  return (
    <div className="rounded-3xl p-8 text-center" style={{ background: `${principal}26` }}>
      <p className="mb-4 text-lg font-semibold">Primero cuéntanos de tu emprendimiento para {que}.</p>
      <Link
        href="/mi-espacio"
        className="inline-block rounded-full px-8 py-3 font-extrabold"
        style={{ background: secundario, color: "#fff" }}
      >
        Ir a Mis tips →
      </Link>
    </div>
  );
}

export function MiEspacio({
  seccion,
  emprendimientoInicial,
  guardadosIniciales,
  tipsIAGuardados = [],
  tipsIAIniciales = null,
  logoInicial,
  webInicial,
  planInicial,
  pruebaInicial = null,
  pagoDemoUsado = false,
  materiasIniciales,
  monedaPreferida = "COP",
}: {
  emprendimientoInicial: Emprendimiento | null;
  guardadosIniciales: string[];
  tipsIAGuardados?: TipIA[];
  tipsIAIniciales?: TipIA[] | null;
  logoInicial: ConfigLogo | null;
  webInicial: { slug: string; config: ConfigWeb } | null;
  planInicial: MiPlan;
  pruebaInicial?: HerramientaPrueba | null;
  pagoDemoUsado?: boolean;
  materiasIniciales: string[];
  monedaPreferida?: string;
  seccion: Seccion;
}) {
  const [nombre, setNombre] = useState(emprendimientoInicial?.nombre ?? "");
  const [tipo, setTipo] = useState(emprendimientoInicial?.tipo ?? "");
  const [necesidad, setNecesidad] = useState<Necesidad>(
    emprendimientoInicial?.necesidad ?? "vender-mas",
  );
  // Si ya guardó su emprendimiento antes, mostramos sus tips de una vez.
  const [enviado, setEnviado] = useState<{ nombre: string; necesidad: Necesidad } | null>(
    emprendimientoInicial
      ? { nombre: emprendimientoInicial.nombre, necesidad: emprendimientoInicial.necesidad }
      : null,
  );
  const [guardados, setGuardados] = useState<string[]>(guardadosIniciales);
  const [pestana, setPestana] = useState<Pestana>("tips");
  const [guardando, iniciarGuardado] = useTransition();
  const [aviso, setAviso] = useState<string | null>(null);
  const [miLogo, setMiLogo] = useState<ConfigLogo | null>(logoInicial);
  const logoRef = useRef<SVGSVGElement>(null);
  const [plan, setPlan] = useState<MiPlan>(planInicial);
  // Sin Pro: qué herramienta eligió para probar gratis (logo o web). Solo puede una.
  const [prueba, setPrueba] = useState<HerramientaPrueba | null>(pruebaInicial);
  const puedeUsar = (h: HerramientaPrueba) => plan.esPro || prueba === h;

  // Tips que crea la IA para este emprendimiento (null = todavía no llegan).
  const [tipsIA, setTipsIA] = useState<TipIA[] | null>(tipsIAIniciales);
  const [falloIA, setFalloIA] = useState(false);
  const [pensandoTips, iniciarTips] = useTransition();
  const [misTipsIA, setMisTipsIA] = useState<TipIA[]>(tipsIAGuardados);
  const vistos = useRef<string[]>((tipsIAIniciales ?? []).map((t) => t.titulo));
  const reintento = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Le pide tips nuevos a la IA. Si está ocupada, lo vuelve a intentar solo una vez en 20 segundos.
  const pedirTips = (esReintento = false) => {
    if (reintento.current) clearTimeout(reintento.current);
    iniciarTips(async () => {
      setFalloIA(false);
      const nuevos = await crearTipsConIA(vistos.current).catch(() => null);
      if (nuevos) {
        vistos.current.push(...nuevos.map((t) => t.titulo));
        setTipsIA(nuevos);
        contar("tips_ia_creados", { cuantos: String(nuevos.length) });
      } else {
        setFalloIA(true);
        if (!esReintento) reintento.current = setTimeout(() => pedirTips(true), 20000);
      }
    });
  };

  // Solo la primera vez (o si cambió su emprendimiento) la IA crea los tips; después se muestran guardados.
  const nombreEnviado = enviado?.nombre;
  const necesidadEnviada = enviado?.necesidad;
  const primeraVez = useRef(true);
  useEffect(() => {
    const yaTiene = primeraVez.current && tipsIAIniciales;
    primeraVez.current = false;
    if (seccion === "tips" && nombreEnviado && !yaTiene) {
      vistos.current = [];
      pedirTips();
    }
    return () => {
      if (reintento.current) clearTimeout(reintento.current);
    };
    // Solo cuando cambia la pantalla o el emprendimiento, no en cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seccion, nombreEnviado, necesidadEnviada]);

  // Pone o quita la estrella: se ve al instante y se guarda en Supabase.
  const alternar = (id: string, tipoItem: TipoGuardado, tipIA?: TipIA) => {
    const estaba = guardados.includes(id);
    if (tipIA && !estaba) setMisTipsIA((a) => (a.some((t) => t.id === id) ? a : [...a, tipIA]));
    if (!estaba) contar("tip_guardado", { tipo: tipoItem, item: id });
    setGuardados((actuales) =>
      estaba ? actuales.filter((g) => g !== id) : [...actuales, id],
    );
    alternarGuardado(id, tipoItem, tipIA && { titulo: tipIA.titulo, texto: tipIA.texto }).catch(() => {
      // Si falla, deshacemos el cambio.
      setGuardados((actuales) =>
        estaba ? [...actuales, id] : actuales.filter((g) => g !== id),
      );
      setAviso("No pudimos guardar tu estrella. Intenta de nuevo.");
    });
  };

  const tipsDeMiNecesidad = enviado ? tips.filter((t) => t.categoria === enviado.necesidad) : [];

  const guardadosPorPestana = {
    tips: [...tips, ...misTipsIA].filter((t) => guardados.includes(t.id)),
    logos: ideasLogo.filter((l) => guardados.includes(l.id)),
    textos: textosRedes.filter((t) => guardados.includes(t.id)),
    productos: todasLasIdeasProductos.filter((p) => guardados.includes(p.id)),
    materia: todaLaMateriaPrima.filter((m) => guardados.includes(m.id)),
  };

  // Ideas de productos y materia prima según de qué es el emprendimiento.
  const categoria = enviado ? detectarCategoria(enviado.nombre, tipo) : "servicios";
  const misIdeasProductos = ideasProductos[categoria] ?? ideasProductos.servicios;
  const miMateriaPrima = materiaPrima[categoria] ?? materiaPrima.servicios;

  const pestanas: { id: Pestana; nombre: string; cuantos: number }[] = [
    { id: "tips", nombre: "Tips", cuantos: guardadosPorPestana.tips.length },
    { id: "logos", nombre: "Ideas de logo", cuantos: guardadosPorPestana.logos.length },
    { id: "textos", nombre: "Textos para redes", cuantos: guardadosPorPestana.textos.length },
    { id: "productos", nombre: "Productos nuevos", cuantos: guardadosPorPestana.productos.length },
    { id: "materia", nombre: "Materia prima", cuantos: guardadosPorPestana.materia.length },
    { id: "milogo", nombre: "Mi logo", cuantos: miLogo ? 1 : 0 },
  ];

  return (
    <div className="flex flex-col gap-10">
      {aviso && seccion !== "tips" && <p className="font-semibold text-red-600">{aviso}</p>}
      {/* Formulario */}
      {seccion === "tips" && (
      <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde }}>
        <h2 className="mb-1 text-2xl font-extrabold">Cuéntanos de tu emprendimiento</h2>
        <p className="mb-6 text-muted">Te damos tips pensados para tu negocio.</p>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setAviso(null);
            iniciarGuardado(async () => {
              try {
                await guardarEmprendimiento({ nombre, tipo, necesidad });
                contar("formulario_completado", { necesidad });
                setEnviado({ nombre: nombre.trim(), necesidad });
              } catch {
                setAviso("No pudimos guardar tu emprendimiento. Intenta de nuevo.");
              }
            });
          }}
        >
          <label className="flex flex-col gap-1 font-semibold">
            Nombre de tu emprendimiento
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              maxLength={100}
              placeholder="Ej: Postres de la Abuela"
              className="rounded-xl border-2 px-4 py-3 font-normal outline-none focus:border-current"
              style={{ borderColor: borde }}
            />
          </label>
          <label className="flex flex-col gap-1 font-semibold">
            ¿De qué es?
            <input
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              required
              placeholder="Comida, ropa, accesorios…"
              maxLength={100}
              className="rounded-xl border-2 px-4 py-3 font-normal outline-none focus:border-current"
              style={{ borderColor: borde }}
            />
          </label>
          <fieldset className="md:col-span-2">
            <legend className="mb-2 font-semibold">¿Qué necesitas?</legend>
            <div className="flex flex-wrap gap-2">
              {necesidades.map((n) => {
                const activa = necesidad === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setNecesidad(n.id)}
                    className="rounded-full border-2 px-5 py-2 font-semibold transition"
                    style={
                      activa
                        ? { background: secundario, borderColor: secundario, color: "#fff" }
                        : { borderColor: borde }
                    }
                  >
                    {n.nombre}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={guardando}
              className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
              style={{ background: principal, color: oscuro }}
            >
              {guardando ? "Guardando…" : "Ver mis tips →"}
            </button>
            {aviso && <p className="mt-3 font-semibold text-red-600">{aviso}</p>}
          </div>
        </form>
      </section>
      )}

      {/* Creador de logos */}
      {seccion === "plan" && <PantallaPlan plan={plan} pagoDemoUsado={pagoDemoUsado} alCambiar={setPlan} />}

      {seccion === "proyecto" && !plan.esPro && <CandadoPro que="Mi proyecto" />}
      {seccion === "proyecto" && plan.esPro &&
        (enviado ? <MiProyecto nombre={enviado.nombre} logo={miLogo} web={webInicial} /> : <FaltaEmprendimiento que="armar tu proyecto" />)}

      {seccion === "vender" && <DondeVender categoria={detectarCategoria(enviado?.nombre ?? nombre, tipo)} />}

      {seccion === "imagenes" && !plan.esPro && <CandadoPro que="Crear imágenes" />}
      {(seccion === "logo" || seccion === "web") && !plan.esPro && !prueba && (
        <PruebaGratis herramienta={seccion} alUsar={setPrueba} />
      )}
      {(seccion === "logo" || seccion === "web") && !plan.esPro && prueba && prueba !== seccion && (
        <CandadoPro
          que={seccion === "logo" ? "Crear tu logo" : "Tu página web"}
          detalle={`Ya usaste tu prueba gratis en ${prueba === "logo" ? "el creador de logos" : "el creador de páginas web"}.`}
        />
      )}

      {seccion === "logo" && puedeUsar("logo") &&
        (enviado ? (
          <CreadorLogo
            nombreInicial={enviado.nombre}
            tipoEmprendimiento={tipo}
            logoGuardado={miLogo}
            alGuardar={setMiLogo}
            soloPrueba={!plan.esPro}
          />
        ) : (
          <FaltaEmprendimiento que="crear tu logo" />
        ))}

      {/* Creador de imágenes */}
      {seccion === "imagenes" && plan.esPro &&
        (enviado ? (
          <CreadorImagen marcaInicial={enviado.nombre} tipoEmprendimiento={tipo} logo={miLogo} />
        ) : (
          <FaltaEmprendimiento que="crear tus imágenes" />
        ))}

      {/* Creador de página web */}
      {seccion === "web" && puedeUsar("web") &&
        (enviado ? (
          <CreadorWeb nombreInicial={enviado.nombre} logo={miLogo} webGuardada={webInicial} soloPrueba={!plan.esPro} monedaPreferida={monedaPreferida} />
        ) : (
          <FaltaEmprendimiento que="crear tu página web" />
        ))}

      {/* Resultados */}
      {seccion === "tips" && enviado && (
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="mb-1 text-2xl font-extrabold">Tips para {enviado.nombre} 💡</h2>
              <p className="text-muted">
                {pensandoTips
                  ? "🤖 La IA está pensando tips nuevos para tu negocio…"
                  : "Creados por la IA solo para ti. Toca la ☆ para guardar los que más te sirvan."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => pedirTips()}
              disabled={pensandoTips}
              className="rounded-full px-5 py-2 font-extrabold shadow transition hover:scale-105 disabled:opacity-50"
              style={{ background: principal, color: oscuro }}
            >
              {pensandoTips ? "Pensando…" : "🔄 Dame otros tips"}
            </button>
          </div>
          {falloIA && !pensandoTips && (
            <p className="mb-4 rounded-2xl p-4 text-sm" style={{ background: `${principal}26` }}>
              La IA gratis está muy ocupada ahorita 😅. Mientras tanto, aquí tienes unos tips. Lo vuelvo a intentar solo
              en unos segundos.
            </p>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            {pensandoTips && !tipsIA
              ? [0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-28 animate-pulse rounded-2xl" style={{ background: `${principal}26` }} />
                ))
              : tipsIA && !falloIA
                ? tipsIA.map((t) => (
                    <Tarjeta
                      key={t.id}
                      titulo={t.titulo}
                      texto={t.texto}
                      guardado={guardados.includes(t.id)}
                      alTocar={() => alternar(t.id, "tip", t)}
                    />
                  ))
                : tipsDeMiNecesidad.map((t) => (
                    <Tarjeta
                      key={t.id}
                      titulo={t.titulo}
                      texto={t.texto}
                      guardado={guardados.includes(t.id)}
                      alTocar={() => alternar(t.id, "tip")}
                    />
                  ))}
          </div>

          <h3 className="mb-4 mt-8 text-xl font-bold">🎨 Ideas de logo</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {ideasLogo.map((l) => (
              <Tarjeta
                key={l.id}
                titulo={l.titulo}
                texto={l.texto}
                guardado={guardados.includes(l.id)}
                alTocar={() => alternar(l.id, "logo")}
              />
            ))}
          </div>

          <h3 className="mb-4 mt-8 text-xl font-bold">📱 Textos para redes</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {textosRedes.map((t) => (
              <Tarjeta
                key={t.id}
                titulo={t.titulo}
                texto={t.texto}
                guardado={guardados.includes(t.id)}
                alTocar={() => alternar(t.id, "texto")}
              />
            ))}
          </div>
        </section>
      )}

      {/* Crecer */}
      {seccion === "crecer" && !enviado && <FaltaEmprendimiento que="darte ideas para crecer" />}
      {seccion === "crecer" && enviado && (
        <section>
          <h2 className="mb-1 text-2xl font-extrabold">💡 Ideas de productos nuevos</h2>
          <p className="mb-4 text-muted">Cosas nuevas que puedes vender para seguir creciendo.</p>
          <div className="grid gap-4 md:grid-cols-2">
            {misIdeasProductos.map((p) => (
              <Tarjeta
                key={p.id}
                titulo={p.titulo}
                texto={p.texto}
                guardado={guardados.includes(p.id)}
                alTocar={() => alternar(p.id, "producto")}
              />
            ))}
          </div>

          <div className="mt-10">
            <MisMaterias iniciales={materiasIniciales} />
          </div>

          <h2 className="mb-1 mt-10 text-2xl font-extrabold">📦 Consejos para comprar tu materia prima</h2>
          <p className="mb-4 text-muted">Consejos para conseguir tus materiales más baratos y mejores.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {miMateriaPrima.map((m) => (
              <Tarjeta
                key={m.id}
                titulo={m.titulo}
                texto={m.texto}
                guardado={guardados.includes(m.id)}
                alTocar={() => alternar(m.id, "materia")}
              />
            ))}
          </div>
        </section>
      )}

      {/* Socio de marketing */}
      {seccion === "tips" && (
      <section
        className="rounded-3xl p-6 text-white md:p-8"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <span
          className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold"
          style={{ background: principal, color: oscuro }}
        >
          ¡Ya está aquí!
        </span>
        <h2 className="mb-2 text-2xl font-extrabold">Tu socio de marketing 🎙️</h2>
        <p className="text-white/85">
          Habla con tu agente de IA: te da tips, te ayuda con tu slogan, tus textos para redes y
          tus ideas de logo. Toca <strong>“Hablar con mi socio”</strong> abajo a la derecha.
        </p>
      </section>

      )}

      {/* Mis guardados */}
      {seccion === "guardados" && (
      <section>
        <h2 className="mb-4 text-2xl font-extrabold">Mis guardados ⭐</h2>
        <div className="mb-5 flex flex-wrap gap-2">
          {pestanas.map((p) => {
            const activa = pestana === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPestana(p.id)}
                className="rounded-full border-2 px-5 py-2 font-semibold transition"
                style={
                  activa
                    ? { background: principal, borderColor: principal, color: oscuro }
                    : { borderColor: borde }
                }
              >
                {p.nombre} ({p.cuantos})
              </button>
            );
          })}
        </div>
        {pestana === "milogo" ? (
          miLogo ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border-2 bg-white p-6 md:flex-row md:justify-between" style={{ borderColor: borde }}>
              <LogoSvg config={miLogo} svgRef={logoRef} className="h-48 w-full max-w-md" />
              <button
                type="button"
                onClick={() => {
                  if (!logoRef.current) return;
                  descargarLogo(logoRef.current, miLogo.nombre)
                    .then(() => contar("logo_descargado", { plantilla: miLogo.plantilla }))
                    .catch(() => setAviso("No pudimos descargar tu logo. Intenta de nuevo."));
                }}
                className="shrink-0 rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
                style={{ background: secundario, color: "#fff" }}
              >
                ⬇️ Descargar
              </button>
            </div>
          ) : (
            <p className="rounded-2xl p-6 text-muted" style={{ background: `${principal}1a` }}>
              Todavía no tienes logo. Créalo arriba en “Crea tu logo 🎨”.
            </p>
          )
        ) : guardadosPorPestana[pestana].length === 0 ? (
          <p className="rounded-2xl p-6 text-muted" style={{ background: `${principal}1a` }}>
            Todavía no tienes nada guardado aquí. Toca la ☆ en lo que te guste.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {guardadosPorPestana[pestana].map((g) => (
              <Tarjeta
                key={g.id}
                titulo={g.titulo}
                texto={g.texto}
                guardado
                alTocar={() =>
                  alternar(g.id, tipoDePestana[pestana])
                }
              />
            ))}
          </div>
        )}
      </section>
      )}
    </div>
  );
}
