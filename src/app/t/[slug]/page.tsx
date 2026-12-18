import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import type { Metadata } from "next";
import { PaginaWeb } from "@/components/web";
import { IconoPestana } from "@/components/icono-pestana";
import { leerFavoritos, leerPaginaPublica } from "@/lib/datos";

// La página web pública de un emprendimiento, creada con Disco. Cualquiera la puede ver.
export const instant = false;

// El título de la pestaña y de los links compartidos es el nombre del emprendimiento.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pagina = /^[a-z0-9-]{1,50}$/.test(slug) ? await leerPaginaPublica(slug) : null;
  if (!pagina || pagina.pausada) return { title: "Página en Disco" };
  return { title: pagina.config.nombre, description: pagina.config.frase };
}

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
  // Si el visitante inició sesión, lo saludamos y le mostramos sus ❤️.
  const { user } = await withAuth();
  const favoritos = user ? await leerFavoritos(user.id, slug) : [];
  return (
    <div className="min-h-screen">
      <IconoPestana web={pagina.config} logo={pagina.logo} />
      <PaginaWeb
        config={pagina.config}
        logo={pagina.logo}
        slug={slug}
        cliente={user ? { nombre: user.firstName || "cliente" } : null}
        favoritosIniciales={favoritos}
      />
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
