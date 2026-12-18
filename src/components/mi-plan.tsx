"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { producto } from "@/content/producto";
import { usarPruebaGratis } from "@/app/mi-espacio/acciones";
import { pagarDemo, type PlanPago } from "@/app/mi-espacio/pago-demo";
import { contar } from "@/lib/metricas";
import type { HerramientaPrueba, MiPlan } from "@/lib/datos";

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

// Prueba gratis: el plan Gratis puede probar UNA herramienta (logo o web), sin guardar ni publicar.
export function PruebaGratis({
  herramienta,
  alUsar,
}: {
  herramienta: HerramientaPrueba;
  alUsar: (h: HerramientaPrueba) => void;
}) {
  const [usando, iniciar] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const nombre = herramienta === "logo" ? "el creador de logos" : "el creador de páginas web";
  const otra = herramienta === "logo" ? "el de páginas web" : "el de logos";
  const usar = () =>
    iniciar(async () => {
      try {
        alUsar(await usarPruebaGratis(herramienta));
        contar("prueba_pro_activada", { herramienta });
      } catch {
        setError("No pudimos activar tu prueba. Puede que ya la hayas usado en otra herramienta.");
      }
    });
  return (
    <section
      className="flex flex-col items-center gap-4 rounded-3xl p-10 text-center text-white"
      style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-full text-4xl" style={{ background: principal }}>
        🎁
      </span>
      <h2 className="text-3xl font-extrabold">Prueba gratis {nombre}</h2>
      <p className="max-w-lg text-lg text-white/85">
        Con el plan Gratis puedes probar <strong>una sola</strong> herramienta: {nombre} o {otra}. Diseñas todo lo que quieras,
        pero para <strong>guardar, descargar o publicar</strong> necesitas Disco Pro.
      </p>
      <p className="text-sm font-bold text-white/70">⚠️ Si eliges esta, ya no podrás probar {otra}.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={usar}
          disabled={usando}
          className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.04]"
          style={{ background: principal, color: oscuro }}
        >
          {usando ? "Un momento…" : "Probar esta herramienta 🚀"}
        </button>
        <Link href="/mi-espacio/plan" className="rounded-full border-2 border-white/50 px-8 py-3 text-lg font-bold">
          Ver Disco Pro ⭐
        </Link>
      </div>
      {error && <p className="font-semibold text-red-200">{error}</p>}
    </section>
  );
}

// Aviso que se muestra en modo prueba, en vez del botón de guardar o publicar.
export function BotonSoloPro({ que }: { que: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled
        className="cursor-not-allowed rounded-full border-2 px-8 py-3 text-lg font-extrabold opacity-80"
        style={{ borderColor: borde }}
      >
        🔒 {que}
      </button>
      <span className="text-sm text-muted">
        Estás en la prueba gratis: puedes diseñar, pero para {que.toLowerCase()} necesitas{" "}
        <Link href="/mi-espacio/plan" className="font-bold underline">
          Disco Pro ⭐
        </Link>
      </span>
    </div>
  );
}

// Aviso con candado para las funciones de Disco Pro.
export function CandadoPro({ que, detalle }: { que: string; detalle?: string }) {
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
        Crea tu logo, tus imágenes de publicidad y tu página web con link propio.
      </p>
      {detalle && <p className="max-w-lg font-bold text-white/80">{detalle}</p>}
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
// Cuánto le queda al plan, dicho fácil.
function tiempoRestante(plan: MiPlan) {
  if (!plan.vence) return "";
  const faltan = new Date(plan.vence).getTime() - Date.now();
  if (faltan > 3650 * 24 * 60 * 60 * 1000) return "Tu plan no vence.";
  if (faltan < 24 * 60 * 60 * 1000) {
    const min = Math.max(1, Math.round(faltan / 60000));
    return `Te ${min === 1 ? "queda 1 minuto" : `quedan ${min} minutos`}.`;
  }
  return `Te ${plan.diasRestantes === 1 ? "queda 1 día" : `quedan ${plan.diasRestantes} días`}.`;
}

export function PantallaPlan({
  plan,
  pagoDemoUsado,
  alCambiar,
}: {
  plan: MiPlan;
  pagoDemoUsado: boolean;
  alCambiar: (p: MiPlan) => void;
}) {
  const [pagando, setPagando] = useState<PlanPago | null>(null);
  const [usado, setUsado] = useState(pagoDemoUsado);
  const [listo, setListo] = useState<string | null>(null);
  const tieneEste = (id: PlanPago) => plan.esPro && plan.tipo === id;
  const botonPagar = (id: PlanPago, nombre: string, claro: boolean) =>
    tieneEste(id) ? (
      <p className={`rounded-full border-2 px-6 py-3 text-center font-bold ${claro ? "border-white/50" : ""}`} style={claro ? undefined : { borderColor: borde }}>
        ✅ Tu plan actual
      </p>
    ) : usado ? (
      <button type="button" disabled className={`cursor-not-allowed rounded-full border-2 px-6 py-3 font-bold ${claro ? "border-white/50 text-white/80" : "text-muted"}`} style={claro ? undefined : { borderColor: borde }}>
        Ya usaste tu pago demo
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setPagando(id)}
        className="rounded-full px-6 py-3 font-extrabold transition hover:scale-[1.03]"
        style={claro ? { background: principal, color: oscuro } : { background: secundario, color: "#fff" }}
      >
        💳 Pagar {nombre}
      </button>
    );
  return (
    <div className="flex flex-col gap-8">
      {listo && (
        <p className="rounded-2xl px-5 py-4 text-lg font-extrabold" style={{ background: `${principal}33` }}>
          {listo}
        </p>
      )}
      {/* Estado actual */}
      <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde, background: `${principal}14` }}>
        <p className="text-sm font-bold uppercase tracking-widest text-muted">Tu plan</p>
        {plan.esPro ? (
          <>
            <h2 className="mt-1 text-3xl font-extrabold">
              ⭐ Disco {plan.tipo === "business" ? "Business" : "Pro"} {plan.tipo === "prueba" ? "· prueba gratis" : ""}
            </h2>
            <p className="mt-2 text-lg text-muted">
              {tiempoRestante(plan)} Aprovecha para crear tu logo, tus imágenes y tu página web.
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
                {botonPagar("pro", "Disco Pro", true)}
                <p className="text-center text-sm text-white/70">{producto.planAnual}</p>
                <div>
                  <p className="mb-2 text-center text-xs font-bold uppercase tracking-widest text-white/70">Formas de pago · Muy pronto</p>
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
              <div className="mt-8 flex flex-col">{botonPagar("business", "Disco Business", false)}</div>
            ) : (
              <p className="mt-8 rounded-full border-2 px-6 py-3 text-center font-bold" style={{ borderColor: borde }}>
                {plan.esPro ? "Incluido en tu plan" : "Tu plan actual"}
              </p>
            )}
          </div>
        ))}
      </section>
      <p className="text-sm text-muted">
        Los pagos están en modo demo: no se cobra dinero. Cada cuenta puede activar Disco Pro o Business por 1 hora, una sola vez.
        Con el plan Gratis puedes probar el creador de logos o el de páginas web (uno de los dos): diseñas gratis, y para guardar,
        descargar o publicar necesitas Disco Pro.
      </p>
      {pagando && (
        <PagoDemo
          plan={pagando}
          alCerrar={() => setPagando(null)}
          alPagar={(nuevo) => {
            alCambiar(nuevo);
            setUsado(true);
            setPagando(null);
            setListo(`🎉 ¡Listo! Tienes Disco ${nuevo.tipo === "business" ? "Business" : "Pro"} por 1 hora. Ya puedes guardar, descargar y publicar.`);
          }}
        />
      )}
    </div>
  );
}

// Ventana de pago en modo demo: muestra el plan y el precio, NO pide tarjeta y NO cobra dinero.
function PagoDemo({ plan, alCerrar, alPagar }: { plan: PlanPago; alCerrar: () => void; alPagar: (p: MiPlan) => void }) {
  const info = producto.planes.find((p) => p.id === plan);
  const [pagando, iniciar] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const confirmar = () =>
    iniciar(async () => {
      try {
        alPagar(await pagarDemo(plan));
        contar("pago_demo", { plan });
      } catch (e) {
        setError(e instanceof Error && e.message.length < 80 ? e.message : "No pudimos activar el plan. Intenta otra vez.");
      }
    });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={alCerrar}>
      <div
        role="dialog"
        aria-label={`Pagar ${info?.nombre ?? "Disco"}`}
        className="flex w-full max-w-md flex-col gap-5 rounded-3xl bg-white p-6"
        style={{ color: oscuro }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-extrabold">💳 Pagar {info?.nombre}</h3>
          <button type="button" onClick={alCerrar} aria-label="Cerrar" className="text-2xl">
            ✕
          </button>
        </div>
        <p className="rounded-2xl px-4 py-3 text-center text-lg font-extrabold" style={{ background: `${principal}55` }}>
          🧪 Modo demo: no se cobra dinero
        </p>
        <div className="rounded-2xl border-2 p-5" style={{ borderColor: borde }}>
          <p className="text-sm font-bold uppercase tracking-widest text-muted">Vas a activar</p>
          <p className="mt-1 text-2xl font-extrabold">{info?.nombre}</p>
          <p className="mt-1">
            <span className="text-4xl font-extrabold">{info?.precio}</span> <span className="text-muted">{info?.periodo}</span>
          </p>
          <p className="mt-3 text-sm text-muted">En modo demo se activa gratis por 1 hora. Solo se puede usar una vez por cuenta.</p>
        </div>
        {error && <p className="font-semibold text-red-600">{error}</p>}
        <button
          type="button"
          onClick={confirmar}
          disabled={pagando}
          className="rounded-full px-6 py-4 text-lg font-extrabold text-white transition hover:scale-[1.02] disabled:opacity-60"
          style={{ background: secundario }}
        >
          {pagando ? "Activando…" : "✅ Confirmar pago (demo)"}
        </button>
      </div>
    </div>
  );
}
