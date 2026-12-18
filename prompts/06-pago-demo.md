## Prompt del coding agent · Pago de Disco Pro y Business en modo demo

**P · Persona:** Actúa como desarrollador web y diseñador de apps para jóvenes emprendedores.

**I · Instrucciones:**
1. En la pantalla "Mi plan" (src/components/mi-plan.tsx), cambia los botones "💳 Pagar $9.99 al mes · No disponible" (Disco Pro) y "💳 Pagar $19.99 al mes · No disponible" (Disco Business) por botones que sí funcionen: "💳 Pagar Disco Pro" y "💳 Pagar Disco Business".
2. Al tocar uno se abre una pantalla de pago en modo demo con: el nombre del plan, el precio, el aviso grande "Modo demo: no se cobra dinero" y un botón "✅ Confirmar pago (demo)". NO pide datos de tarjeta ni datos personales.
3. Al confirmar, una acción del servidor activa ese plan (pro o business) para la cuenta en la tabla planes de Supabase, con vencimiento en 1 hora. Cada cuenta puede usar el pago demo una sola vez (guárdalo en Supabase); si ya lo usó, el botón dice "Ya usaste tu pago demo".
4. Muestra un mensaje de éxito ("🎉 ¡Listo! Tienes Disco Pro por 1 hora") y que el resto de Mi espacio se desbloquee sin tener que recargar.
5. Cambia el plan de mi cuenta (la única fila que hay hoy en la tabla planes, que es "pro") a "business", sin vencimiento, para tener hasta 5 emprendimientos.
6. Actualiza el texto de abajo de Mi plan, a Sofía y a Dani para que expliquen el pago en modo demo.

**D · Destinatario:** Jóvenes emprendedores de 13 a 17 años que usan Disco, y el público del Demo Day que ve cómo sería pagar.

**L · Límites:**
- No se cobra dinero de verdad y no se conecta ningún servicio de pagos nuevo (nada de Stripe ni Mercado Pago).
- No pidas tarjeta, correo ni datos personales en la pantalla de pago.
- No cambies la regla de la prueba gratis (1 herramienta sin guardar ni publicar) para las cuentas que no pagan.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En Mi plan, con una cuenta nueva, toco "Pagar Disco Pro", confirmo y tengo Pro por 1 hora; no puedo volver a hacerlo.
- Mi cuenta aparece con Disco Business y puede tener hasta 5 emprendimientos.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
