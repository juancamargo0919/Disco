"use server";

import { cookies } from "next/headers";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { monedasWeb } from "@/content/web";
import { aparienciaValida, COOKIE_APARIENCIA, type Preferencias } from "@/content/preferencias";

// Guarda un cambio de Configuración (correos, moneda o apariencia) para la cuenta.
export async function guardarPreferencia(cambio: Partial<Preferencias>): Promise<void> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const fila: Record<string, unknown> = { user_id: user.id, actualizado: new Date().toISOString() };
  if (typeof cambio.correos === "boolean") fila.correos = cambio.correos;
  if (cambio.moneda !== undefined) {
    if (!monedasWeb.some((m) => m.id === cambio.moneda)) throw new Error("Moneda no válida.");
    fila.moneda = cambio.moneda;
  }
  if (cambio.apariencia !== undefined) fila.apariencia = aparienciaValida(cambio.apariencia);
  const { error } = await supabaseServidor().from("preferencias").upsert(fila, { onConflict: "user_id" });
  if (error) throw error;
  if (fila.apariencia) {
    (await cookies()).set(COOKIE_APARIENCIA, String(fila.apariencia), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
}

// Cierra la sesión y vuelve a la página de inicio de Disco.
export async function cerrarSesion(): Promise<void> {
  const { signOut } = await import("@workos-inc/authkit-nextjs");
  const inicio = new URL("/", process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI).toString();
  await signOut({ returnTo: inicio });
}
