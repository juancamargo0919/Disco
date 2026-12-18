## Prompt del coding agent · Configuración en Mi espacio

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web con Next.js, WorkOS y Supabase.

**I · Instrucciones:**
1. Crea la pantalla "Configuración" en /mi-espacio/configuracion y agrégala al final del menú de Mi espacio (src/components/menu-espacio.tsx) con el ícono ⚙️.
2. Organízala en tarjetas, una por tema:
   - 👤 **Mi cuenta:** mi nombre y mi correo (de WorkOS, solo para verlos) y el botón "Cerrar sesión".
   - 💳 **Mi plan:** cuál tengo (Gratis, Pro o Business), hasta cuándo, y un botón "Ver planes" que lleva a Mi plan.
   - 🏪 **Mis emprendimientos:** en cuál estoy trabajando, cuántos tengo y un botón que lleva a Mis emprendimientos.
   - 🔔 **Notificaciones:** un interruptor "Recibir correos de Disco" (prendido por defecto). Si lo apago, Disco no me manda correos (por ejemplo, el de bienvenida).
   - 💱 **Moneda preferida:** una lista con las monedas que ya usa Disco (src/content/web.ts). Esa moneda sale elegida por defecto en Mi contador y al crear una web nueva.
   - 🌓 **Apariencia:** tres opciones: Clara, Oscura y Automática (según el celular). En modo oscuro, Mi espacio usa fondo azul oscuro (#0B1F4D), textos claros y el amarillo de Disco en los botones. Por ahora el modo oscuro aplica solo a Mi espacio.
   - 🌍 **Idioma:** muestra "Español" elegido y "English · Próximamente" desactivado.
3. Guarda las preferencias (correos, moneda y apariencia) en Supabase en una tabla nueva "preferencias", una fila por cuenta (user_id de WorkOS), con RLS activado y sin políticas públicas, leyendo y escribiendo solo desde el servidor. La apariencia también se guarda en el navegador para que la página no "parpadee" al cargar.
4. Cada cambio se guarda solo al tocarlo y muestra un mensaje corto: "✅ Guardado".
5. Cuéntale a Dani (src/app/mi-espacio/chat.ts) que existe Configuración y qué se puede cambiar ahí.

**D · Destinatario:** Emprendedores jóvenes que usan Mi espacio y quieren ajustar Disco a su gusto.

**L · Límites:**
- No cambies cómo se entra ni el pago demo: WorkOS sigue manejando las cuentas y Mi plan funciona igual.
- No traduzcas Disco a inglés todavía (eso va en otro prompt).
- No cambies las webs de los clientes ni la landing: el modo oscuro es solo para Mi espacio.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link entro a Mi espacio → ⚙️ Configuración y veo las 7 tarjetas.
- Elijo "Oscura" y Mi espacio se pone oscuro; recargo la página y sigue oscuro.
- Elijo "USD" como moneda, voy a Mi contador y sale USD elegido.
- Muéstrame una captura de Configuración en modo claro y otra en modo oscuro.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otros prompts):**
1. Disco en inglés (traducir Mi espacio y la landing, y que Dani y los tips respondan en el idioma elegido).
2. Modo oscuro también en la landing.
