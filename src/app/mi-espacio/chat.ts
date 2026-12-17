"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { leerMisDatos } from "@/lib/datos";

// Cerebros gratis, en orden: si el primero está ocupado, Dani prueba el siguiente.
// Son modelos rápidos y sin "pensar en voz alta", para que Dani responda en segundos.
const CEREBROS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "z-ai/glm-5.3:free",
  "openrouter/free",
  "recursive/flint-v1.1:free",
];

export type MensajeChat = { rol: "yo" | "disco"; texto: string };

// Lo único que sabe el agente: datos de la app y del emprendimiento de esta persona.
function instrucciones(emprendimiento: { nombre: string; tipo: string; necesidad: string } | null) {
  const pantallas = [
    "Mis tips: cuentas de tu emprendimiento y recibes tips; guardas los favoritos con ⭐.",
    "Mi logo (Pro): creas tu logo en 3 pasos o con 'Créalo por mí'.",
    "Imágenes (Pro): publicidad lista para redes. Disco todavía no crea videos ni publica solo en tus redes: eso viene pronto. Para videos, da ideas de guion cortas.",
    "Mi web (Pro): tu página web con tus productos y pedidos por WhatsApp.",
    "Dónde vender: ferias, mercados, lugares con botón a Google Maps e ideas de apps para vender (como Rappi o Uber Eats; Disco no te inscribe, pero te explica cómo).",
    "Crecer: ideas de productos nuevos según tu emprendimiento y Mi materia prima (dónde comprar tus materiales, con botones a Éxito, Carulla, Mercado Libre, Homecenter, Rappi y Google Maps).",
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

  const cuerpo = {
    // Espacio de sobra: algunos modelos "piensan" antes de responder y si no les alcanza, responden vacío.
    max_tokens: 1500,
    reasoning: { effort: "low", exclude: true },
    temperature: 0.6,
    messages: [{ role: "system", content: instrucciones(emprendimiento) }, ...mensajes],
  };

  // Probamos los cerebros uno por uno: si uno está ocupado o responde vacío, pasamos al siguiente.
  const inicio = Date.now();
  // Dos vueltas: los modelos gratis se saturan unos segundos y luego vuelven a responder.
  const intentos = [...CEREBROS, ...CEREBROS];
  for (const [i, modelo] of intentos.entries()) {
    if (i === CEREBROS.length) await new Promise((listo) => setTimeout(listo, 1500));
    const quedan = 40000 - (Date.now() - inicio);
    if (quedan < 3000) break;
    try {
      const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${clave}`,
          "Content-Type": "application/json",
          "X-Title": "Disco",
        },
        body: JSON.stringify({ ...cuerpo, model: modelo }),
        signal: AbortSignal.timeout(Math.min(15000, quedan)),
      });
      if (!r.ok) {
        const error = (await r.text()).slice(0, 300);
        console.error(`[OpenRouter] ${modelo} →`, r.status, error);
        // Cupo diario de la cuenta agotado: ningún otro cerebro va a funcionar hoy.
        if (r.status === 402 || /per-day|per day|daily/i.test(error)) {
          return "Hoy ya respondí muchas preguntas y se me acabó el cupo gratis 🙈. Vuelve mañana o habla con Sofía abajo a la derecha.";
        }
        continue;
      }
      const datos = await r.json();
      const texto: string | undefined = datos?.choices?.[0]?.message?.content;
      if (texto?.trim()) return texto.trim();
      console.error(`[OpenRouter] ${modelo} respondió vacío`);
    } catch (e) {
      console.error(`[OpenRouter] ${modelo} no respondió:`, e);
    }
  }
  return "Uy, todos mis cerebros gratis están ocupados ahorita 😅. Intenta otra vez en un minuto o habla con Sofía abajo a la derecha.";
}
