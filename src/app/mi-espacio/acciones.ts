"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { claveActiva } from "@/lib/espacio";
import { ideasLogo, necesidades, textosRedes, tips } from "@/content/ejemplo";

import { todaLaMateriaPrima, todasLasIdeasProductos } from "@/content/crecer";
import { cambiosWebPorDia, crearSlug, limpiarWeb, type ConfigWeb } from "@/content/web";
import { limpiarLogo, type ConfigLogo } from "@/content/logos";
import { avisarAlDueno } from "@/lib/correo";
import { limpiarTipIA } from "@/content/tips-ia";
import { leerPlan, type Emprendimiento, type HerramientaPrueba, type TipoGuardado } from "@/lib/datos";

// Guarda (o actualiza) el emprendimiento de quien inició sesión.
export async function guardarEmprendimiento(datos: Emprendimiento) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  const nombre = datos.nombre.trim().slice(0, 100);
  const tipo = datos.tipo.trim().slice(0, 100);
  if (!nombre || !tipo || !necesidades.some((n) => n.id === datos.necesidad)) {
    throw new Error("Datos del emprendimiento incompletos.");
  }
  const supabase = supabaseServidor();
  const { data: antes } = await supabase.from("emprendimientos").select("id").eq("user_id", clave).maybeSingle();
  const { error } = await supabase
    .from("emprendimientos")
    .upsert({ user_id: clave, nombre, tipo, necesidad: datos.necesidad, tips_ia: null }, { onConflict: "user_id" });
  if (error) throw error;
  // Si es nuevo, le avisamos al dueño de Disco (solo el nombre del emprendimiento, sin datos personales).
  if (!antes) {
    await avisarAlDueno(`🎉 Nuevo emprendimiento en Disco: ${nombre}`, "¡Alguien nuevo llegó a Disco!", [
      `Emprendimiento: ${nombre}`,
      `De qué es: ${tipo}`,
    ]);
  }
}

const catalogo: Record<TipoGuardado, { id: string }[]> = {
  tip: tips,
  logo: ideasLogo,
  texto: textosRedes,
  producto: todasLasIdeasProductos,
  materia: todaLaMateriaPrima,
};

// Pone o quita la ⭐ de un tip, idea de logo o texto. Devuelve si quedó guardado.
// Los tips que crea la IA (id "ia-…") se guardan con su título y su texto.
export async function alternarGuardado(itemId: string, tipo: TipoGuardado, contenido?: { titulo: string; texto: string }) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  const tipIA = tipo === "tip" && /^ia-[a-z0-9]{1,13}$/.test(itemId) ? limpiarTipIA(contenido) : null;
  if (!tipIA && !catalogo[tipo]?.some((item) => item.id === itemId)) {
    throw new Error("Ese elemento no existe.");
  }
  const supabase = supabaseServidor();
  const { data: borrados, error } = await supabase
    .from("guardados")
    .delete()
    .eq("user_id", clave)
    .eq("item_id", itemId)
    .select("id");
  if (error) throw error;
  if (borrados && borrados.length > 0) return false;

  const { error: errorInsertar } = await supabase
    .from("guardados")
    .upsert({ user_id: clave, item_id: itemId, tipo, ...(tipIA ?? {}) }, { onConflict: "user_id,item_id", ignoreDuplicates: true });
  if (errorInsertar) throw errorInsertar;
  return true;
}

// Guarda el logo que eligió quien inició sesión. Cada persona tiene uno solo: el nuevo reemplaza al anterior.
export async function guardarLogo(datos: ConfigLogo) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  await exigirPro(user.id);
  const logo = limpiarLogo(datos);
  if (!logo) throw new Error("Ese logo no es válido.");
  const { error } = await supabaseServidor()
    .from("logos")
    .upsert(
      {
        user_id: clave,
        nombre: logo.nombre,
        estilo: logo.estilo,
        color1: logo.color1,
        color2: logo.color2,
        icono: logo.icono,
        plantilla: logo.plantilla,
        tres_d: logo.tresD === true,
        icono_3d: logo.iconoTresD === true,
        actualizado: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );
  if (error) throw error;
  return logo;
}

// Guarda la página web de quien inició sesión y le da un link único (por ejemplo /t/postres-luna).
export async function guardarWeb(datos: ConfigWeb) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  await exigirPro(user.id);
  const config = limpiarWeb(datos);
  if (!config) throw new Error("A tu página le falta información.");
  const supabase = supabaseServidor();

  // Si ya tenía página, conserva su link (cada cuenta tiene 1 sola web).
  const { data: actual } = await supabase
    .from("paginas")
    .select("slug, cambios_dia, dia_cambios")
    .eq("user_id", clave)
    .maybeSingle();
  let slug = actual?.slug as string | undefined;

  // Límite de cambios por día (día de Colombia).
  const hoy = new Date().toLocaleDateString("en-CA", { timeZone: "America/Bogota" });
  const cambiosHoy = actual?.dia_cambios === hoy ? Number(actual?.cambios_dia ?? 0) : 0;
  if (cambiosHoy >= cambiosWebPorDia) return { limite: true as const };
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
    .upsert(
      {
        user_id: clave,
        slug,
        datos: config,
        actualizado: new Date().toISOString(),
        cambios_dia: cambiosHoy + 1,
        dia_cambios: hoy,
      },
      { onConflict: "user_id" },
    );
  if (error) throw error;
  return { slug, config, cambiosRestantes: cambiosWebPorDia - cambiosHoy - 1 };
}

// Las funciones de Disco Pro solo se guardan si la persona tiene el plan activo.
async function exigirPro(userId: string) {
  if (!(await leerPlan(userId)).esPro) throw new Error("Necesitas Disco Pro para esto.");
}

// Prueba gratis: sin Disco Pro, cada cuenta puede probar UNA herramienta (el creador de logos o el de páginas web).
// Puede diseñar todo lo que quiera, pero no guardar, descargar ni publicar (eso lo revisa exigirPro).
// Es por cuenta, así que no cambia aunque cree otro emprendimiento.
export async function usarPruebaGratis(herramienta: HerramientaPrueba): Promise<HerramientaPrueba> {
  const { user } = await withAuth({ ensureSignedIn: true });
  if (herramienta !== "logo" && herramienta !== "web") throw new Error("Esa herramienta no existe.");
  const supabase = supabaseServidor();
  const { data: actual, error: errorLeer } = await supabase
    .from("pruebas_gratis")
    .select("herramienta")
    .eq("user_id", user.id)
    .maybeSingle();
  if (errorLeer) throw errorLeer;
  if (actual) {
    if (actual.herramienta !== herramienta) throw new Error("Ya usaste tu prueba gratis en otra herramienta.");
    return herramienta;
  }
  const { error } = await supabase.from("pruebas_gratis").insert({ user_id: user.id, herramienta });
  if (error) throw error;
  const clave = await claveActiva(user.id);
  const { data: emp } = await supabase.from("emprendimientos").select("nombre").eq("user_id", clave).maybeSingle();
  await avisarAlDueno("🎁 Alguien está probando Disco gratis", "¡Nueva prueba gratis!", [
    `Emprendimiento: ${emp?.nombre ?? "sin nombre todavía"}`,
    `Está probando el creador de ${herramienta === "logo" ? "logos" : "páginas web"}.`,
  ]);
  return herramienta;
}

// Guarda la lista de materia prima que compra el emprendimiento (por ejemplo: harina, tela).
export async function guardarMaterias(lista: string[]): Promise<string[]> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  const limpia = [...new Set(lista.map((m) => m.trim().toLowerCase().slice(0, 40)).filter(Boolean))].slice(0, 12);
  const { data, error } = await supabaseServidor()
    .from("emprendimientos")
    .update({ materias: limpia })
    .eq("user_id", clave)
    .select("materias")
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("Primero cuéntanos de tu emprendimiento.");
  return limpia;
}
