"use client";

import { useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { guardarMaterias } from "@/app/mi-espacio/acciones";
import { tiendasMateria } from "@/content/vender";
import { revisarPrecios, type Precio } from "@/app/mi-espacio/precios";
import { contar } from "@/lib/metricas";

const pesos = (n: number) => `$${n.toLocaleString("es-CO")}`;

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// El cliente escribe qué materia prima compra y Disco le da botones para buscarla en tiendas famosas.
export function MisMaterias({ iniciales }: { iniciales: string[] }) {
  const [materias, setMaterias] = useState<string[]>(iniciales);
  const [nueva, setNueva] = useState("");
  const [guardando, iniciar] = useTransition();
  const [error, setError] = useState<string | null>(null);
  // Precios que Disco encontró para cada materia prima (null = todavía buscando).
  const [precios, setPrecios] = useState<Record<string, Precio[] | null>>({});

  const revisar = async (m: string) => {
    setPrecios((p) => ({ ...p, [m]: null }));
    contar("precios_revisados");
    try {
      const r = await revisarPrecios(m);
      setPrecios((p) => ({ ...p, [m]: r }));
    } catch {
      setPrecios((p) => ({ ...p, [m]: [] }));
    }
  };

  const guardar = (lista: string[]) =>
    iniciar(async () => {
      try {
        setMaterias(await guardarMaterias(lista));
        setError(null);
      } catch {
        setError("No pudimos guardar tu lista. Intenta de nuevo.");
      }
    });

  const agregar = () => {
    const m = nueva.trim().toLowerCase();
    if (!m || materias.includes(m) || materias.length >= 12) return;
    setNueva("");
    guardar([...materias, m]);
  };

  return (
    <section className="rounded-3xl border-2 p-6" style={{ borderColor: borde, background: `${principal}14` }}>
      <h2 className="text-2xl font-extrabold">🛒 Mi materia prima</h2>
      <p className="mt-1 text-muted">
        Escribe lo que compras para tu negocio. Disco revisa los precios en Carulla, Olímpica y Jumbo, y te deja buscar en D1,
        Éxito y más.
      </p>
      <div className="mt-4 flex gap-2">
        <input
          value={nueva}
          onChange={(e) => setNueva(e.target.value.slice(0, 40))}
          onKeyDown={(e) => e.key === "Enter" && agregar()}
          placeholder="Por ejemplo: harina, tela, cajas"
          className="min-w-0 flex-1 rounded-2xl border-2 bg-white px-4 py-3"
          style={{ borderColor: borde }}
        />
        <button
          type="button"
          onClick={agregar}
          disabled={guardando}
          className="shrink-0 rounded-full px-6 py-3 font-extrabold"
          style={{ background: principal, color: oscuro }}
        >
          Agregar
        </button>
      </div>
      {error && <p className="mt-2 font-semibold text-red-600">{error}</p>}
      {materias.length === 0 && <p className="mt-4 text-sm text-muted">Todavía no has agregado nada.</p>}
      <div className="mt-5 flex flex-col gap-4">
        {materias.map((m) => (
          <div key={m} className="rounded-2xl border-2 bg-white p-4" style={{ borderColor: borde }}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold capitalize">{m}</h3>
              <button
                type="button"
                onClick={() => guardar(materias.filter((x) => x !== m))}
                className="text-sm font-bold text-muted underline"
                aria-label={`Quitar ${m}`}
              >
                Quitar
              </button>
            </div>
            {!(m in precios) ? (
              <button
                type="button"
                onClick={() => revisar(m)}
                className="mb-3 rounded-full px-5 py-2 font-extrabold text-white transition hover:scale-[1.03]"
                style={{ background: secundario }}
              >
                🔍 Revisar precios
              </button>
            ) : precios[m] === null ? (
              <p className="mb-3 font-semibold text-muted">🔍 Disco está revisando las tiendas…</p>
            ) : precios[m]!.length === 0 ? (
              <p className="mb-3 text-sm text-muted">
                No encontramos &quot;{m}&quot; en Carulla, Olímpica ni Jumbo. Búscalo en las otras tiendas 👇
              </p>
            ) : (
              <div className="mb-4">
                <p className="mb-2 text-sm font-bold">Precios que encontró Disco (del más barato al más caro):</p>
                <div className="flex flex-col gap-2">
                  {precios[m]!.map((p, i) => (
                    <a
                      key={p.link}
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-2xl border-2 p-2 transition hover:scale-[1.01]"
                      style={i === 0 ? { borderColor: secundario, background: `${principal}22` } : { borderColor: borde }}
                    >
                      {p.foto ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.foto} alt="" className="h-12 w-12 shrink-0 rounded-xl object-contain" />
                      ) : (
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center text-2xl">🛒</span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{p.producto}</span>
                        <span className="text-xs text-muted">{p.tienda}</span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block font-extrabold">{pesos(p.precio)}</span>
                        {i === 0 && (
                          <span className="text-xs font-bold" style={{ color: secundario }}>
                            💰 Más barato
                          </span>
                        )}
                      </span>
                    </a>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">Precios de la página de cada tienda hoy. Pueden cambiar según tu ciudad.</p>
              </div>
            )}
            <p className="mb-2 text-sm font-bold">Buscar en otras tiendas:</p>
            <div className="flex flex-wrap gap-2">
              {tiendasMateria.map((t) => (
                <a
                  key={t.id}
                  href={t.buscar(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-4 py-2 text-sm font-bold transition hover:scale-[1.04]"
                  style={{ background: t.color, color: t.texto }}
                >
                  {t.nombre}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Disco solo busca el nombre de tu materia prima. No ve tu ubicación ni tus compras.</p>
    </section>
  );
}
