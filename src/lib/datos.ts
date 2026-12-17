import { supabaseServidor } from "@/lib/supabase";
import type { Necesidad } from "@/content/ejemplo";
import type { ConfigLogo } from "@/content/logos";
import type { ConfigWeb } from "@/content/web";

export type Emprendimiento = { nombre: string; tipo: string; necesidad: Necesidad };
export type TipoGuardado = "tip" | "logo" | "texto" | "producto" | "materia";

// Lee el emprendimiento, las estrellas y el logo de una persona.
// Solo se llama desde el servidor, con el id de la sesión de WorkOS.
export async function leerMisDatos(userId: string) {
  const supabase = supabaseServidor();
  const [emp, guard, logo, web] = await Promise.all([
    supabase
      .from("emprendimientos")
      .select("nombre, tipo, necesidad")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("guardados").select("item_id").eq("user_id", userId),
    supabase
      .from("logos")
      .select("nombre, estilo, color1, color2, icono, plantilla")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("paginas").select("slug, datos").eq("user_id", userId).maybeSingle(),
  ]);
  if (emp.error) throw emp.error;
  if (guard.error) throw guard.error;
  if (logo.error) throw logo.error;
  if (web.error) throw web.error;
  return {
    emprendimiento: (emp.data as Emprendimiento | null) ?? null,
    guardados: (guard.data ?? []).map((g) => g.item_id as string),
    logo: (logo.data as ConfigLogo | null) ?? null,
    web: web.data ? { slug: web.data.slug as string, config: web.data.datos as ConfigWeb } : null,
  };
}

// Lee una página web pública por su link (y el logo de su dueño, si tiene).
// Solo devuelve lo que se muestra en la página, nunca el id del usuario.
export async function leerPaginaPublica(slug: string) {
  const supabase = supabaseServidor();
  const { data, error } = await supabase.from("paginas").select("user_id, datos").eq("slug", slug).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const { data: logo } = await supabase
    .from("logos")
    .select("nombre, estilo, color1, color2, icono, plantilla")
    .eq("user_id", data.user_id)
    .maybeSingle();
  return { config: data.datos as ConfigWeb, logo: (logo as ConfigLogo | null) ?? null };
}
