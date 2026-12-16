## Prompt del coding agent · Creador de logos con plantillas

**P · Persona:** Actúa como un diseñador de marcas para emprendedores jóvenes y desarrollador web que hace logos bonitos con plantillas, sin usar IA de imágenes.

**I · Instrucciones:**
1. En **Mi espacio** (`src/components/mi-espacio.tsx`), agrega una sección nueva **"Crea tu logo 🎨"** debajo del formulario del emprendimiento. Solo aparece si el usuario ya guardó su emprendimiento, y usa su nombre automáticamente (lo puede cambiar).
2. El cliente elige cómo quiere su logo:
   - **Estilo:** divertido, elegante, minimalista o moderno. Cada estilo cambia la letra y las formas.
   - **Colores:** 6 a 8 combinaciones de 2 colores para tocar, y la opción de escoger sus propios colores.
   - **Ícono:** unos 20 íconos para muchos tipos de emprendimiento (comida, postres, café, ropa, belleza, música, deportes, tecnología, mascotas, plantas, arte, libros, joyas, viajes…), dibujados en el código.
3. Muestra al instante **3 opciones de logo** con plantillas distintas (por ejemplo: sello redondo, horizontal con ícono y nombre, e inicial en un cuadro). Se actualizan en vivo cuando cambia algo. Se ven lado a lado en computador y una debajo de otra en celular.
4. El cliente toca su favorita y aprieta **"Elegir este logo"**:
   - Se guarda en Supabase a su nombre (la configuración: nombre, estilo, colores, ícono y plantilla), con una tabla nueva protegida con RLS y leída solo desde el servidor, igual que las demás. Cada usuario tiene un solo logo: si elige otro, se reemplaza.
   - Aparece en **"Mis guardados"**, en una pestaña nueva **"Mi logo"**.
   - Tiene un botón **"Descargar"** que baja el logo como imagen PNG con fondo transparente, lista para Instagram o WhatsApp.
5. Cuenta en PostHog los eventos `logo_elegido` (con estilo y plantilla) y `logo_descargado`, sin datos personales.
6. Pon un texto pequeño: "Muy pronto: logos dibujados con IA por $4.99 ✨".

**D · Destinatario:** emprendedores jóvenes que están empezando, no tienen logo y no saben diseñar.

**L · Límites:**
- No cambies el formulario, los tips, las ideas de logo, los textos para redes ni el socio de marketing que ya funcionan.
- No uses IA de imágenes ni servicios nuevos: todo se dibuja con plantillas en el código. No cobres nada.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén los colores de Disco en la sección, el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link entro a Mi espacio, elijo estilo, colores e ícono, veo 3 logos con el nombre de mi emprendimiento, elijo uno, aparece en "Mis guardados" → "Mi logo", sigue ahí si recargo y lo puedo descargar como imagen.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

---

### Siguientes pasos (prompts futuros)
- **Paso 2 · Mi página de emprendimiento:** una mini página web con su logo, slogan, qué vende y botón de WhatsApp o Instagram, con 3 estilos para elegir y su propio link.
- **Paso 3 · Imágenes de publicidad:** posts para redes con plantillas, 3 opciones para elegir.
