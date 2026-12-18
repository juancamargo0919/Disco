"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import type { MiEmprendimiento } from "@/lib/espacio";
import { borrarEmprendimiento, cambiarEmprendimiento, crearEmprendimiento } from "@/app/mi-espacio/mis-emprendimientos";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// La pantalla "Mis emprendimientos": la lista, cuál está elegido, crear uno nuevo y borrar.
export function MisEmprendimientos({
  lista,
  activa,
  limite,
  esBusiness,
}: {
  lista: MiEmprendimiento[];
  activa: string;
  limite: number;
  esBusiness: boolean;
}) {
  const [ocupado, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<string | null>(null);
  const lleno = lista.length >= limite && lista.every((e) => e.nombre);

  // Después de cambiar, recargamos Mi espacio para que todo muestre el emprendimiento elegido.
  const irA = (ruta: string) => window.location.assign(ruta);

  const nuevo = () =>
    iniciar(async () => {
      setMensaje(null);
      try {
        const r = await crearEmprendimiento();
        if ("limite" in r) {
          setMensaje(`Llegaste a tu límite de ${r.limite} emprendimientos.`);
          return;
        }
        irA("/mi-espacio");
      } catch {
        setMensaje("No pudimos crear tu emprendimiento. Intenta de nuevo.");
      }
    });

  const cambiar = (clave: string) =>
    iniciar(async () => {
      try {
        await cambiarEmprendimiento(clave);
        irA("/mi-espacio");
      } catch {
        setMensaje("No pudimos cambiar de emprendimiento. Intenta de nuevo.");
      }
    });

  const borrar = (e: MiEmprendimiento) => {
    if (!window.confirm(`¿Seguro que quieres borrar "${e.nombre ?? "este emprendimiento"}"? Se borran su logo, su web y sus guardados, y no se puede deshacer.`)) return;
    iniciar(async () => {
      try {
        await borrarEmprendimiento(e.clave);
        irA("/mi-espacio/emprendimientos");
      } catch {
        setMensaje("No pudimos borrarlo. Intenta de nuevo.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="text-lg">
        Tienes <strong>{lista.length}</strong> de <strong>{limite}</strong> emprendimientos.
        {esBusiness ? " ⭐ Disco Business" : ""}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {lista.map((e) => {
          const elegido = e.clave === activa;
          return (
            <div
              key={e.clave}
              className="flex flex-col gap-3 rounded-3xl border-2 p-6"
              style={elegido ? { borderColor: secundario, background: `${principal}22` } : { borderColor: borde }}
            >
              <div className="flex items-start justify-between gap-3">
                <span>
                  <span className="block text-2xl font-extrabold">🏪 {e.nombre ?? "Nuevo emprendimiento"}</span>
                  <span className="text-muted">{e.tipo ?? "Todavía no nos has contado de qué es."}</span>
                </span>
                {elegido && (
                  <span className="shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: secundario }}>
                    ✅ Trabajando aquí
                  </span>
                )}
              </div>
              <div className="mt-auto flex flex-wrap gap-2">
                {elegido ? (
                  <Link href="/mi-espacio" className="rounded-full px-5 py-2 font-bold" style={{ background: principal, color: oscuro }}>
                    Ir a Mi espacio →
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={ocupado}
                    onClick={() => cambiar(e.clave)}
                    className="rounded-full px-5 py-2 font-bold text-white transition hover:scale-[1.03]"
                    style={{ background: secundario }}
                  >
                    Trabajar en este
                  </button>
                )}
                {!e.principal && (
                  <button
                    type="button"
                    disabled={ocupado}
                    onClick={() => borrar(e)}
                    className="rounded-full border-2 px-5 py-2 font-bold text-red-600"
                    style={{ borderColor: borde }}
                  >
                    🗑️ Borrar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {lleno ? (
        <div className="rounded-3xl border-2 p-6 text-center" style={{ borderColor: borde }}>
          <p className="text-lg font-bold">Llegaste a tu límite de {limite} emprendimientos.</p>
          {!esBusiness && (
            <p className="mt-2 text-muted">
              Con <strong>Disco Business</strong> ($19.99 al mes) puedes tener hasta 5.{" "}
              <Link href="/mi-espacio/plan" className="font-bold underline">
                Ver planes
              </Link>
            </p>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={nuevo}
          disabled={ocupado}
          className="self-start rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
          style={{ background: principal, color: oscuro }}
        >
          {ocupado ? "Un momento…" : "➕ Nuevo emprendimiento"}
        </button>
      )}
      {mensaje && <p className="font-semibold text-red-600">{mensaje}</p>}
    </div>
  );
}
