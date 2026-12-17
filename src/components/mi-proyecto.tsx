"use client";

import { useState } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import { LogoSvg } from "@/components/logo";
import { VistaPrevia } from "@/components/creador-web";
import { linkBase, type ConfigWeb } from "@/content/web";
import type { ConfigLogo } from "@/content/logos";
import { lugaresParaTodos, lugaresPorCategoria, linkMapas } from "@/content/vender";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

function boton(href: string, texto: string, fuerte = false) {
  return (
    <Link
      href={href}
      className="rounded-full px-5 py-2 font-bold transition hover:scale-[1.03]"
      style={fuerte ? { background: principal, color: oscuro } : { background: secundario, color: "#fff" }}
    >
      {texto}
    </Link>
  );
}

// "Mi proyecto": el logo y la página web juntos, con atajos para editarlos.
export function MiProyecto({
  nombre,
  logo,
  web,
}: {
  nombre: string;
  logo: ConfigLogo | null;
  web: { slug: string; config: ConfigWeb } | null;
}) {
  const [copiado, setCopiado] = useState(false);
  const link = web ? `${linkBase}/t/${web.slug}` : null;

  return (
    <div className="flex flex-col gap-6">
      <section
        className="flex flex-col items-center gap-4 rounded-3xl p-6 text-white md:flex-row md:p-8"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
          {logo ? <LogoSvg config={{ ...logo, plantilla: "sello" }} className="h-full w-full" /> : <span className="text-4xl">🚀</span>}
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm font-bold uppercase tracking-widest text-white/70">Mi proyecto</p>
          <h2 className="text-3xl font-extrabold">{nombre || "Mi emprendimiento"}</h2>
          <p className="mt-1 text-white/85">Tu logo y tu página web van juntos: el logo sale en tu web y en la pestaña del navegador.</p>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex flex-col gap-4 rounded-3xl border-2 p-6" style={{ borderColor: borde }}>
          <h3 className="text-2xl font-extrabold">🎨 Mi logo</h3>
          {logo ? (
            <div className="flex h-48 items-center justify-center rounded-2xl bg-white p-4">
              <LogoSvg config={logo} className="h-full w-full" />
            </div>
          ) : (
            <p className="flex h-48 items-center justify-center rounded-2xl text-center text-muted" style={{ background: `${principal}14` }}>
              Todavía no tienes logo.
            </p>
          )}
          <div className="flex flex-wrap gap-2">{boton("/mi-espacio/logo", logo ? "Editar mi logo" : "Crear mi logo", true)}</div>
        </section>

        <section className="flex flex-col gap-4 rounded-3xl border-2 p-6" style={{ borderColor: borde }}>
          <h3 className="text-2xl font-extrabold">🌐 Mi web</h3>
          {web ? (
            <div className="overflow-hidden rounded-2xl border" style={{ borderColor: borde }}>
              <VistaPrevia config={web.config} logo={logo} />
            </div>
          ) : (
            <p className="flex h-48 items-center justify-center rounded-2xl text-center text-muted" style={{ background: `${principal}14` }}>
              Todavía no has publicado tu web.
            </p>
          )}
          {link && (
            <div className="flex items-center gap-2 rounded-2xl p-3 text-sm" style={{ background: `${principal}22` }}>
              <span className="min-w-0 flex-1 truncate font-semibold">{link}</span>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(link).then(() => setCopiado(true))}
                className="shrink-0 rounded-full px-3 py-1 font-bold text-white"
                style={{ background: secundario }}
              >
                {copiado ? "¡Copiado!" : "Copiar"}
              </button>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {boton("/mi-espacio/web", web ? "Editar mi web" : "Crear mi web", true)}
            {web && (
              <a href={`/t/${web.slug}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-5 py-2 font-bold text-white" style={{ background: secundario }}>
                Ver mi web ↗
              </a>
            )}
          </div>
        </section>
      </div>

      <section className="rounded-3xl border-2 p-6" style={{ borderColor: borde, background: `${principal}14` }}>
        <h3 className="text-xl font-extrabold">🎙️ Pídele ayuda a tu socio de marketing</h3>
        <p className="mt-1 text-muted">Toca el botón del socio (abajo a la derecha) y dile, por ejemplo:</p>
        <ul className="mt-3 flex flex-col gap-1 font-semibold">
          <li>“Cambia mi logo a colores pastel y estilo elegante”</li>
          <li>“Mejora mi página web, ponle una frase más llamativa”</li>
          <li>“Agrega un producto nuevo a mi web”</li>
        </ul>
      </section>
    </div>
  );
}

// "Dónde vender": ferias, mercados y lugares, con un botón que abre Google Maps.
export function DondeVender({ categoria }: { categoria: string }) {
  const [ciudad, setCiudad] = useState("");
  const lugares = [...(lugaresPorCategoria[categoria] ?? []), ...lugaresParaTodos];
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-3xl border-2 p-6" style={{ borderColor: borde, background: `${principal}14` }}>
        <label className="flex flex-col gap-2">
          <span className="font-bold">¿En qué ciudad o barrio estás? (opcional)</span>
          <input
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value.slice(0, 60))}
            placeholder="Por ejemplo: Chapinero, Bogotá"
            className="rounded-2xl border-2 bg-white px-4 py-3"
            style={{ borderColor: borde }}
          />
          <span className="text-sm text-muted">Si lo dejas vacío, Google Maps busca cerca de donde estás. No lo guardamos.</span>
        </label>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        {lugares.map((l) => (
          <article key={l.id} className="flex flex-col gap-3 rounded-3xl border-2 bg-white p-6" style={{ borderColor: borde }}>
            <p className="text-4xl">{l.icono}</p>
            <h3 className="text-xl font-extrabold">{l.titulo}</h3>
            <p className="flex-1 text-muted">{l.texto}</p>
            <a
              href={linkMapas(l.busqueda, ciudad)}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start rounded-full px-5 py-2 font-bold transition hover:scale-[1.03]"
              style={{ background: principal, color: oscuro }}
            >
              📍 Buscar en Google Maps
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
