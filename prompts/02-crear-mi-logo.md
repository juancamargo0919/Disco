## Prompt del coding agent · Crear mi logo con IA

> ⚠️ No se construyó: crear imágenes con IA desde Disco necesita el plan Pro de ElevenLabs ($99 al mes). Lo reemplaza `03-creador-de-logos.md`.

**P · Persona:** Actúa como un diseñador de apps para jóvenes emprendedores y desarrollador web que sabe usar la IA de ElevenLabs para crear imágenes.

**I · Instrucciones:**
1. En **Mi espacio** (`src/components/mi-espacio.tsx`), agrega una sección nueva **"Crea tu logo con IA 🎨"**, debajo del formulario del emprendimiento. Solo aparece si el usuario ya guardó su emprendimiento.
2. En esa sección, el cliente cuenta **cómo quiere su logo**:
   - **Estilo:** botones para elegir uno (divertido, elegante, minimalista, moderno).
   - **Colores:** un campo corto (por ejemplo "rosado y café").
   - **Idea o dibujo:** un campo corto (por ejemplo "un cupcake con una corona").
   - Un botón **"Crear 3 opciones"**.
3. Con esos datos y el nombre y la descripción de su emprendimiento (que ya están en Supabase), crea **3 opciones de logo** con la generación de imágenes de ElevenLabs. Hazlo solo desde el servidor. Revisa la documentación actual de ElevenLabs antes de escribir el código.
4. Muestra las 3 opciones lado a lado (una debajo de otra en celular) mientras se crean, con un mensaje de "Creando tus logos…".
5. El cliente toca su favorita y aprieta **"Elegir este logo"**. Ese logo:
   - Se guarda en Supabase a su nombre, en un lugar privado (cada usuario ve solo lo suyo).
   - Aparece en **"Mis guardados"**, en una pestaña nueva **"Mi logo"**.
   - Tiene un botón **"Descargar"**.
6. Para cuidar los créditos gratis, cada usuario puede crear **máximo 3 tandas de opciones por día**. Si llega al límite, muéstrale un mensaje amable.
7. Cuenta en PostHog los eventos `logo_opciones_creadas` y `logo_elegido` (sin datos personales).
8. Junto al botón, pon un texto pequeño: "Muy pronto: $4.99 por logo. ¡Hoy es gratis!".

**D · Destinatario:** emprendedores jóvenes que están empezando y no tienen logo ni saben diseñar.

**L · Límites:**
- No cambies el formulario, los tips, las ideas de logo, los textos para redes ni el socio de marketing que ya funcionan.
- No cobres nada todavía: no hay servicio de pagos en el proyecto.
- Usa solo el stack del proyecto. La clave de ElevenLabs es secreta: va en .env.local y en Vercel, sin `NEXT_PUBLIC_`, nunca en el código.
- No crees páginas web ni imágenes de publicidad todavía.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link, entro a Mi espacio, describo mi logo, veo 3 opciones, elijo una y aparece en "Mis guardados" → "Mi logo". Si recargo, sigue ahí, y la puedo descargar.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

---

### Siguientes pasos (prompts futuros)
- **Paso 2 · Imágenes de publicidad:** igual que el logo. El cliente describe la imagen, la IA le da 3 opciones y elige una.
- **Paso 3 · Páginas web:** el cliente describe su página, ve 3 estilos y elige uno. Va en "Qué sigue".
