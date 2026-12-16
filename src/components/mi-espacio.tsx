"use client";

import { useState } from "react";
import { producto } from "@/content/producto";
import {
  emprendimientoEjemplo,
  ideasLogo,
  necesidades,
  textosRedes,
  tips,
  type Necesidad,
} from "@/content/ejemplo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

type Pestana = "tips" | "logos" | "textos";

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

export function MiEspacio() {
  const [nombre, setNombre] = useState(emprendimientoEjemplo.nombre);
  const [tipo, setTipo] = useState(emprendimientoEjemplo.tipo);
  const [necesidad, setNecesidad] = useState<Necesidad>(emprendimientoEjemplo.necesidad);
  const [enviado, setEnviado] = useState<{ nombre: string; necesidad: Necesidad } | null>(null);
  const [guardados, setGuardados] = useState<string[]>([]);
  const [pestana, setPestana] = useState<Pestana>("tips");

  const alternar = (id: string) =>
    setGuardados((actuales) =>
      actuales.includes(id) ? actuales.filter((g) => g !== id) : [...actuales, id],
    );

  const tipsDeMiNecesidad = enviado ? tips.filter((t) => t.categoria === enviado.necesidad) : [];

  const guardadosPorPestana = {
    tips: tips.filter((t) => guardados.includes(t.id)),
    logos: ideasLogo.filter((l) => guardados.includes(l.id)),
    textos: textosRedes.filter((t) => guardados.includes(t.id)),
  };

  const pestanas: { id: Pestana; nombre: string }[] = [
    { id: "tips", nombre: "Tips" },
    { id: "logos", nombre: "Ideas de logo" },
    { id: "textos", nombre: "Textos para redes" },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Formulario */}
      <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde }}>
        <h2 className="mb-1 text-2xl font-extrabold">Cuéntanos de tu emprendimiento</h2>
        <p className="mb-6 text-muted">Te damos tips pensados para tu negocio.</p>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setEnviado({ nombre, necesidad });
          }}
        >
          <label className="flex flex-col gap-1 font-semibold">
            Nombre de tu emprendimiento
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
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
              className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
              style={{ background: principal, color: oscuro }}
            >
              Ver mis tips →
            </button>
          </div>
        </form>
      </section>

      {/* Resultados */}
      {enviado && (
        <section>
          <h2 className="mb-1 text-2xl font-extrabold">Tips para {enviado.nombre} 💡</h2>
          <p className="mb-5 text-muted">Toca la ☆ para guardar los que más te sirvan.</p>
          <div className="grid gap-4 md:grid-cols-2">
            {tipsDeMiNecesidad.map((t) => (
              <Tarjeta
                key={t.id}
                titulo={t.titulo}
                texto={t.texto}
                guardado={guardados.includes(t.id)}
                alTocar={() => alternar(t.id)}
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
                alTocar={() => alternar(l.id)}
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
                alTocar={() => alternar(t.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Socio de marketing */}
      <section
        className="rounded-3xl p-6 text-white md:p-8"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <span
          className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold"
          style={{ background: principal, color: oscuro }}
        >
          Muy pronto
        </span>
        <h2 className="mb-2 text-2xl font-extrabold">Tu socio de marketing 🎙️</h2>
        <p className="text-white/85">
          Aquí vas a poder hablar con tu agente de IA: te dará tips, te ayudará con tu slogan, tus
          textos para redes y tus ideas de logo.
        </p>
      </section>

      {/* Mis guardados */}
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
                {p.nombre} ({guardadosPorPestana[p.id].length})
              </button>
            );
          })}
        </div>
        {guardadosPorPestana[pestana].length === 0 ? (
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
                alTocar={() => alternar(g.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
