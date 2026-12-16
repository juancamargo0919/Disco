import { supabaseServidor } from "@/lib/supabase";
import type { Necesidad } from "@/content/ejemplo";
import type { ConfigLogo } from "@/content/logos";

export type Emprendimiento = { nombre: string; tipo: string; necesidad: Necesidad };
export type TipoGuardado = "tip" | "logo" | "texto" | "producto" | "materia";

// Lee el emprendimiento, las estrellas y el logo de una persona.
// Solo se llama desde el servidor, con el id de la sesión de WorkOS.
export async function leerMisDatos(userId: string) {
  const supabase = supabaseServidor();
  const [emp, guard, logo] = await Promise.all([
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
  ]);
  if (emp.error) throw emp.error;
  if (guard.error) throw guard.error;
  if (logo.error) throw logo.error;
  return {
    emprendimiento: (emp.data as Emprendimiento | null) ?? null,
    guardados: (guard.data ?? []).map((g) => g.item_id as string),
    logo: (logo.data as ConfigLogo | null) ?? null,
  };
}
