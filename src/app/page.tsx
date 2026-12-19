import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { BotonIdioma } from "@/components/boton-idioma";
import { COOKIE_IDIOMA, contenidoLanding, elegirIdioma } from "@/content/idiomas";
import { AgenteDeVoz } from "@/components/agente-de-voz";
import { ContarLlegada } from "@/components/contar-llegada";
import { producto } from "@/content/producto";
import { FotoConCredito } from "@/components/foto-con-credito";
import {
  BotonEmpieza,
  BotonEmpiezaConSesion,
  BotonesCabecera,
  BotonesSinSesion,
} from "@/components/cuenta";

// La landing se arma en el idioma de cada persona (español o inglés).
export default function Home() {
  return (
    <Suspense fallback={null}>
      <Landing />
    </Suspense>
  );
}

async function Landing() {
  const idioma = elegirIdioma((await cookies()).get(COOKIE_IDIOMA)?.value, (await headers()).get("accept-language"));
  const { p, t, fotos } = contenidoLanding(idioma);
  const { principal, secundario, oscuro } = producto.colores;
  const fondoAzul = `linear-gradient(135deg, ${secundario}, ${oscuro})`;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden" style={{ color: oscuro }}>
      {/* Portada azul */}
      <div className="relative text-white" style={{ background: fondoAzul }}>
        {/* Círculos decorativos */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-90"
          style={{ background: principal }}
        />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/10" />

        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-6 sm:px-6">
          <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight sm:text-2xl">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: principal, color: oscuro }}
            >
              D
            </span>
            {producto.nombre}
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <BotonIdioma idioma={idioma} etiqueta={t.cambiarIdioma} />
            <Suspense fallback={<BotonesSinSesion t={t} />}>
              <BotonesCabecera t={t} />
            </Suspense>
          </div>
        </header>

        <section className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-7 px-6 pb-24 pt-14 md:pb-32 md:pt-20">
          <span
            className="rounded-full px-4 py-1 text-sm font-bold"
            style={{ background: principal, color: oscuro }}
          >
            {p.slogan}
          </span>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {p.titulo}
          </h1>
          <p className="max-w-2xl text-lg text-white/85 md:text-xl">{p.subtitulo}</p>
          <Suspense fallback={<BotonEmpieza fondo="amarillo" texto={p.botonPrincipal} />}>
            <BotonEmpiezaConSesion fondo="amarillo" texto={p.botonPrincipal} t={t} />
          </Suspense>
        </section>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        <ContarLlegada />
        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-6 py-20">
          <h2 className="mb-10 text-3xl font-extrabold md:text-4xl">{t.comoFunciona}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {p.pasos.map((paso, i) => (
              <div
                key={paso.titulo}
                className="rounded-3xl border-2 p-7 transition hover:-translate-y-1"
                style={{ borderColor: `${secundario}33` }}
              >
                <span
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-extrabold"
                  style={{ background: principal, color: oscuro }}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-bold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Socio de marketing */}
        <section className="py-10">
          <div className="rounded-[2rem] p-8 text-white md:p-12" style={{ background: fondoAzul }}>
            <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">
              {p.agente.titulo} 🎙️
            </h2>
            <p className="mb-10 max-w-2xl text-lg text-white/85">{p.agente.texto}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {p.agente.funciones.map((f) => (
                <div key={f.titulo} className="rounded-2xl bg-white/10 p-6">
                  <span className="mb-3 block text-3xl">{f.icono}</span>
                  <h3 className="mb-1 text-lg font-bold" style={{ color: principal }}>
                    {f.titulo}
                  </h3>
                  <p className="text-white/85">{f.texto}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-lg font-bold" style={{ color: principal }}>
              {t.pruebalo}
            </p>
            <p className="mt-2 text-sm font-semibold text-white/70">{p.agente.pronto}</p>
          </div>
        </section>

        {/* Emprendimientos como el tuyo (fotos reales de Openverse) */}
        <section className="pb-10 pt-20">
          <h2 className="mb-2 text-3xl font-extrabold md:text-4xl">{t.paraTi}</h2>
          <p className="mb-8 text-lg text-muted">{t.paraTiTexto}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {fotos.map((f) => (
              <FotoConCredito key={f.archivo} foto={f} palabraFoto={t.foto} />
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="py-20">
          <h2 className="mb-10 text-3xl font-extrabold md:text-4xl">{t.porQue}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {p.beneficios.map((b) => (
              <div
                key={b.titulo}
                className="rounded-3xl p-7"
                style={{ background: `${principal}26` }}
              >
                <h3 className="mb-2 text-xl font-bold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Planes */}
        <section id="planes" className="scroll-mt-6 pb-20">
          <h2 className="mb-2 text-3xl font-extrabold md:text-4xl">{t.planes}</h2>
          <p className="mb-10 text-lg text-muted">{t.planesTexto}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {p.planes.map((plan) => (
              <div
                key={plan.nombre}
                className="relative flex flex-col rounded-3xl border-2 p-8"
                style={
                  plan.destacado
                    ? { borderColor: secundario, background: `linear-gradient(135deg, ${secundario}, ${oscuro})`, color: "#fff" }
                    : { borderColor: `${secundario}33` }
                }
              >
                {plan.destacado && (
                  <span
                    className="absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-bold"
                    style={{ background: principal, color: oscuro }}
                  >
                    {t.masCompleto}
                  </span>
                )}
                <h3 className="text-2xl font-extrabold">{plan.nombre}</h3>
                <p className="mt-3">
                  <span className="text-5xl font-extrabold">{plan.precio}</span>{" "}
                  <span className={plan.destacado ? "text-white/80" : "text-muted"}>{plan.periodo}</span>
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {plan.incluye.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span>✅</span>
                      {x}
                    </li>
                  ))}
                </ul>
                {plan.id === "business" && (
                  <p className="mt-6 rounded-full border-2 px-6 py-3 text-center font-bold text-muted" style={{ borderColor: `${secundario}33` }}>
                    {t.noDisponible}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-muted">{p.planAnual}</p>
        </section>

        {/* Lo que viene */}
        <section className="pb-20">
          <h2 className="mb-2 text-3xl font-extrabold md:text-4xl">{t.loQueViene}</h2>
          <p className="mb-10 text-lg text-muted">{t.loQueVieneTexto}</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.loQueViene.map((idea) => (
              <div
                key={idea.titulo}
                className="relative rounded-3xl border-2 p-6"
                style={{ borderColor: `${secundario}33` }}
              >
                <span
                  className="absolute right-5 top-5 rounded-full px-3 py-1 text-xs font-bold"
                  style={
                    "listo" in idea && idea.listo
                      ? { background: secundario, color: "#fff" }
                      : { background: principal, color: oscuro }
                  }
                >
                  {"listo" in idea && idea.listo ? t.yaDisponible : t.noDisponible}
                </span>
                <span className="mb-3 block text-3xl">{idea.icono}</span>
                <h3 className="mb-1 pr-28 text-lg font-bold">{idea.titulo}</h3>
                <p className="text-muted">{idea.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="pb-20">
          <h2 className="mb-8 text-3xl font-extrabold md:text-4xl">{t.preguntas}</h2>
          <div className="flex flex-col gap-4">
            {p.preguntas.map((p) => (
              <details
                key={p.pregunta}
                className="group rounded-2xl border-2 p-6"
                style={{ borderColor: `${secundario}33` }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold">
                  {p.pregunta}
                  <span
                    className="ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl transition group-open:rotate-45"
                    style={{ background: principal }}
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-muted">{p.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Llamado final */}
        <section className="mb-20 flex flex-col items-center gap-6 rounded-[2rem] px-6 py-14 text-center" style={{ background: principal }}>
          <h2 className="max-w-2xl text-3xl font-extrabold md:text-4xl">
            {t.listo}
          </h2>
          <Suspense fallback={<BotonEmpieza fondo="azul" texto={p.botonPrincipal} />}>
            <BotonEmpiezaConSesion fondo="azul" texto={p.botonPrincipal} t={t} />
          </Suspense>
        </section>
      </main>

      <AgenteDeVoz />
      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
