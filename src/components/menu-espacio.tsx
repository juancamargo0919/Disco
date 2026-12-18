"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { producto } from "@/content/producto";

const { principal, secundario, oscuro } = producto.colores;

export const opcionesMenu = [
  { href: "/mi-espacio/emprendimientos", nombre: "Mis emprendimientos", icono: "🏪" },
  { href: "/mi-espacio", nombre: "Mis tips", icono: "💡" },
  { href: "/mi-espacio/proyecto", nombre: "Mi proyecto", icono: "🗂️" },
  { href: "/mi-espacio/logo", nombre: "Mi logo", icono: "🎨" },
  { href: "/mi-espacio/imagenes", nombre: "Imágenes", icono: "🖼️" },
  { href: "/mi-espacio/web", nombre: "Mi web", icono: "🌐" },
  { href: "/mi-espacio/crecer", nombre: "Crecer", icono: "🚀" },
  { href: "/mi-espacio/contador", nombre: "Mi contador", icono: "💰" },
  { href: "/mi-espacio/vender", nombre: "Dónde vender", icono: "📍" },
  { href: "/mi-espacio/guardados", nombre: "Guardados", icono: "⭐" },
  { href: "/mi-espacio/plan", nombre: "Mi plan", icono: "💳" },
  { href: "/mi-espacio/configuracion", nombre: "Configuración", icono: "⚙️" },
];

// El menú de Mi espacio: un botón ☰ que abre un panel con letras grandes.
// El panel sale desde la derecha, en celular y en computador.
export function MenuEspacio() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const actual = opcionesMenu.find((o) => o.href === ruta);

  // Mientras el panel está abierto, la página de atrás no se mueve. Con Esc se cierra.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    const conEsc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", conEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", conEsc);
    };
  }, [abierto]);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-bold transition hover:bg-white/10"
        aria-label="Abrir menú"
      >
        <span className="text-lg leading-none">☰</span>
        <span className="hidden sm:inline">{actual ? `${actual.icono} ${actual.nombre}` : "Menú"}</span>
        <span className="sm:hidden">Menú</span>
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Fondo oscuro: al tocarlo se cierra */}
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setAbierto(false)}
            className="menu-fondo absolute inset-0 bg-black/40"
          />
          <div
            className="menu-panel relative flex h-full w-[85%] max-w-md flex-col overflow-y-auto bg-white px-6 py-6 shadow-2xl md:px-10"
            style={{ color: oscuro }}
          >
            <div className="flex items-center justify-between border-b-2 pb-6" style={{ borderColor: `${secundario}22` }}>
              <Link href="/mi-cuenta" onClick={() => setAbierto(false)} className="text-2xl font-extrabold">
                Mi cuenta
              </Link>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                aria-label="Cerrar menú"
                className="flex h-14 w-14 items-center justify-center rounded-full text-2xl font-bold transition hover:scale-105"
                style={{ background: principal, color: oscuro }}
              >
                ✕
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-6" aria-label="Menú de Mi espacio">
              <Link href="/" onClick={() => setAbierto(false)} className="text-3xl font-extrabold transition hover:opacity-70 md:text-4xl">
                Inicio
              </Link>
              {opcionesMenu.map((o) => {
                const activa = ruta === o.href;
                return (
                  <Link
                    key={o.href}
                    href={o.href}
                    onClick={() => setAbierto(false)}
                    aria-current={activa ? "page" : undefined}
                    className="text-3xl font-extrabold transition hover:opacity-70 md:text-4xl"
                    style={activa ? { color: secundario } : undefined}
                  >
                    {o.nombre}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
