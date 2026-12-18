# Estudio de ganancias de Disco según los clientes Pro

Hecho el 18 de diciembre de 2026. Son **estimaciones** para planear, no promesas. Todo en **pesos colombianos al mes**, con 1 dólar ≈ 4.000 pesos.

## Supuestos

- Cada cliente Pro paga **40.000 pesos al mes** (9,99 dólares).
- Por cada cliente Pro hay unos **10 usuarios** en total (9 usan el plan gratis).
- **Sofía (voz) es solo para Pro**: unos 3 minutos al mes por cliente. Los usuarios gratis usan a Dani (texto).
- El servicio de pagos cobra **4 %** de cada cobro.
- Además hay una carga única de **40.000 pesos** en OpenRouter (Dani y tips), que no se vence y no está en la tabla.
- No incluye impuestos.

## Resultado

| Clientes Pro | Usuarios en total | 💰 Te entra | 💸 Servicios | 🧾 Comisión de pagos | ✅ Te queda |
|---|---|---|---|---|---|
| 5 | 50 | 200.000 | 104.000 | 8.000 | **88.000** |
| 10 | 100 | 400.000 | 104.000 | 16.000 | **280.000** |
| 50 | 500 | 2.000.000 | 168.000 | 80.000 | **1.752.000** |
| 100 | 1.000 | 4.000.000 | 316.000 | 160.000 | **3.524.000** |
| 500 | 5.000 | 20.000.000 | 900.000 | 800.000 | **18.300.000** |
| 1.000 | 10.000 | 40.000.000 | 1.780.000 | 1.600.000 | **36.620.000** |
| 10.000 | 100.000 | 400.000.000 | ~15.000.000 | 16.000.000 | **~369.000.000** |

Con 10.000 clientes los números son más aproximados: a ese tamaño también habría que pagar personas (soporte, programadores), contadores e impuestos.

## Qué hay en "Servicios"

| Clientes Pro | Vercel | Supabase | Sofía | Dani y tips | Correos | Métricas | Total |
|---|---|---|---|---|---|---|---|
| 5 | 80.000 | 0 | 24.000 | 0 | 0 | 0 | 104.000 |
| 10 | 80.000 | 0 | 24.000 | 0 | 0 | 0 | 104.000 |
| 50 | 80.000 | 0 | 88.000 | 0 | 0 | 0 | 168.000 |
| 100 | 80.000 | 100.000 | 96.000 | 40.000 | 0 | 0 | 316.000 |
| 500 | 80.000 | 100.000 | 480.000 | 120.000 | 80.000 | 40.000 | 900.000 |
| 1.000 | 160.000 | 140.000 | 960.000 | 240.000 | 80.000 | 200.000 | 1.780.000 |

## Conclusiones

1. **Con 3 clientes Pro ya no pierdes plata**: cubres Vercel y Sofía.
2. **Desde 10 clientes Pro**, de cada 10 pesos que entran te quedan unos 7.
3. **Desde 100 clientes Pro**, te quedan casi 9 de cada 10 pesos: los costos crecen mucho más despacio que los ingresos.
4. **Lo que más pesa al crecer** es la comisión de pagos y Sofía.
5. **Lo difícil no son los costos, es conseguir los clientes.** Si en vez de 1 de cada 10 paga 1 de cada 20, necesitas el doble de usuarios para la misma ganancia.

Ver también: `estudio-de-costos.md` (precios de cada servicio y fuentes).
