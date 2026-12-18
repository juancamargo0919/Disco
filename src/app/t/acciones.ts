"use server";

import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { leerFavoritos, leerPaginaPublica } from "@/lib/datos";

// Un cliente marca o desmarca con ❤️ un producto de la página de un emprendimiento.
// Solo funciona con sesión iniciada y con productos que de verdad están en esa página.
export async function alternarFavorito(slug: string, producto: string): Promise<string[]> {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (!/^[a-z0-9-]{1,50}$/.test(slug)) throw new Error("Página no válida.");
  const pagina = await leerPaginaPublica(slug);
  if (!pagina?.config || !pagina.config.productos.some((p) => p.nombre === producto)) {
    throw new Error("Ese producto no está en esta página.");
  }
  const db = supabaseServidor();
  const { data } = await db
    .from("favoritos_clientes")
    .select("id")
    .eq("user_id", user.id)
    .eq("slug", slug)
    .eq("producto", producto)
    .maybeSingle();
  if (data) {
    await db.from("favoritos_clientes").delete().eq("id", data.id);
  } else {
    await db.from("favoritos_clientes").insert({ user_id: user.id, slug, producto });
  }
  return leerFavoritos(user.id, slug);
}

// El cliente cierra su sesión.
export async function salirCliente() {
  const inicio = new URL("/", process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).toString();
  await signOut({ returnTo: inicio });
}
