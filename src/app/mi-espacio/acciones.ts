"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { ideasLogo, necesidades, textosRedes, tips } from "@/content/ejemplo";

import { todaLaMateriaPrima, todasLasIdeasProductos } from "@/content/crecer";
import { crearSlug, limpiarWeb, type ConfigWeb } from "@/content/web";
import { limpiarLogo, type ConfigLogo } from "@/content/logos";
import type { Emprendimiento, TipoGuardado } from "@/lib/datos";

// Guarda (o actualiza) el emprendimiento de quien inició sesión.
export async function guardarEmprendimiento(datos: Emprendimiento) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = datos.nombre.trim().slice(0, 100);
  const tipo = datos.tipo.trim().slice(0, 100);
  if (!nombre || !tipo || !necesidades.some((n) => n.id === datos.necesidad)) {
    throw new Error("Datos del emprendimiento incompletos.");
  }
  const { error } = await supabaseServidor()
    .from("emprendimientos")
    .upsert({ user_id: user.id, nombre, tipo, necesidad: datos.necesidad }, { onConflict: "user_id" });
  if (error) throw error;
}

const catalogo: Record<TipoGuardado, { id: string }[]> = {
  tip: tips,
  logo: ideasLogo,
  texto: textosRedes,
  producto: todasLasIdeasProductos,
  materia: todaLaMateriaPrima,
};

// Pone o quita la ⭐ de un tip, idea de logo o texto. Devuelve si quedó guardado.
export async function alternarGuardado(itemId: string, tipo: TipoGuardado) {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (!catalogo[tipo]?.some((item) => item.id === itemId)) {
    throw new Error("Ese elemento no existe.");
  }
  const supabase = supabaseServidor();
  const { data: borrados, error } = await supabase
    .from("guardados")
    .delete()
    .eq("user_id", user.id)
    .eq("item_id", itemId)
    .select("id");
  if (error) throw error;
  if (borrados && borrados.length > 0) return false;

  const { error: errorInsertar } = await supabase
    .from("guardados")
    .upsert({ user_id: user.id, item_id: itemId, tipo }, { onConflict: "user_id,item_id", ignoreDuplicates: true });
  if (errorInsertar) throw errorInsertar;
  return true;
}

// Guarda el logo que eligió quien inició sesión. Cada persona tiene uno solo: el nuevo reemplaza al anterior.
export async function guardarLogo(datos: ConfigLogo) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const logo = limpiarLogo(datos);
  if (!logo) throw new Error("Ese logo no es válido.");
  const { error } = await supabaseServidor()
    .from("logos")
    .upsert({ user_id: user.id, ...logo, actualizado: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) throw error;
  return logo;
}

// Guarda la página web de quien inició sesión y le da un link único (por ejemplo /t/postres-luna).
export async function guardarWeb(datos: ConfigWeb) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const config = limpiarWeb(datos);
  if (!config) throw new Error("A tu página le falta información.");
  const supabase = supabaseServidor();

  // Si ya tenía página, conserva su link.
  const { data: actual } = await supabase.from("paginas").select("slug").eq("user_id", user.id).maybeSingle();
  let slug = actual?.slug as string | undefined;
  if (!slug) {
    const base = crearSlug(config.nombre);
    for (let i = 1; i <= 30 && !slug; i++) {
      const intento = i === 1 ? base : `${base}-${i}`;
      const { data: ocupado } = await supabase.from("paginas").select("id").eq("slug", intento).maybeSingle();
      if (!ocupado) slug = intento;
    }
    if (!slug) throw new Error("No encontramos un link libre.");
  }

  const { error } = await supabase
    .from("paginas")
    .upsert({ user_id: user.id, slug, datos: config, actualizado: new Date().toISOString() }, { onConflict: "user_id" });
  if (error) throw error;
  return { slug, config };
}
