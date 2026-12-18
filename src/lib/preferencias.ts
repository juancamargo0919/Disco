import "server-only";
import { supabaseServidor } from "@/lib/supabase";
import { monedasWeb } from "@/content/web";
import { aparienciaValida, preferenciasIniciales, type Preferencias } from "@/content/preferencias";

// Las preferencias de una cuenta. Si nunca las cambió, devuelve las de siempre.
export async function leerPreferencias(userId: string): Promise<Preferencias> {
  const { data, error } = await supabaseServidor()
    .from("preferencias")
    .select("correos, moneda, apariencia")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return preferenciasIniciales;
  return {
    correos: data.correos !== false,
    moneda: monedasWeb.some((m) => m.id === data.moneda) ? data.moneda : "COP",
    apariencia: aparienciaValida(data.apariencia),
  };
}
