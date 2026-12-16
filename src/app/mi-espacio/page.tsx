import { Suspense } from "react";
import { AgenteDeVoz } from "@/components/agente-de-voz";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { MiEspacio } from "@/components/mi-espacio";
import { leerMisDatos } from "@/lib/datos";

// Página privada: el espacio de trabajo de cada emprendedor.
// Depende de la sesión de cada persona, así que se arma en cada visita.
export const instant = false;

// Trae de Supabase el emprendimiento y las ⭐ de esta persona, en cada visita.
async function EspacioConDatos({ userId }: { userId: string }) {
  await connection();
  const misDatos = await leerMisDatos(userId);
  return (
    <MiEspacio
      emprendimientoInicial={misDatos.emprendimiento}
      guardadosIniciales={misDatos.guardados}
      logoInicial={misDatos.logo}
    />
  );
}

export default async function MiEspacioPage() {
  // Esta página es distinta para cada persona: se arma solo cuando alguien la abre.
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  const { principal, secundario, oscuro } = producto.colores;
  const nombre = user.firstName || "emprendedor";

  return (
    <div className="flex min-h-screen flex-col" style={{ color: oscuro }}>
      <header
        className="text-white"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
          <a href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: principal, color: oscuro }}
            >
              D
            </span>
            {producto.nombre}
          </a>
          <a
            href="/mi-cuenta"
            className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold transition hover:bg-white/10"
          >
            Mi cuenta
          </a>
        </div>
        <div className="mx-auto w-full max-w-5xl px-6 pb-12 pt-4">
          <h1 className="text-4xl font-extrabold md:text-5xl">¡Hola, {nombre}! 👋</h1>
          <p className="mt-3 text-lg text-white/85">Este es tu espacio para hacer crecer tu emprendimiento.</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Suspense fallback={<p className="text-muted">Cargando tu espacio…</p>}>
          <EspacioConDatos userId={user.id} />
        </Suspense>
      </main>

      <AgenteDeVoz />
      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
