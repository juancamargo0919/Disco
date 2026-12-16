"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { producto } from "@/content/producto";

const { principal, secundario, oscuro } = producto.colores;

export const opcionesMenu = [
  { href: "/mi-espacio", nombre: "Mis tips", icono: "💡" },
  { href: "/mi-espacio/logo", nombre: "Mi logo", icono: "🎨" },
  { href: "/mi-espacio/crecer", nombre: "Crecer", icono: "🚀" },
  { href: "/mi-espacio/guardados", nombre: "Guardados", icono: "⭐" },
];

// El menú de Mi espacio: en computador se ve en una fila; en celular se abre como un panel.
export function MenuEspacio() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  // Mientras el panel está abierto, la página de atrás no se mueve.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <>
      {/* Computador: fila de opciones */}
      <nav className="hidden items-center gap-1 rounded-full bg-white/10 p-1 md:flex" aria-label="Menú de Mi espacio">
        {opcionesMenu.map((o) => {
          const activa = ruta === o.href;
          return (
            <Link
              key={o.href}
              href={o.href}
              className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white/15"
              style={activa ? { background: principal, color: oscuro } : undefined}
            >
              {o.icono} {o.nombre}
            </Link>
          );
        })}
        <Link href="/mi-cuenta" className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white/15">
          Mi cuenta
        </Link>
      </nav>

      {/* Celular: botón que abre el panel */}
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-bold md:hidden"
        aria-label="Abrir menú"
      >
        <span className="text-lg leading-none">☰</span> Menú
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white px-6 py-6 md:hidden" style={{ color: oscuro }}>
          <div className="flex items-center justify-between border-b-2 pb-6" style={{ borderColor: `${secundario}22` }}>
            <Link href="/mi-cuenta" onClick={() => setAbierto(false)} className="text-2xl font-extrabold">
              Mi cuenta
            </Link>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar menú"
              className="flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold"
              style={{ background: principal, color: oscuro }}
            >
              ✕
            </button>
          </div>
          <nav className="mt-8 flex flex-col gap-7" aria-label="Menú de Mi espacio">
            <Link href="/" onClick={() => setAbierto(false)} className="text-4xl font-extrabold">
              Inicio
            </Link>
            {opcionesMenu.map((o) => {
              const activa = ruta === o.href;
              return (
                <Link
                  key={o.href}
                  href={o.href}
                  onClick={() => setAbierto(false)}
                  className="text-4xl font-extrabold"
                  style={activa ? { color: secundario } : undefined}
                >
                  {o.nombre}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
