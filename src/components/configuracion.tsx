"use client";

import { useState, useTransition, type ReactNode } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import { monedasWeb } from "@/content/web";
import { claseApariencia, type Apariencia, type Preferencias } from "@/content/preferencias";
import type { Idioma } from "@/content/idiomas";
import { guardarIdioma } from "@/app/idioma";
import { cerrarSesion, guardarPreferencia } from "@/app/mi-espacio/configuracion";

const { principal, secundario, oscuro } = producto.colores;

type Props = {
  nombre: string;
  correo: string;
  plan: { nombre: string; vence: string | null; esPro: boolean };
  emprendimientos: { actual: string; cantidad: number };
  inicial: Preferencias;
  idioma: Idioma;
};

function Tarjeta({ icono, titulo, children }: { icono: string; titulo: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold">
        {icono} {titulo}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const botonSecundario = "inline-block rounded-full border-2 px-5 py-2.5 text-sm font-bold transition hover:scale-[1.03]";

// Configuración: cuenta, plan, emprendimientos, correos, moneda, apariencia e idioma.
export function Configuracion({ nombre, correo, plan, emprendimientos, inicial, idioma }: Props) {
  const [prefs, setPrefs] = useState<Preferencias>(inicial);
  const [lengua, setLengua] = useState<Idioma>(idioma);
  const [aviso, setAviso] = useState<string | null>(null);
  const [, iniciar] = useTransition();

  function cambiar(cambio: Partial<Preferencias>) {
    const antes = prefs;
    setPrefs({ ...prefs, ...cambio });
    // La apariencia se ve al instante, sin esperar a recargar.
    if (cambio.apariencia) pintar(cambio.apariencia);
    iniciar(async () => {
      try {
        await guardarPreferencia(cambio);
        setAviso("✅ Guardado");
        setTimeout(() => setAviso(null), 2000);
      } catch {
        setPrefs(antes);
        if (cambio.apariencia) pintar(antes.apariencia);
        setAviso("No se pudo guardar. Intenta otra vez.");
      }
    });
  }

  // El idioma de la página de inicio de Disco.
  function cambiarIdioma(nuevo: Idioma) {
    if (nuevo === lengua) return;
    const antes = lengua;
    setLengua(nuevo);
    iniciar(async () => {
      try {
        await guardarIdioma(nuevo);
        setAviso("✅ Guardado");
        setTimeout(() => setAviso(null), 2000);
      } catch {
        setLengua(antes);
        setAviso("No se pudo guardar. Intenta otra vez.");
      }
    });
  }

  return (
    <div className="grid gap-5 md:grid-cols-2" style={{ color: "inherit" }}>
      {aviso && (
        <p
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-3 font-bold shadow-xl"
          style={{ background: principal, color: oscuro }}
        >
          {aviso}
        </p>
      )}

      <Tarjeta icono="👤" titulo="Mi cuenta">
        <p className="font-bold">{nombre}</p>
        <p className="text-muted break-all">{correo}</p>
        <form action={cerrarSesion} className="mt-4">
          <button type="submit" className={botonSecundario} style={{ borderColor: "#E5484D", color: "#E5484D" }}>
            Cerrar sesión
          </button>
        </form>
      </Tarjeta>

      <Tarjeta icono="💳" titulo="Mi plan">
        <p className="text-2xl font-extrabold" style={{ color: secundario }}>
          {plan.nombre}
        </p>
        <p className="text-muted">{plan.vence ?? "Sin fecha de vencimiento"}</p>
        <Link href="/mi-espacio/plan" className={`${botonSecundario} mt-4`} style={{ borderColor: secundario, color: secundario }}>
          Ver planes
        </Link>
      </Tarjeta>

      <Tarjeta icono="🏪" titulo="Mis emprendimientos">
        <p className="font-bold">Trabajando en: {emprendimientos.actual}</p>
        <p className="text-muted">
          Tienes {emprendimientos.cantidad} {emprendimientos.cantidad === 1 ? "emprendimiento" : "emprendimientos"}.
        </p>
        <Link
          href="/mi-espacio/emprendimientos"
          className={`${botonSecundario} mt-4`}
          style={{ borderColor: secundario, color: secundario }}
        >
          Cambiar o crear
        </Link>
      </Tarjeta>

      <Tarjeta icono="🔔" titulo="Notificaciones">
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <span>
            <span className="block font-bold">Recibir correos de Disco</span>
            <span className="text-sm text-muted">Bienvenida, consejos y novedades.</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={prefs.correos}
            aria-label="Recibir correos de Disco"
            onClick={() => cambiar({ correos: !prefs.correos })}
            className="relative h-8 w-14 shrink-0 rounded-full transition"
            style={{ background: prefs.correos ? "#1E9E5A" : "#CBD5E1" }}
          >
            <span
              className="absolute top-1 h-6 w-6 rounded-full bg-[#FFFFFF] shadow transition-all"
              style={{ left: prefs.correos ? "1.75rem" : "0.25rem" }}
            />
          </button>
        </label>
      </Tarjeta>

      <Tarjeta icono="💱" titulo="Moneda preferida">
        <p className="mb-3 text-sm text-muted">Sale elegida en Mi contador y al crear tu web.</p>
        <select
          value={prefs.moneda}
          onChange={(e) => cambiar({ moneda: e.target.value })}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 font-semibold"
          aria-label="Moneda preferida"
        >
          {monedasWeb.map((m) => (
            <option key={m.id} value={m.id}>
              {m.id} · {m.nombre}
            </option>
          ))}
        </select>
      </Tarjeta>

      <Tarjeta icono="🌓" titulo="Apariencia">
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Apariencia">
          {(
            [
              ["clara", "☀️", "Clara"],
              ["oscura", "🌙", "Oscura"],
              ["auto", "📱", "Automática"],
            ] as [Apariencia, string, string][]
          ).map(([id, icono, texto]) => {
            const activa = prefs.apariencia === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={activa}
                onClick={() => cambiar({ apariencia: id })}
                className="rounded-2xl border-2 px-2 py-3 text-sm font-bold transition"
                style={activa ? { borderColor: principal, background: principal, color: oscuro } : { borderColor: "var(--border)" }}
              >
                <span className="block text-xl">{icono}</span>
                {texto}
              </button>
            );
          })}
        </div>
      </Tarjeta>

      <Tarjeta icono="🌍" titulo="Idioma">
        <p className="mb-3 text-sm text-muted">El idioma de la página de inicio de Disco.</p>
        <div className="flex flex-col gap-2" role="radiogroup" aria-label="Idioma">
          {(
            [
              ["es", "🇪🇸", "Español"],
              ["en", "🇺🇸", "English"],
            ] as [Idioma, string, string][]
          ).map(([id, bandera, texto]) => {
            const activo = lengua === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => cambiarIdioma(id)}
                className="flex items-center justify-between rounded-2xl border-2 px-4 py-3 font-bold transition"
                style={activo ? { borderColor: principal } : { borderColor: "var(--border)" }}
              >
                <span>
                  {bandera} {texto}
                </span>
                {activo && <span>✓</span>}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-muted">Mi espacio sigue en español por ahora.</p>
      </Tarjeta>
    </div>
  );
}

// Cambia la clase de Mi espacio para que se vea claro u oscuro al instante.
function pintar(a: Apariencia) {
  const raiz = document.querySelector("[data-espacio]");
  if (!raiz) return;
  raiz.classList.remove("disco-oscuro", "disco-auto");
  const clase = claseApariencia(a);
  if (clase) raiz.classList.add(clase);
}
