import type { Metadata } from "next";
import Link from "next/link";
import { producto } from "@/content/producto";

export const metadata: Metadata = {
  title: "Entrar · Disco",
  description: "Entra a Disco o crea tu cuenta gratis.",
};

const { principal, secundario, oscuro } = producto.colores;

const adentro = [
  { icono: "💡", texto: "Tips con IA para tu negocio" },
  { icono: "🎨", texto: "Tu logo en 2D o 3D" },
  { icono: "🌐", texto: "Tu propia página web" },
  { icono: "🎙️", texto: "Sofía, tu socia de marketing" },
];

// Pantalla de bienvenida antes del login de WorkOS.
export default function Entrar() {
  return (
    <main
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12 text-white"
      style={{ background: `linear-gradient(160deg, ${secundario}, ${oscuro} 70%)` }}
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-90"
        style={{ background: principal }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full opacity-30"
        style={{ background: secundario }}
      />

      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl" style={{ color: oscuro }}>
        <Link href="/" className="mx-auto flex w-fit items-center gap-2" aria-label="Volver al inicio de Disco">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full text-3xl font-extrabold shadow-md"
            style={{ background: principal, color: oscuro }}
          >
            D
          </span>
        </Link>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight">¡Hola! Bienvenido a Disco</h1>
        <p className="mt-1 text-lg font-semibold" style={{ color: secundario }}>
          Tu idea merece crecer
        </p>
        <p className="mt-4 text-sm opacity-75">Adentro encuentras todo para hacer crecer tu emprendimiento:</p>

        <ul className="mt-4 grid grid-cols-2 gap-2 text-left text-sm font-semibold">
          {adentro.map((a) => (
            <li key={a.texto} className="flex items-center gap-2 rounded-2xl px-3 py-2" style={{ background: "#EEF4FD" }}>
              <span className="text-lg">{a.icono}</span>
              <span>{a.texto}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href="/sign-in"
            className="rounded-full px-6 py-3.5 text-lg font-extrabold shadow-lg transition hover:scale-[1.02]"
            style={{ background: principal, color: oscuro }}
          >
            Entrar
          </a>
          <a
            href="/sign-up"
            className="rounded-full border-2 px-6 py-3 text-lg font-bold transition hover:scale-[1.02]"
            style={{ borderColor: secundario, color: secundario }}
          >
            Crear cuenta gratis
          </a>
        </div>
        <p className="mt-4 text-xs opacity-60">Puedes entrar con tu correo o con Google.</p>
      </div>

      <Link href="/" className="relative mt-6 text-sm font-semibold text-white/80 hover:text-white">
        ← Volver al inicio
      </Link>
      <p className="relative mt-4 text-xs text-white/60">Hecho en NEXT</p>
    </main>
  );
}
