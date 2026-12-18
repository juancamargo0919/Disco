## Prompt del coding agent · Login con la marca de Disco

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web que conoce WorkOS AuthKit.

**I · Instrucciones:**
1. Revisa cómo funciona hoy el login: src/app/sign-in/route.ts y src/app/sign-up/route.ts mandan directo a la página de WorkOS.
2. Ponle la marca de Disco a la página de login de WorkOS (AuthKit): el logo de la D (círculo amarillo con la D azul oscuro), color principal azul #2F80ED, botones y detalles en amarillo #FFC93C y textos en azul oscuro #0B1F4D. Hazlo con el conector de WorkOS si se puede; si alguna parte solo se cambia en el panel de WorkOS, guíame paso a paso para hacerla yo.
3. Crea una pantalla de bienvenida de Disco antes del login (por ejemplo /entrar) con: el logo, el título "¡Hola! Bienvenido a Disco", el slogan "Tu idea merece crecer", una frase corta de lo que encuentras adentro (tips con IA, tu logo, tu web y Sofía) y dos botones: "Entrar" (va a /sign-in) y "Crear cuenta" (va a /sign-up).
4. Haz que los botones "Iniciar sesión" y "Crear cuenta" de la landing lleven a esa pantalla de bienvenida.

**D · Destinatario:** Emprendedores jóvenes que entran o crean su cuenta en Disco, y el público del Demo Day.

**L · Límites:**
- No cambies cómo funciona la cuenta por dentro: WorkOS sigue siendo el que revisa quién entra, y Mi espacio, los planes y los datos quedan igual.
- No toques el login de los clientes en las webs (/t/.../entrar).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link toco "Iniciar sesión", veo la bienvenida de Disco y al tocar "Entrar" llego a la página de WorkOS con el logo y los colores de Disco.
- Muéstrame una captura de la pantalla de bienvenida.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
