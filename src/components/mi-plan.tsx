"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import { activarPrueba } from "@/app/mi-espacio/acciones";
import { contar } from "@/lib/metricas";
import type { MiPlan } from "@/lib/datos";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// Las formas de pago más usadas en Colombia. Se mostrarán activas cuando Disco tenga un servicio de pagos.
const formasDePago = [
  { nombre: "Nequi", color: "#DA0081", texto: "#FFFFFF" },
  { nombre: "Daviplata", color: "#ED1C27", texto: "#FFFFFF" },
  { nombre: "PSE", color: "#FFFFFF", texto: "#0B4A8B" },
  { nombre: "Bancolombia", color: "#FDDA24", texto: "#2C2A29" },
  { nombre: "💳 Tarjeta", color: "#FFFFFF", texto: "#0B1F4D" },
  { nombre: "Efecty", color: "#FFD100", texto: "#1A1A1A" },
];

// Aviso con candado para las funciones de Disco Pro.
export function CandadoPro({ que }: { que: string }) {
  return (
    <section
      className="flex flex-col items-center gap-4 rounded-3xl p-10 text-center text-white"
      style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full text-4xl" style={{ background: principal }}>
        🔒
      </span>
      <h2 className="text-3xl font-extrabold">{que} es parte de Disco Pro</h2>
      <p className="max-w-lg text-lg text-white/85">
        Crea tu logo, tus imágenes de publicidad y tu página web con link propio. Pruébalo gratis 7 días.
      </p>
      <Link
        href="/mi-espacio/plan"
        className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.04]"
        style={{ background: principal, color: oscuro }}
      >
        Ver Disco Pro ⭐
      </Link>
    </section>
  );
}

// La pantalla "Mi plan": los planes, el estado actual y la prueba gratis.
export function PantallaPlan({ plan, alCambiar }: { plan: MiPlan; alCambiar: (p: MiPlan) => void }) {
  const [activando, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<{ texto: string; bien: boolean } | null>(null);

  const probar = () =>
    iniciar(async () => {
      try {
        const nuevo = await activarPrueba();
        alCambiar(nuevo);
        contar("prueba_pro_activada");
        setMensaje({ texto: "🎉 ¡Listo! Ya tienes Disco Pro por 7 días. Ve a Mi logo, Imágenes o Mi web.", bien: true });
      } catch {
        setMensaje({ texto: "No pudimos activar tu prueba. Puede que ya la hayas usado.", bien: false });
      }
    });

  return (
    <div className="flex flex-col gap-8">
      {/* Estado actual */}
      <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde, background: `${principal}14` }}>
        <p className="text-sm font-bold uppercase tracking-widest text-muted">Tu plan</p>
        {plan.esPro ? (
          <>
            <h2 className="mt-1 text-3xl font-extrabold">
              ⭐ Disco Pro {plan.tipo === "prueba" ? "· prueba gratis" : ""}
            </h2>
            <p className="mt-2 text-lg text-muted">
              Te {plan.diasRestantes === 1 ? "queda 1 día" : `quedan ${plan.diasRestantes} días`}. Aprovecha para crear tu logo,
              tus imágenes y tu página web.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { href: "/mi-espacio/logo", t: "🎨 Mi logo" },
                { href: "/mi-espacio/imagenes", t: "🖼️ Imágenes" },
                { href: "/mi-espacio/web", t: "🌐 Mi web" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full px-5 py-2 font-bold text-white" style={{ background: secundario }}>
                  {l.t}
                </Link>
              ))}
            </div>
          </>
        ) : plan.tipo ? (
          <>
            <h2 className="mt-1 text-3xl font-extrabold">Gratis</h2>
            <p className="mt-2 text-lg text-muted">Tu prueba de Disco Pro terminó. ¡Esperamos que te haya gustado! 💛</p>
          </>
        ) : (
          <>
            <h2 className="mt-1 text-3xl font-extrabold">Gratis</h2>
            <p className="mt-2 text-lg text-muted">Tienes tips, ideas para crecer y tu socio de marketing. ¿Quieres más?</p>
          </>
        )}
      </section>

      {/* Planes */}
      <section className="grid gap-6 md:grid-cols-3">
        {producto.planes.map((p) => (
          <div
            key={p.nombre}
            className="relative flex flex-col rounded-3xl border-2 p-8"
            style={
              p.destacado
                ? { borderColor: secundario, background: `linear-gradient(135deg, ${secundario}, ${oscuro})`, color: "#fff" }
                : { borderColor: borde }
            }
          >
            {p.destacado && (
              <span className="absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-bold" style={{ background: principal, color: oscuro }}>
                El más completo
              </span>
            )}
            <h3 className="text-2xl font-extrabold">{p.nombre}</h3>
            <p className="mt-3">
              <span className="text-5xl font-extrabold">{p.precio}</span>{" "}
              <span className={p.destacado ? "text-white/80" : "text-muted"}>{p.periodo}</span>
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-2">
              {p.incluye.map((x) => (
                <li key={x} className="flex gap-2">
                  <span>✅</span>
                  {x}
                </li>
              ))}
            </ul>
            {p.destacado ? (
              <div className="mt-8 flex flex-col gap-3">
                {!plan.tipo && (
                  <button
                    type="button"
                    onClick={probar}
                    disabled={activando}
                    className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
                    style={{ background: principal, color: oscuro }}
                  >
                    {activando ? "Activando…" : "Probar gratis 7 días 🚀"}
                  </button>
                )}
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-full border-2 border-white/50 px-8 py-3 font-bold text-white/80"
                >
                  💳 Pagar $9.99 al mes · No disponible
                </button>
                <p className="text-center text-sm text-white/70">{producto.planAnual}</p>
                <div>
                  <p className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-white/70">Formas de pago · No disponible</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {formasDePago.map((f) => (
                      <span key={f.nombre} className="rounded-full px-3 py-1 text-xs font-extrabold" style={{ background: f.color, color: f.texto }}>
                        {f.nombre}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : p.id === "business" ? (
              <button
                type="button"
                disabled
                className="mt-8 cursor-not-allowed rounded-full border-2 px-6 py-3 text-center font-bold text-muted"
                style={{ borderColor: borde }}
              >
                {plan.tipo === "business" && plan.esPro ? "Tu plan actual" : "💳 Pagar $19.99 al mes · No disponible"}
              </button>
            ) : (
              <p className="mt-8 rounded-full border-2 px-6 py-3 text-center font-bold" style={{ borderColor: borde }}>
                {plan.esPro ? "Incluido en tu plan" : "Tu plan actual"}
              </p>
            )}
          </div>
        ))}
      </section>
      {mensaje && <p className={`font-semibold ${mensaje.bien ? "text-green-700" : "text-red-600"}`}>{mensaje.texto}</p>}
      <p className="text-sm text-muted">
        Los pagos con tarjeta todavía no están disponibles. Mientras tanto, cada persona puede probar Disco Pro gratis una vez por 7 días.
      </p>
    </div>
  );
}
