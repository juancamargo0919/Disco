## Prompt del coding agent · Pantalla "Mi espacio"

**P · Persona:** Actúa como diseñador y desarrollador de apps para jóvenes emprendedores.

**I · Instrucciones:**
1. Crea los datos de ejemplo en `src/content/ejemplo.ts`: un emprendimiento de ejemplo (nombre, tipo y qué necesita), 6 tips de ejemplo (título, texto corto y categoría: vender más, redes sociales o precios), 3 ideas de logo y 3 textos para redes.
2. Crea la página privada `/mi-espacio` (solo con sesión iniciada, igual que `/mi-cuenta`) con:
   - Un saludo "¡Hola, [nombre]!".
   - Un formulario: de qué es tu emprendimiento y qué necesitas (vender más, redes sociales, precios). Al enviarlo, muestra los tips de ejemplo de esa necesidad.
   - Cada tip con una ⭐: al tocarla se guarda en "Mis guardados" y al tocarla otra vez se quita.
   - Un recuadro "Tu socio de marketing · muy pronto", reservado para el agente de voz (Capa 5).
   - Una sección "Mis guardados" con pestañas: Tips, Ideas de logo y Textos para redes.
3. En la página de inicio, cuando la persona ya inició sesión, el botón "Empieza" dice "Comienza" y lleva a `/mi-espacio`. Después de iniciar sesión, la persona llega a `/mi-espacio`.
4. En `/mi-cuenta` agrega un botón para ir a "Mi espacio".

**D · Destinatario:** Emprendedores que están empezando y no saben por dónde arrancar (ver FICHA.md).

**L · Límites:**
- No cambies el diseño de la landing ni de "Mi cuenta", ni el login con WorkOS.
- Todavía no conectes Supabase: los guardados viven solo mientras la página está abierta (se guardan de verdad en la Capa 3).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Usa los colores de Disco (amarillo #FFC93C y azul #2F80ED). Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Entro a mi link, inicio sesión y llego a "Mi espacio". Lleno el formulario, veo mis tips, toco la ⭐ y el tip aparece en "Mis guardados".
- En la página de inicio, con sesión iniciada, el botón dice "Comienza".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:** guardar de verdad los favoritos (`/capa-3-datos`) y poner el agente en su recuadro (`/capa-5-voz`).
