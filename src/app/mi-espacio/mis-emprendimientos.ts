"use server";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { COOKIE_ESPACIO, listarEspacios } from "@/lib/espacio";
import { leerPlan, limiteEmprendimientos } from "@/lib/datos";

const unAno = 60 * 60 * 24 * 365;

async function elegir(clave: string) {
  (await cookies()).set(COOKIE_ESPACIO, clave, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: unAno });
}

// Crea un emprendimiento nuevo y lo deja elegido. Respeta el límite del plan (3, o 5 con Disco Business).
export async function crearEmprendimiento(): Promise<{ ok: true } | { limite: number }> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const lista = await listarEspacios(user.id);
  // Si ya tiene uno vacío (sin nombre), usamos ese en vez de crear otro.
  const vacio = lista.find((e) => !e.nombre);
  if (vacio) {
    await elegir(vacio.clave);
    return { ok: true };
  }
  const limite = limiteEmprendimientos(await leerPlan(user.id));
  if (lista.length >= limite) return { limite };
  const clave = `${user.id}~${randomBytes(6).toString("hex")}`;
  const { error } = await supabaseServidor().from("espacios").insert({ user_id: user.id, clave });
  if (error) throw error;
  await elegir(clave);
  return { ok: true };
}

// Cambia al emprendimiento elegido (solo si es de esta persona).
export async function cambiarEmprendimiento(clave: string) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const lista = await listarEspacios(user.id);
  if (!lista.some((e) => e.clave === clave)) throw new Error("Ese emprendimiento no es tuyo.");
  await elegir(clave);
}

// Borra un emprendimiento extra con su logo, su web y sus guardados. El primero no se puede borrar.
export async function borrarEmprendimiento(clave: string) {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (clave === user.id || !clave.startsWith(`${user.id}~`)) throw new Error("Este emprendimiento no se puede borrar.");
  const lista = await listarEspacios(user.id);
  if (!lista.some((e) => e.clave === clave)) throw new Error("Ese emprendimiento no es tuyo.");
  const db = supabaseServidor();
  const { data: pagina } = await db.from("paginas").select("slug").eq("user_id", clave).maybeSingle();
  if (pagina?.slug) await db.from("favoritos_clientes").delete().eq("slug", pagina.slug);
  for (const tabla of ["emprendimientos", "guardados", "logos", "paginas"]) {
    const { error } = await db.from(tabla).delete().eq("user_id", clave);
    if (error) throw error;
  }
  await db.from("espacios").delete().eq("user_id", user.id).eq("clave", clave);
  await elegir(user.id);
}
