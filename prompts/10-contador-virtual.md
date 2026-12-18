## Prompt del coding agent · Contador virtual en Mi espacio

**P · Persona:** Actúa como diseñador de apps de finanzas para jóvenes y desarrollador web con Next.js y Supabase.

**I · Instrucciones:**
1. Crea una sección nueva en Mi espacio llamada "Mi contador" (ruta /mi-espacio/contador) y agrégala al menú en src/components/menu-espacio.tsx con el ícono 💰, después de "Crecer".
2. Arriba, 3 tarjetas grandes: "💵 Vendido en total" (verde), "🧾 Gastado en total" (rojo suave) y "📈 Ganancia" (ventas menos gastos: verde si gano, rojo si pierdo, con el porcentaje de ganancia).
3. Debajo, un formulario corto para anotar un movimiento: tipo (Venta o Gasto), qué fue (por ejemplo "3 tortas" o "harina"), cuánto (con la misma moneda y los puntos/comas automáticos que ya usan los precios de la web, src/content/web.ts) y la fecha (hoy por defecto).
4. Una lista de los movimientos, del más nuevo al más viejo, con un botón para borrar cada uno si me equivoco.
5. Un filtro sencillo: "Este mes" o "Todo".
6. Guarda los movimientos en Supabase en una tabla nueva (movimientos) con RLS activado y sin políticas públicas, leyendo y escribiendo solo desde el servidor, igual que las otras tablas. Cada emprendimiento tiene su propio contador (usa la misma "clave" de emprendimiento que el resto de Mi espacio).
7. Cuenta en PostHog el evento "movimiento_anotado" (solo si fue venta o gasto, sin montos ni textos).
8. Cuéntale a Dani (src/app/mi-espacio/chat.ts) que existe Mi contador.

**D · Destinatario:** Emprendedores jóvenes que venden algo y quieren saber, sin saber de contabilidad, cuánto venden, cuánto gastan y cuánto ganan de verdad.

**L · Límites:**
- Gratis para todos (no lo bloquees con Disco Pro).
- No cambies la calculadora Mi ganancia ni Mi materia prima: siguen igual.
- No mandes montos, nombres ni correos a PostHog.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link entro a Mi espacio → Mi contador, anoto una venta de $50.000 y un gasto de $20.000, y veo: vendido $50.000, gastado $20.000, ganancia $30.000 (60 %). Recargo la página y siguen ahí.
- Si cambio de emprendimiento, el contador es otro.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (otro prompt):** una gráfica de ventas por mes y que los pedidos de WhatsApp de la web se puedan pasar al contador con un toque.
