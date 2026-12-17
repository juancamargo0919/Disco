"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { leerMisDatos } from "@/lib/datos";

// Cerebros gratis, en orden: si el primero está ocupado, OpenRouter prueba el siguiente.
// Son modelos rápidos y sin "pensar en voz alta", para que Dani responda en segundos.
const CEREBROS = [
  "google/gemma-4-31b-it:free",
  "nvidia/nemotron-3.5-lightning:free",
  "openrouter/free",
];

export type MensajeChat = { rol: "yo" | "disco"; texto: string };

// Lo único que sabe el agente: datos de la app y del emprendimiento de esta persona.
function instrucciones(emprendimiento: { nombre: string; tipo: string; necesidad: string } | null) {
  const pantallas = [
    "Mis tips: cuentas de tu emprendimiento y recibes tips; guardas los favoritos con ⭐.",
    "Mi logo (Pro): creas tu logo en 3 pasos o con 'Créalo por mí'.",
    "Imágenes (Pro): publicidad lista para redes.",
    "Mi web (Pro): tu página web con tus productos y pedidos por WhatsApp.",
    "Dónde vender: ideas de lugares y apps para vender.",
    "Crecer → Mi materia prima: dónde comprar tus materiales.",
    "Mi proyecto (Pro), Mi plan (prueba gratis de Pro) y Guardados.",
    "Sofía: la socia de marketing por voz, botón 'Hablar con mi socio' abajo a la derecha. Arma 3 logos con 3 ideas.",
  ];
  return [
    `Eres Dani, el asistente por chat de ${producto.nombre} ("${producto.slogan}"). ${producto.subtitulo}`,
    "Responde SIEMPRE en español de Colombia, cercano, en máximo 3 frases cortas, con un paso concreto.",
    "Sé muy específico: usa el nombre y los productos del emprendimiento, da números reales (precios, cantidades, días) y un ejemplo listo para usar (por ejemplo el texto de una publicación).",
    "Si piden un logo o una página web, explica en qué pantalla de Disco se hace en un paso, o recomienda pedírselo a Sofía, que los crea sola.",
    "Solo hablas de Disco y de cómo hacer crecer el emprendimiento del usuario (ventas, redes, precios, logo, dónde vender).",
    "Si preguntan otra cosa, dilo con amabilidad y vuelve al emprendimiento. No inventes funciones que no están en esta lista.",
    "No pidas datos personales (correo, teléfono, dirección, documentos) ni des consejos de inversión.",
    "Pantallas de Disco:\n- " + pantallas.join("\n- "),
    emprendimiento
      ? `El emprendimiento del usuario se llama "${emprendimiento.nombre}", es de ${emprendimiento.tipo} y necesita: ${emprendimiento.necesidad}.`
      : "El usuario todavía no ha contado de su emprendimiento: invítalo a hacerlo en Mis tips.",
  ].join("\n\n");
}

export async function preguntarADisco(historial: MensajeChat[]): Promise<string> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = process.env.OPENROUTER_API_KEY;
  if (!clave) return "Estoy descansando un momento 😴. Mientras tanto, habla con Sofía abajo a la derecha.";

  const { emprendimiento } = await leerMisDatos(user.id);
  // Solo los últimos mensajes, cortos, para no gastar cupo.
  const mensajes = historial.slice(-8).map((m) => ({
    role: m.rol === "yo" ? "user" : "assistant",
    content: m.texto.slice(0, 500),
  }));

  try {
    const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${clave}`,
        "Content-Type": "application/json",
        "X-Title": "Disco",
      },
      body: JSON.stringify({
        models: CEREBROS,
        max_tokens: 300,
        temperature: 0.6,
        reasoning: { enabled: false },
        messages: [{ role: "system", content: instrucciones(emprendimiento) }, ...mensajes],
      }),
      // Si en 25 segundos no responde, no dejamos a la persona esperando.
      signal: AbortSignal.timeout(25000),
    });
    if (r.status === 429 || r.status === 402) {
      return "Hoy ya respondí muchas preguntas y se me acabó el cupo gratis 🙈. Vuelve más tarde o habla con Sofía abajo a la derecha.";
    }
    if (!r.ok) {
      console.error("[OpenRouter] error:", r.status, (await r.text()).slice(0, 300));
      return "Uy, no pude pensar la respuesta 😅. Intenta otra vez en un momentico.";
    }
    const datos = await r.json();
    const texto: string | undefined = datos?.choices?.[0]?.message?.content;
    return texto?.trim() || "Mmm, no se me ocurrió nada. ¿Me lo preguntas de otra forma?";
  } catch (e) {
    console.error("[OpenRouter] no respondió:", e);
    return "Uy, no pude conectarme 😅. Intenta otra vez en un momentico.";
  }
}
