import "server-only";
import { cookies } from "next/headers";
import { supabaseServidor } from "@/lib/supabase";

// Cada persona puede tener varios emprendimientos. Cada uno guarda sus datos con su propia "clave":
// el primero usa el id de la cuenta (así no se pierde nada de antes) y los otros, "id~algo".
export const COOKIE_ESPACIO = "disco-espacio";

// El emprendimiento en el que la persona está trabajando ahora. Siempre se revisa que sea suyo.
export async function claveActiva(userId: string): Promise<string> {
  const guardada = (await cookies()).get(COOKIE_ESPACIO)?.value;
  if (!guardada || guardada === userId || !guardada.startsWith(`${userId}~`)) return userId;
  const { data } = await supabaseServidor()
    .from("espacios")
    .select("id")
    .eq("user_id", userId)
    .eq("clave", guardada)
    .maybeSingle();
  return data ? guardada : userId;
}

export type MiEmprendimiento = { clave: string; nombre: string | null; tipo: string | null; principal: boolean };

// Todos los emprendimientos de una persona, en el orden en que los creó.
export async function listarEspacios(userId: string): Promise<MiEmprendimiento[]> {
  const db = supabaseServidor();
  const { data: extras, error } = await db.from("espacios").select("clave").eq("user_id", userId).order("creado_en");
  if (error) throw error;
  const claves = [userId, ...(extras ?? []).map((e) => e.clave as string)];
  const { data: emps, error: e2 } = await db.from("emprendimientos").select("user_id, nombre, tipo").in("user_id", claves);
  if (e2) throw e2;
  return claves.map((clave) => {
    const e = emps?.find((x) => x.user_id === clave);
    return { clave, nombre: (e?.nombre as string) ?? null, tipo: (e?.tipo as string) ?? null, principal: clave === userId };
  });
}
