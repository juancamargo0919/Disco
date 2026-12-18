"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { necesidades } from "@/content/ejemplo";
import { leerMisDatos } from "@/lib/datos";
import { claveActiva } from "@/lib/espacio";
import { supabaseServidor } from "@/lib/supabase";
import { preguntarIA } from "@/lib/ia";
import { idDeTipIA, limpiarTipIA, type TipIA } from "@/content/tips-ia";

// La IA crea tips nuevos para el emprendimiento de quien inició sesión.
// Si no responde, devuelve null y la pantalla muestra los tips de respaldo.
export async function crearTipsConIA(yaVistos: string[] = []): Promise<TipIA[] | null> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const { emprendimiento } = await leerMisDatos(await claveActiva(user.id), user.id);
  if (!emprendimiento) return null;
  const necesidad = necesidades.find((n) => n.id === emprendimiento.necesidad)?.nombre ?? "Vender más";

  const sistema = [
    "Eres el experto en marketing de Disco, una app para emprendedores jóvenes de Colombia (13 a 17 años).",
    "Escribe 4 tips nuevos, concretos y fáciles de hacer esta semana, en español de Colombia, cercanos y motivadores.",
    "Cada tip debe ser específico para el emprendimiento (usa sus productos), con un número o ejemplo real (precios en pesos colombianos, cantidades, días).",
    "No pidas datos personales, no prometas ventas ni des consejos de préstamos o inversiones.",
    'Responde SOLO con un arreglo JSON, sin texto antes ni después, así: [{"titulo":"máximo 5 palabras con un emoji al inicio","texto":"1 o 2 frases cortas"}]',
  ].join("\n");
  const pedido = [
    `Emprendimiento: "${emprendimiento.nombre}", es de ${emprendimiento.tipo}.`,
    `Lo que más necesita: ${necesidad}.`,
    yaVistos.length ? `No repitas estos tips: ${yaVistos.slice(-12).join(" | ")}.` : "",
  ].join("\n");

  const r = await preguntarIA(
    [
      { role: "system", content: sistema },
      { role: "user", content: pedido },
    ],
    {
      temperatura: 0.9,
      limiteMs: 55000,
      porIntentoMs: 20000,
      // Respuesta corta y sin "pensar", para que llegue rápido aunque la IA gratis esté llena.
      maxTokens: 700,
      sinPensar: true,
      cerebros: [
        "openrouter/free",
        "scaledown/toolcall-fast:free",
        "google/gemma-4-31b-it:free",
        "z-ai/glm-5.3:free",
        "liquid/lfm-3-1.7b:free",
      ],
    },
  );
  if (!r.ok) return null;

  try {
    const json = r.texto.slice(r.texto.indexOf("["), r.texto.lastIndexOf("]") + 1);
    const lista: unknown = JSON.parse(json);
    if (!Array.isArray(lista)) return null;
    const tips = lista
      .map((t) => limpiarTipIA(t))
      .filter((t): t is Omit<TipIA, "id"> => t !== null)
      .slice(0, 6)
      .map((t) => ({ ...t, id: idDeTipIA(t.titulo, t.texto) }));
    if (!tips.length) return null;
    // Los guardamos para mostrarlos al instante la próxima vez.
    await supabaseServidor().from("emprendimientos").update({ tips_ia: tips }).eq("user_id", await claveActiva(user.id));
    return tips;
  } catch {
    console.error("[Tips IA] la respuesta no era JSON:", r.texto.slice(0, 200));
    return null;
  }
}
