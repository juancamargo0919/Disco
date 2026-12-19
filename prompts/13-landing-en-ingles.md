## Prompt del coding agent · Landing en español e inglés

**P · Persona:** Actúa como desarrollador web con Next.js y traductor de marketing para emprendedores jóvenes.

**I · Instrucciones:**
1. Crea la versión en inglés del contenido de la landing. Hoy los textos viven en src/content/producto.ts: agrega al lado la traducción de todo lo que se ve en la landing (título, subtítulo, slogan, pasos, beneficios, planes, plan anual, lo que viene, preguntas frecuentes y los textos del agente). Usa un inglés natural y cercano para jóvenes, no una traducción palabra por palabra.
2. Traduce también los textos que están escritos directo en src/app/page.tsx (botones, títulos de sección, pie de página).
3. Arriba en la barra de la landing pon un botón pequeño **ES / EN**, con el idioma activo resaltado en amarillo Disco (#FFC93C). Al tocarlo, la landing cambia de idioma al instante.
4. Guarda el idioma elegido en el navegador (una cookie) para que, si recarga o vuelve otro día, la landing siga en ese idioma. La primera vez, si el celular o computador de la persona está en inglés, muéstrala en inglés; si no, en español.
5. Cambia el lang de la página (layout) a "en" o "es" según el idioma, para que Google y los lectores de pantalla lo entiendan.
6. Cuenta en PostHog cuando alguien cambia de idioma con un evento "idioma_cambiado" y el idioma elegido, sin datos personales.

**D · Destinatario:** Emprendedores jóvenes de otros países que llegan a Disco y no hablan español.

**L · Límites:**
- Solo la landing (la página de inicio). No traduzcas Mi espacio, la pantalla de entrar ni las webs de los clientes todavía.
- Los precios se quedan igual en pesos colombianos; solo se traduce el texto alrededor.
- No cambies el diseño, los colores ni el orden de las secciones.
- No toques a Sofía: ya habla varios idiomas.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Abro mi link, toco EN y toda la landing sale en inglés; toco ES y vuelve a español.
- Recargo la página y sigue en el idioma que elegí.
- El botón ES / EN se ve bien en celular y no tapa el menú ni el botón de entrar.
- Muéstrame una captura de la landing en inglés y otra en español.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otros prompts):**
1. Mi espacio en inglés (activar English en Configuración).
2. Que cada emprendedor elija si su web sale en español o en inglés.
