import { supabaseServidor } from "@/lib/supabase";
import type { Necesidad } from "@/content/ejemplo";
import type { ConfigLogo } from "@/content/logos";
import type { ConfigWeb } from "@/content/web";

// La herramienta que una cuenta gratis eligió para probar (solo una).
export type HerramientaPrueba = "logo" | "web";

export type Emprendimiento = { nombre: string; tipo: string; necesidad: Necesidad };
// El plan de una persona. esPro es verdadero mientras su prueba o su plan no haya vencido.
export type MiPlan = { tipo: "prueba" | "pro" | "business" | null; esPro: boolean; diasRestantes: number; vence: string | null };

const unDia = 24 * 60 * 60 * 1000;

export function calcularPlan(fila: { tipo: string; vence: string } | null): MiPlan {
  if (!fila) return { tipo: null, esPro: false, diasRestantes: 0, vence: null };
  const faltan = new Date(fila.vence).getTime() - Date.now();
  return {
    tipo: fila.tipo as "prueba" | "pro" | "business",
    esPro: faltan > 0,
    diasRestantes: Math.max(0, Math.ceil(faltan / unDia)),
    vence: fila.vence,
  };
}

// Cuántos emprendimientos puede tener cada persona: 3, o 5 con Disco Business.
export const emprendimientosNormal = 3;
export const emprendimientosBusiness = 5;
export function limiteEmprendimientos(plan: MiPlan) {
  return plan.esPro && plan.tipo === "business" ? emprendimientosBusiness : emprendimientosNormal;
}

// Convierte la fila de la tabla "logos" en la forma que usa el dibujo (tres_d → tresD, icono_3d → iconoTresD).
function aLogo(fila: Record<string, unknown>): ConfigLogo {
  const { tres_d, icono_3d, ...resto } = fila;
  return { ...(resto as unknown as ConfigLogo), tresD: tres_d === true, iconoTresD: icono_3d === true };
}

// Lee el plan de una persona (solo desde el servidor).
export async function leerPlan(userId: string): Promise<MiPlan> {
  const { data, error } = await supabaseServidor()
    .from("planes")
    .select("tipo, vence")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return calcularPlan(data);
}

import type { TipIA } from "@/content/tips-ia";

export type TipoGuardado = "tip" | "logo" | "texto" | "producto" | "materia";

// Lee el emprendimiento, las estrellas y el logo de una persona.
// Solo se llama desde el servidor. "clave" es el emprendimiento elegido; el plan es de la cuenta (userId).
export async function leerMisDatos(clave: string, userId: string) {
  const supabase = supabaseServidor();
  const [emp, guard, logo, web, plan, prueba, pagoDemo] = await Promise.all([
    supabase
      .from("emprendimientos")
      .select("nombre, tipo, necesidad, materias, tips_ia")
      .eq("user_id", clave)
      .maybeSingle(),
    supabase.from("guardados").select("item_id, titulo, texto").eq("user_id", clave),
    supabase
      .from("logos")
      .select("nombre, estilo, color1, color2, icono, plantilla, tres_d, icono_3d")
      .eq("user_id", clave)
      .maybeSingle(),
    supabase.from("paginas").select("slug, datos, visitas, clics_whatsapp").eq("user_id", clave).maybeSingle(),
    supabase.from("planes").select("tipo, vence").eq("user_id", userId).maybeSingle(),
    supabase.from("pruebas_gratis").select("herramienta").eq("user_id", userId).maybeSingle(),
    supabase.from("pagos_demo").select("plan").eq("user_id", userId).maybeSingle(),
  ]);
  if (emp.error) throw emp.error;
  if (guard.error) throw guard.error;
  if (logo.error) throw logo.error;
  if (web.error) throw web.error;
  if (plan.error) throw plan.error;
  return {
    emprendimiento: emp.data ? { nombre: emp.data.nombre, tipo: emp.data.tipo, necesidad: emp.data.necesidad as Necesidad } : null,
    materias: (emp.data?.materias as string[] | null) ?? [],
    // Los últimos tips que la IA le creó (así no hay que pedírselos cada vez).
    tipsIAActuales: Array.isArray(emp.data?.tips_ia) ? (emp.data.tips_ia as TipIA[]) : null,
    guardados: (guard.data ?? []).map((g) => g.item_id as string),
    // Tips creados por la IA que esta persona guardó (traen su propio texto).
    tipsIA: (guard.data ?? [])
      .filter((g) => g.titulo && g.texto)
      .map((g) => ({ id: g.item_id as string, titulo: g.titulo as string, texto: g.texto as string })),
    logo: logo.data ? aLogo(logo.data) : null,
    web: web.data
      ? {
          slug: web.data.slug as string,
          config: web.data.datos as ConfigWeb,
          numeros: { visitas: Number(web.data.visitas ?? 0), whatsapp: Number(web.data.clics_whatsapp ?? 0) },
        }
      : null,
    plan: calcularPlan(plan.data),
    // ¿Ya usó su pago demo (1 hora de Pro o Business, una sola vez)?
    pagoDemoUsado: !!pagoDemo.data,
    pruebaGratis: ((prueba.data?.herramienta as HerramientaPrueba | undefined) ?? null) as HerramientaPrueba | null,
  };
}

// Lee una página web pública por su link (y el logo de su dueño, si tiene).
// Solo devuelve lo que se muestra en la página, nunca el id del usuario.
export async function leerPaginaPublica(slug: string) {
  const supabase = supabaseServidor();
  const { data, error } = await supabase.from("paginas").select("user_id, datos").eq("slug", slug).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  // Si el plan Pro de su dueño venció, la página queda pausada.
  // (La clave de un emprendimiento extra es "idDeLaCuenta~algo": el plan es de la cuenta.)
  const dueno = String(data.user_id).split("~")[0];
  if (!(await leerPlan(dueno)).esPro) return { pausada: true as const };
  const { data: logo } = await supabase
    .from("logos")
    .select("nombre, estilo, color1, color2, icono, plantilla, tres_d, icono_3d")
    .eq("user_id", data.user_id)
    .maybeSingle();
  return { pausada: false as const, config: data.datos as ConfigWeb, logo: logo ? aLogo(logo) : null };
}

// Los productos que un cliente marcó con ❤️ en la página de un emprendimiento.
export async function leerFavoritos(userId: string, slug: string): Promise<string[]> {
  const { data } = await supabaseServidor()
    .from("favoritos_clientes")
    .select("producto")
    .eq("user_id", userId)
    .eq("slug", slug)
    .order("creado_en");
  return (data ?? []).map((f) => f.producto as string);
}
