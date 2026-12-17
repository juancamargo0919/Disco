import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { PaginaWeb } from "@/components/web";
import { leerPaginaPublica } from "@/lib/datos";

// La página web pública de un emprendimiento, creada con Disco. Cualquiera la puede ver.
export const instant = false;

async function Contenido({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const pagina = /^[a-z0-9-]{1,50}$/.test(slug) ? await leerPaginaPublica(slug) : null;
  if (!pagina) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-5xl">🔍</p>
        <h1 className="text-2xl font-extrabold">Esta página no existe</h1>
        <p className="text-muted">Revisa que el link esté bien escrito.</p>
        <Link href="/" className="font-bold underline">
          Crea la tuya con Disco
        </Link>
      </div>
    );
  }
  if (pagina.pausada) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-5xl">⏸️</p>
        <h1 className="text-2xl font-extrabold">Esta página está en pausa</h1>
        <p className="text-muted">Vuelve pronto: el negocio la está actualizando.</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen">
      <PaginaWeb config={pagina.config} logo={pagina.logo} />
    </div>
  );
}

export default function PaginaPublica({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="p-8 text-center text-muted">Cargando…</p>}>
      <Contenido params={params} />
    </Suspense>
  );
}
