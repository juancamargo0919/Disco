## Prompt del coding agent · "Hecho con Disco" en las webs de los clientes

**P · Persona:** Actúa como experto en crecimiento de apps (growth) y desarrollador web con Next.js.

**I · Instrucciones:**
1. En src/components/web.tsx, al pie de cada web (donde hoy dice "Página creada con Disco 💿" como texto suelto), cámbialo por un sello pequeño y bonito que se pueda tocar: un círculo amarillo con la D y el texto "Hecho con Disco · Crea la tuya gratis".
2. Que lleve a mi página principal (https://disco-r3vb.vercel.app) con una marca en el link (?desde=web-cliente) para saber que llegaron por ahí. Que abra en una pestaña nueva.
3. Que se vea bien en las 5 plantillas (Clásica, Divertida, Oscura, Profesional y Fiesta), en celular y en computador, sin tapar el carrito ni el botón de WhatsApp.
4. En la vista previa del creador de webs (Mi web) también se debe ver, para que el emprendedor sepa que sale.
5. En la landing, si alguien llega con ?desde=web-cliente, cuenta en PostHog el evento "llego_desde_web_cliente" (sin datos personales), para ver cuántos usuarios nuevos trae.

**D · Destinatario:** Las personas que visitan las webs de los emprendedores (posibles nuevos usuarios de Disco) y yo, para medir cuántos llegan.

**L · Límites:**
- No cambies nada más de las webs: productos, carrito, WhatsApp, fotos y "Mis números" quedan igual.
- No mandes datos personales ni el nombre de la web del cliente a PostHog.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" de Disco y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro una web publicada (por ejemplo /t/dude-perfecr), bajo hasta el final y veo el sello "Hecho con Disco". Al tocarlo se abre mi página principal.
- Muéstrame una captura del sello en al menos 2 plantillas (una clara y la oscura).
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguiente paso (otro prompt):** que los usuarios Business puedan quitar el sello, como beneficio extra.
