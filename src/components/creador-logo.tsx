"use client";

import { useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { guardarLogo } from "@/app/mi-espacio/acciones";
import { contar } from "@/lib/metricas";
import {
  estilosLogo,
  iconosLogo,
  paletasLogo,
  plantillasLogo,
  type ConfigLogo,
  type EstiloLogo,
  type IconoLogo,
  type PlantillaLogo,
} from "@/content/logos";
import { LogoSvg, dibujosIconos } from "@/components/logo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// El creador de logos: el cliente elige estilo, colores e ícono y ve 3 opciones al instante.
export function CreadorLogo({
  nombreInicial,
  logoGuardado,
  alGuardar,
}: {
  nombreInicial: string;
  logoGuardado: ConfigLogo | null;
  alGuardar: (logo: ConfigLogo) => void;
}) {
  const [nombre, setNombre] = useState(logoGuardado?.nombre ?? nombreInicial);
  const [estilo, setEstilo] = useState<EstiloLogo>(logoGuardado?.estilo ?? "divertido");
  const [color1, setColor1] = useState(logoGuardado?.color1 ?? paletasLogo[0][0]);
  const [color2, setColor2] = useState(logoGuardado?.color2 ?? paletasLogo[0][1]);
  const [icono, setIcono] = useState<IconoLogo>(logoGuardado?.icono ?? "pastel");
  const [elegida, setElegida] = useState<PlantillaLogo | null>(null);
  const [guardando, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<{ texto: string; bien: boolean } | null>(null);

  const config = (plantilla: PlantillaLogo): ConfigLogo => ({
    nombre: nombre.trim() || nombreInicial,
    estilo,
    color1,
    color2,
    icono,
    plantilla,
  });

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

  const chip = (activo: boolean) =>
    activo
      ? { background: secundario, borderColor: secundario, color: "#fff" }
      : { borderColor: borde };

  return (
    <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde }}>
      <h2 className="mb-1 text-2xl font-extrabold">Crea tu logo 🎨</h2>
      <p className="mb-6 text-muted">Elige cómo lo quieres y te mostramos 3 opciones al instante.</p>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="flex flex-col gap-1 font-semibold">
          Nombre en el logo
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={40}
            className="rounded-xl border-2 px-4 py-3 font-normal outline-none focus:border-current"
            style={{ borderColor: borde }}
          />
        </label>

        <fieldset>
          <legend className="mb-2 font-semibold">Estilo</legend>
          <div className="flex flex-wrap gap-2">
            {estilosLogo.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => setEstilo(e.id)}
                className="rounded-full border-2 px-4 py-2 font-semibold transition"
                style={chip(estilo === e.id)}
              >
                {e.nombre}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 font-semibold">Colores</legend>
          <div className="flex flex-wrap items-center gap-2">
            {paletasLogo.map(([a, b]) => {
              const activa = a === color1 && b === color2;
              return (
                <button
                  key={a + b}
                  type="button"
                  aria-label={`Colores ${a} y ${b}`}
                  onClick={() => {
                    setColor1(a);
                    setColor2(b);
                  }}
                  className="h-10 w-10 rounded-full border-2 transition hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${a} 50%, ${b} 50%)`,
                    borderColor: activa ? oscuro : borde,
                    outline: activa ? `3px solid ${principal}` : "none",
                  }}
                />
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-4 text-sm text-muted">
            <span>O elige los tuyos:</span>
            <label className="flex items-center gap-1">
              Fondo
              <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-8 w-10 cursor-pointer" />
            </label>
            <label className="flex items-center gap-1">
              Letras
              <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-8 w-10 cursor-pointer" />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 font-semibold">Ícono</legend>
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
            {iconosLogo.map((i) => {
              const Dibujo = dibujosIconos[i.id];
              const activo = icono === i.id;
              return (
                <button
                  key={i.id}
                  type="button"
                  title={i.nombre}
                  aria-label={i.nombre}
                  onClick={() => setIcono(i.id)}
                  className="flex aspect-square items-center justify-center rounded-xl border-2 transition hover:scale-105"
                  style={activo ? { background: principal, borderColor: principal } : { borderColor: borde }}
                >
                  <Dibujo size={22} color={oscuro} />
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <h3 className="mb-3 mt-8 text-xl font-bold">Tus 3 opciones</h3>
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
        <button
          type="button"
          onClick={elegir}
          disabled={guardando}
          className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
          style={{ background: principal, color: oscuro }}
        >
          {guardando ? "Guardando…" : "Elegir este logo"}
        </button>
        <span className="text-sm text-muted">Muy pronto: logos dibujados con IA por $4.99 ✨</span>
      </div>
      {mensaje && (
        <p className={`mt-3 font-semibold ${mensaje.bien ? "text-green-700" : "text-red-600"}`}>{mensaje.texto}</p>
      )}
    </section>
  );
}
