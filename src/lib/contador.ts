import "server-only";
import { supabaseServidor } from "@/lib/supabase";
import type { Movimiento } from "@/content/contador";

// Los movimientos de un emprendimiento, del más nuevo al más viejo.
export async function leerMovimientos(clave: string): Promise<Movimiento[]> {
  const { data, error } = await supabaseServidor()
    .from("movimientos")
    .select("id, tipo, descripcion, monto, moneda, fecha")
    .eq("user_id", clave)
    .order("fecha", { ascending: false })
    .order("creado_en", { ascending: false })
    .limit(500);
  if (error) throw error;
  return (data ?? []).map((m) => ({ ...m, monto: Number(m.monto) }) as Movimiento);
}
