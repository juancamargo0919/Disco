"use client";

import { useEffect, useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { guardarMaterias } from "@/app/mi-espacio/acciones";
import { tiendasMateria } from "@/content/vender";
import { revisarPrecios, type Precio } from "@/app/mi-espacio/precios";
import { contar } from "@/lib/metricas";

const pesos = (n: number) =>
  `${n < 0 ? "-" : ""}$${Math.round(Math.abs(n)).toLocaleString("es-CO")}`;
// Convierte lo que escribe el cliente ("12.500", "$8000") en un número.
const numero = (t: string) => Number(t.replace(/[^0-9]/g, "")) || 0;

// Lo que el cliente escribe en la calculadora. Se guarda en su celular o computador.
type Costo = { precio: string; cantidad: string };
type Calculadora = {
  costos: Record<string, Costo>;
  productos: string;
  precioVenta: string;
};
const CLAVE_CALCULADORA = "disco-calculadora";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;

// El cliente escribe qué materia prima compra y Disco le da botones para buscarla en tiendas famosas.
export function MisMaterias({ iniciales }: { iniciales: string[] }) {
  const [materias, setMaterias] = useState<string[]>(iniciales);
  const [nueva, setNueva] = useState("");
  const [guardando, iniciar] = useTransition();
  const [error, setError] = useState<string | null>(null);
  // Precios que Disco encontró para cada materia prima (null = todavía buscando).
  const [precios, setPrecios] = useState<Record<string, Precio[] | null>>({});
  const [calc, setCalc] = useState<Calculadora>({
    costos: {},
    productos: "",
    precioVenta: "",
  });
  const [listo, setListo] = useState(false);

  // Al abrir, trae lo que había escrito antes; después, guarda cada cambio.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const guardada = JSON.parse(
          localStorage.getItem(CLAVE_CALCULADORA) ?? "null",
        );
        if (guardada && typeof guardada === "object")
          setCalc({ costos: {}, productos: "", precioVenta: "", ...guardada });
      } catch {}
      setListo(true);
    }, 0);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (listo) localStorage.setItem(CLAVE_CALCULADORA, JSON.stringify(calc));
  }, [calc, listo]);

  const costoDe = (m: string): Costo =>
    calc.costos[m] ?? { precio: "", cantidad: "1" };
  const cambiarCosto = (m: string, cambio: Partial<Costo>) =>
    setCalc((c) => ({
      ...c,
      costos: { ...c.costos, [m]: { ...costoDe(m), ...cambio } },
    }));
  const subtotal = (m: string) =>
    numero(costoDe(m).precio) * (numero(costoDe(m).cantidad) || 0);

  // Las cuentas: cuánto cuesta todo, cuánto vende y cuánto gana.
  const costoTotal = materias.reduce((suma, m) => suma + subtotal(m), 0);
  const cuantos = numero(calc.productos);
  const precioVenta = numero(calc.precioVenta);
  const ventas = cuantos * precioVenta;
  const ganancia = ventas - costoTotal;
  const costoPorProducto = cuantos > 0 ? costoTotal / cuantos : 0;
  const gananciaPorProducto = precioVenta - costoPorProducto;
  const porcentaje = ventas > 0 ? Math.round((ganancia / ventas) * 100) : 0;
  const hayCuentas = costoTotal > 0 && cuantos > 0 && precioVenta > 0;
  const colorPorcentaje =
    porcentaje < 0 ? "#DC2626" : porcentaje < 30 ? "#D97706" : "#16A34A";

  const revisar = async (m: string) => {
    setPrecios((p) => ({ ...p, [m]: null }));
    contar("precios_revisados");
    try {
      const r = await revisarPrecios(m);
      setPrecios((p) => ({ ...p, [m]: r }));
    } catch {
      setPrecios((p) => ({ ...p, [m]: [] }));
    }
  };

  const guardar = (lista: string[]) =>
    iniciar(async () => {
      try {
        setMaterias(await guardarMaterias(lista));
        setError(null);
      } catch {
        setError("No pudimos guardar tu lista. Intenta de nuevo.");
      }
    });

  const agregar = () => {
    const m = nueva.trim().toLowerCase();
    if (!m || materias.includes(m) || materias.length >= 12) return;
    setNueva("");
    guardar([...materias, m]);
  };

  return (
    <section
      className="rounded-3xl border-2 p-6"
      style={{ borderColor: borde, background: `${principal}14` }}
    >
      <h2 className="text-2xl font-extrabold">🛒 Mi materia prima</h2>
      <p className="mt-1 text-muted">
        Escribe lo que compras para tu negocio. Disco revisa los precios en
        Carulla, Olímpica y Jumbo, y te deja buscar en D1, Éxito y más.
      </p>
      <div className="mt-4 flex gap-2">
        <input
          value={nueva}
          onChange={(e) => setNueva(e.target.value.slice(0, 40))}
          onKeyDown={(e) => e.key === "Enter" && agregar()}
          placeholder="Por ejemplo: harina, tela, cajas"
          className="min-w-0 flex-1 rounded-2xl border-2 bg-white px-4 py-3"
          style={{ borderColor: borde }}
        />
        <button
          type="button"
          onClick={agregar}
          disabled={guardando}
          className="shrink-0 rounded-full px-6 py-3 font-extrabold"
          style={{ background: principal, color: oscuro }}
        >
          Agregar
        </button>
      </div>
      {error && <p className="mt-2 font-semibold text-red-600">{error}</p>}
      {materias.length === 0 && (
        <p className="mt-4 text-sm text-muted">Todavía no has agregado nada.</p>
      )}
      <div className="mt-5 flex flex-col gap-4">
        {materias.map((m) => (
          <div
            key={m}
            className="rounded-2xl border-2 bg-white p-4"
            style={{ borderColor: borde }}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold capitalize">{m}</h3>
              <button
                type="button"
                onClick={() => guardar(materias.filter((x) => x !== m))}
                className="text-sm font-bold text-muted underline"
                aria-label={`Quitar ${m}`}
              >
                Quitar
              </button>
            </div>
            <div
              className="mb-3 flex flex-wrap items-end gap-2 rounded-2xl p-3"
              style={{ background: `${principal}22` }}
            >
              <label className="flex flex-col text-xs font-bold">
                Precio que pagas
                <input
                  inputMode="numeric"
                  value={costoDe(m).precio}
                  onChange={(e) =>
                    cambiarCosto(m, { precio: e.target.value.slice(0, 12) })
                  }
                  placeholder="$0"
                  className="mt-1 w-32 rounded-xl border-2 bg-white px-3 py-2 text-base font-semibold"
                  style={{ borderColor: borde }}
                />
              </label>
              <span className="pb-2 font-bold">×</span>
              <label className="flex flex-col text-xs font-bold">
                Cuántos compras
                <input
                  inputMode="numeric"
                  value={costoDe(m).cantidad}
                  onChange={(e) =>
                    cambiarCosto(m, { cantidad: e.target.value.slice(0, 5) })
                  }
                  className="mt-1 w-20 rounded-xl border-2 bg-white px-3 py-2 text-base font-semibold"
                  style={{ borderColor: borde }}
                />
              </label>
              <span className="pb-2 font-bold">=</span>
              <span className="pb-2 text-lg font-extrabold">
                {pesos(subtotal(m))}
              </span>
            </div>
            {!(m in precios) ? (
              <button
                type="button"
                onClick={() => revisar(m)}
                className="mb-3 rounded-full px-5 py-2 font-extrabold text-white transition hover:scale-[1.03]"
                style={{ background: secundario }}
              >
                🔍 Revisar precios
              </button>
            ) : precios[m] === null ? (
              <p className="mb-3 font-semibold text-muted">
                🔍 Disco está revisando las tiendas…
              </p>
            ) : precios[m]!.length === 0 ? (
              <p className="mb-3 text-sm text-muted">
                No encontramos &quot;{m}&quot; en Carulla, Olímpica ni Jumbo.
                Búscalo en las otras tiendas 👇
              </p>
            ) : (
              <div className="mb-4">
                <p className="mb-2 text-sm font-bold">
                  Precios que encontró Disco (del más barato al más caro):
                </p>
                <div className="flex flex-col gap-2">
                  {precios[m]!.map((p, i) => (
                    <div
                      key={p.link}
                      className="flex items-center gap-2 rounded-2xl border-2 p-2"
                      style={
                        i === 0
                          ? {
                              borderColor: secundario,
                              background: `${principal}22`,
                            }
                          : { borderColor: borde }
                      }
                    >
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        {p.foto ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.foto}
                            alt=""
                            className="h-12 w-12 shrink-0 rounded-xl object-contain"
                          />
                        ) : (
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center text-2xl">
                            🛒
                          </span>
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">
                            {p.producto}
                          </span>
                          <span className="text-xs text-muted">{p.tienda}</span>
                        </span>
                        <span className="shrink-0 text-right">
                          <span className="block font-extrabold">
                            {pesos(p.precio)}
                          </span>
                          {i === 0 && (
                            <span
                              className="text-xs font-bold"
                              style={{ color: secundario }}
                            >
                              💰 Más barato
                            </span>
                          )}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          cambiarCosto(m, { precio: String(p.precio) })
                        }
                        className="shrink-0 rounded-full px-3 py-2 text-xs font-extrabold"
                        style={
                          numero(costoDe(m).precio) === p.precio
                            ? { background: secundario, color: "#fff" }
                            : { background: principal, color: oscuro }
                        }
                      >
                        {numero(costoDe(m).precio) === p.precio
                          ? "✓ Usando"
                          : "Usar precio"}
                      </button>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">
                  Precios de la página de cada tienda hoy. Pueden cambiar según
                  tu ciudad.
                </p>
              </div>
            )}
            <p className="mb-2 text-sm font-bold">Buscar en otras tiendas:</p>
            <div className="flex flex-wrap gap-2">
              {tiendasMateria.map((t) => (
                <a
                  key={t.id}
                  href={t.buscar(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-4 py-2 text-sm font-bold transition hover:scale-[1.04]"
                  style={{ background: t.color, color: t.texto }}
                >
                  {t.nombre}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      {materias.length > 0 && (
        <div
          className="mt-6 rounded-3xl p-6 text-white"
          style={{
            background: `linear-gradient(135deg, ${secundario}, ${oscuro})`,
          }}
        >
          <h3 className="text-2xl font-extrabold">🧮 Mi ganancia</h3>
          <p className="mt-1 text-white/80">
            Disco suma tu materia prima y calcula cuánto ganas.
          </p>

          <p className="mt-4 text-lg">
            Tu materia prima cuesta en total:{" "}
            <strong className="text-2xl">{pesos(costoTotal)}</strong>
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col text-sm font-bold">
              ¿Cuántos productos haces con esto?
              <input
                inputMode="numeric"
                value={calc.productos}
                onChange={(e) =>
                  setCalc((c) => ({
                    ...c,
                    productos: e.target.value.slice(0, 6),
                  }))
                }
                placeholder="Por ejemplo: 20"
                className="mt-1 rounded-xl bg-white px-3 py-2 text-base font-semibold"
                style={{ color: oscuro }}
              />
            </label>
            <label className="flex flex-col text-sm font-bold">
              ¿A cuánto vendes cada uno?
              <input
                inputMode="numeric"
                value={calc.precioVenta}
                onChange={(e) =>
                  setCalc((c) => ({
                    ...c,
                    precioVenta: e.target.value.slice(0, 12),
                  }))
                }
                placeholder="Por ejemplo: $5.000"
                className="mt-1 rounded-xl bg-white px-3 py-2 text-base font-semibold"
                style={{ color: oscuro }}
              />
            </label>
          </div>

          {hayCuentas ? (
            <>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { t: "Cada producto te cuesta", v: pesos(costoPorProducto) },
                  { t: "Vendes en total", v: pesos(ventas) },
                  { t: "Ganas por cada uno", v: pesos(gananciaPorProducto) },
                  { t: "Ganancia total", v: pesos(ganancia) },
                ].map((x) => (
                  <div key={x.t} className="rounded-2xl bg-white/15 p-3">
                    <p className="text-xs font-bold text-white/80">{x.t}</p>
                    <p className="text-xl font-extrabold">{x.v}</p>
                  </div>
                ))}
              </div>
              <div
                className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4"
                style={{ color: oscuro }}
              >
                <span
                  className="text-5xl font-extrabold"
                  style={{ color: colorPorcentaje }}
                >
                  {porcentaje}%
                </span>
                <span className="min-w-0 flex-1">
                  <strong>de ganancia.</strong>{" "}
                  {porcentaje < 0
                    ? "¡Ojo! Estás perdiendo plata: sube tu precio o busca materia prima más barata."
                    : porcentaje < 30
                      ? `De cada $100 que vendes, ganas $${porcentaje}. Es poquito: intenta subir un poco el precio o comprar más barato.`
                      : `De cada $100 que vendes, ganas $${porcentaje}. ¡Vas muy bien! 🎉`}
                </span>
              </div>
            </>
          ) : (
            <p className="mt-4 text-white/80">
              {costoTotal === 0
                ? "👆 Primero pon el precio de tu materia prima (o toca “Usar precio” en lo que encontró Disco)."
                : "👆 Escribe cuántos productos haces y a cuánto los vendes para ver tu ganancia."}
            </p>
          )}
          <p className="mt-3 text-xs text-white/60">
            La calculadora se guarda en este celular o computador.
          </p>
        </div>
      )}
      <p className="mt-4 text-xs text-muted">
        Disco solo busca el nombre de tu materia prima. No ve tu ubicación ni
        tus compras.
      </p>
    </section>
  );
}
