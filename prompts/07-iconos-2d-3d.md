## Prompt del coding agent · Íconos en 2D o 3D en logos y webs

**P · Persona:** Actúa como diseñador gráfico y desarrollador web de apps para jóvenes emprendedores.

**I · Instrucciones:**
1. En el creador de logos (src/components/creador-logo.tsx), agrega debajo de los colores una opción aparte solo para el ícono: "Ícono ▢ 2D" o "Ícono 🧊 3D". Es distinta del botón 2D/3D que ya tiene el logo completo.
2. Guarda esa elección en la configuración del logo (src/content/logos.ts) y en Supabase, igual que ya se guarda tresD.
3. En el dibujo del logo (src/components/logo.tsx), cuando el ícono está en 3D, dale volumen solo al ícono: relieve, brillo y sombra, sin cambiar el resto del logo.
4. En el creador de páginas web (src/components/creador-web.tsx), agrega la misma opción "Íconos ▢ 2D / 🧊 3D" y guárdala en la configuración de la web (src/content/web.ts).
5. En la web del cliente (src/components/web.tsx), cuando está en 3D, muestra en 3D todos los íconos: las tarjetas de productos, la portada, el producto estrella y los beneficios. Si un producto tiene foto real, se sigue viendo la foto.
6. Que las webs y logos que ya existen se queden en 2D, como están hoy.

**D · Destinatario:** Jóvenes emprendedores de 13 a 17 años que crean su logo y su página web con Disco.

**L · Límites:**
- No cambies el botón 2D/3D que ya tiene el logo completo, ni las fotos de la cámara, ni los precios con moneda.
- No agregues librerías ni servicios nuevos: el 3D se hace con el mismo dibujo de los íconos.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En Mi logo puedo elegir el ícono en 2D o 3D y lo veo cambiar al instante.
- En Mi web puedo elegir íconos en 2D o 3D y en mi web publicada los íconos salen con volumen.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
