"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { calcularPlan, leerPlan, type MiPlan } from "@/lib/datos";
import { avisarAlDueno } from "@/lib/correo";

export type PlanPago = "pro" | "business";
const unaHora = 60 * 60 * 1000;

// Pago en modo demo: NO cobra dinero. Activa el plan por 1 hora, una sola vez por cuenta.
export async function pagarDemo(plan: PlanPago): Promise<MiPlan> {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (plan !== "pro" && plan !== "business") throw new Error("Ese plan no existe.");
  const supabase = supabaseServidor();

  // Si ya tiene un plan que dura más de 1 hora, no se lo cambiamos.
  const actual = await leerPlan(user.id);
  if (actual.esPro && actual.vence && new Date(actual.vence).getTime() - Date.now() > unaHora) {
    throw new Error("Ya tienes un plan activo.");
  }

  const { error: errorPago } = await supabase.from("pagos_demo").insert({ user_id: user.id, plan });
  if (errorPago) {
    if (errorPago.code === "23505") throw new Error("Ya usaste tu pago demo.");
    throw errorPago;
  }

  const fila = { tipo: plan, vence: new Date(Date.now() + unaHora).toISOString() };
  const { error } = await supabase.from("planes").upsert({ user_id: user.id, ...fila }, { onConflict: "user_id" });
  if (error) throw error;

  await avisarAlDueno("💳 Alguien hizo un pago demo en Disco", "¡Pago demo!", [
    `Activó Disco ${plan === "business" ? "Business" : "Pro"} por 1 hora (sin cobrar dinero).`,
  ]);
  return calcularPlan(fila);
}

