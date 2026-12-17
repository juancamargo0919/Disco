"use client";

import { useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { guardarMaterias } from "@/app/mi-espacio/acciones";
import { tiendasMateria } from "@/content/vender";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// El cliente escribe qué materia prima compra y Disco le da botones para buscarla en tiendas famosas.
export function MisMaterias({ iniciales }: { iniciales: string[] }) {
  const [materias, setMaterias] = useState<string[]>(iniciales);
  const [nueva, setNueva] = useState("");
  const [guardando, iniciar] = useTransition();
  const [error, setError] = useState<string | null>(null);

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
      <p className="mt-1 text-muted">Escribe lo que compras para tu negocio y búscalo en tiendas famosas o cerca de ti.</p>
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
      <p className="mt-4 text-xs text-muted">Los botones abren la página de cada tienda. Disco no ve tu ubicación ni tus compras.</p>
    </section>
  );
}
