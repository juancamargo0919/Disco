import { Suspense } from "react";
import Link from "next/link";
import { after, connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { MenuEspacio } from "@/components/menu-espacio";
import { MiEspacio, type Seccion } from "@/components/mi-espacio";
import { leerMisDatos } from "@/lib/datos";
import { darBienvenida } from "@/lib/bienvenida";

// Trae de Supabase el emprendimiento, las ⭐ y el logo de esta persona, en cada visita.
async function EspacioConDatos({ userId, seccion }: { userId: string; seccion: Seccion }) {
  await connection();
  const misDatos = await leerMisDatos(userId);
  return (
    <MiEspacio
      seccion={seccion}
      emprendimientoInicial={misDatos.emprendimiento}
      guardadosIniciales={misDatos.guardados}
      tipsIAGuardados={misDatos.tipsIA}
      tipsIAIniciales={misDatos.tipsIAActuales}
      logoInicial={misDatos.logo}
      webInicial={misDatos.web}
      planInicial={misDatos.plan}
      materiasIniciales={misDatos.materias}
    />
  );
}

// El marco que comparten las 4 pantallas de Mi espacio: cabecera con menú, contenido y pie.
export async function PaginaEspacio({
  seccion,
  titulo,
  subtitulo,
}: {
  seccion: Seccion;
  titulo: (nombre: string) => string;
  subtitulo: string;
}) {
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  // Si es la primera vez que esta persona abre su espacio, le llega la bienvenida (sin hacer esperar la página).
  after(() => darBienvenida(user));
  const { principal, secundario, oscuro } = producto.colores;
  const nombre = user.firstName || "emprendedor";

  return (
    <div className="flex min-h-screen flex-col" style={{ color: oscuro }}>
      <header
        className="text-white"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-6">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: principal, color: oscuro }}
            >
              D
            </span>
            {producto.nombre}
          </Link>
          <MenuEspacio />
        </div>
        <div className="mx-auto w-full max-w-5xl px-6 pb-12 pt-4">
          <h1 className="text-4xl font-extrabold md:text-5xl">{titulo(nombre)}</h1>
          <p className="mt-3 text-lg text-white/85">{subtitulo}</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Suspense fallback={<p className="text-muted">Cargando tu espacio…</p>}>
          <EspacioConDatos userId={user.id} seccion={seccion} />
        </Suspense>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
