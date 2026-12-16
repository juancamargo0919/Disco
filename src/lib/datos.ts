import { supabaseServidor } from "@/lib/supabase";
import type { Necesidad } from "@/content/ejemplo";

export type Emprendimiento = { nombre: string; tipo: string; necesidad: Necesidad };
export type TipoGuardado = "tip" | "logo" | "texto";

// Lee el emprendimiento y las estrellas de una persona.
// Solo se llama desde el servidor, con el id de la sesión de WorkOS.
export async function leerMisDatos(userId: string) {
  const supabase = supabaseServidor();
  const [emp, guard] = await Promise.all([
    supabase
      .from("emprendimientos")
      .select("nombre, tipo, necesidad")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase.from("guardados").select("item_id").eq("user_id", userId),
  ]);
  if (emp.error) throw emp.error;
  if (guard.error) throw guard.error;
  return {
    emprendimiento: (emp.data as Emprendimiento | null) ?? null,
    guardados: (guard.data ?? []).map((g) => g.item_id as string),
  };
}
