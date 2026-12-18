# Estudio de costos de Disco: ¿cuánto pagaría al mes si crece?

Hecho el 18 de diciembre de 2026 con los precios públicos de cada servicio. Son **estimaciones**: los precios cambian y el uso real puede ser distinto. Valores en dólares (USD).

## Supuestos

- **Usuarios activos al mes:** personas que entran a Disco al menos una vez en el mes.
- **1 de cada 10 paga Disco Pro** ($9.99 al mes).
- Cada usuario habla con **Sofía unos 3 minutos al mes**, le hace **unas 20 preguntas a Dani o a los tips con IA**, genera **unos 200 eventos** en PostHog y sube **unas 5 fotos** (150 KB cada una).
- Desde que Disco cobre, Vercel exige el plan Pro: el plan gratis (Hobby) es para proyectos personales, no comerciales.

## Precio de cada servicio

| Servicio | Gratis hasta | Cuando se pasa |
|---|---|---|
| Vercel (la página) | Uso personal, no comercial | Pro: $20/mes |
| Supabase (los datos) | 500 MB de datos, 1 GB de fotos, se pausa si nadie entra en una semana | Pro: $25/mes (8 GB de datos, 100 GB de fotos) |
| WorkOS (las cuentas) | 1 millón de usuarios al mes | $2.500 por cada millón extra |
| PostHog (las métricas) | 1 millón de eventos al mes | Unos $0.00005 por evento |
| Resend (los correos) | 3.000 correos al mes, máximo 100 al día | Pro: $20/mes (50.000 correos) |
| OpenRouter (Dani y los tips) | 50 preguntas al día (1.000 al día si se cargan $10 una vez) | Modelos pagos: centavos por cada mil preguntas |
| ElevenLabs (Sofía) | 10.000 créditos al mes (unos pocos minutos) | $0.08 por minuto de conversación (Creator: $22/mes con 275 minutos) |
| Dominio propio | — | Unos $12 al año (≈ $1/mes) |

## Tres escenarios

| Servicio | 100 usuarios | 1.000 usuarios | 10.000 usuarios |
|---|---|---|---|
| Vercel | $20 | $20 | ~$40 |
| Supabase | $0 | $25 | ~$35 |
| WorkOS | $0 | $0 | $0 |
| PostHog | $0 | $0 | ~$50 |
| Resend | $0 | $20 | $20 |
| OpenRouter (Dani y tips) | $0 (carga única de $10) | ~$10 | ~$60 |
| ElevenLabs (Sofía) | $22 | ~$240 | ~$2.400 |
| Dominio | $1 | $1 | $1 |
| **Total al mes** | **~$43** | **~$316** | **~$2.606** |
| **Lo que entra** (1 de cada 10 en Pro) | $100 | $999 | $9.990 |
| **Lo que queda** | **~$57** | **~$683** | **~$7.384** |

A lo que queda hay que restarle la comisión del servicio de pagos (normalmente entre 3 % y 5 % de cada cobro) cuando Disco cobre de verdad.

## Lo más importante

1. **Sofía es casi todo el costo** (entre el 75 % y el 90 %). Cada minuto de voz cuesta $0.08.
2. **Si Sofía es solo para Disco Pro**, con 10.000 usuarios la voz bajaría de ~$2.400 a ~$240, y el total quedaría en **~$450 al mes**.
3. **Las cuentas (WorkOS) y los datos (Supabase) son baratísimos**: casi gratis hasta miles de usuarios.
4. **Punto de equilibrio:** con unos **5 clientes en Pro** se paga todo lo de los primeros 100 usuarios.

## Fuentes

- Vercel: https://vercel.com/pricing
- Supabase: https://supabase.com/pricing
- WorkOS: https://workos.com/docs/authkit/environments
- PostHog: https://posthog.com/product-analytics/pricing
- Resend: https://resend.com/pricing
- OpenRouter: https://openrouter.ai/pricing
- ElevenLabs: https://elevenlabs.io/pricing/agents
