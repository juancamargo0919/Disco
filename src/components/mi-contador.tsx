"use client";

import { useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { contar } from "@/lib/metricas";
import { formatearMoneda, monedasWeb, precioANumero } from "@/content/web";
import { resumir, type Movimiento, type TipoMovimiento } from "@/content/contador";
import { anotarMovimiento, borrarMovimiento } from "@/app/mi-espacio/contador";

const { principal, secundario, oscuro } = producto.colores;
const VERDE = "#1E9E5A";
const ROJO = "#E5484D";

// Escribe una fecha AAAA-MM-DD como "18 dic 2026".
function fechaBonita(f: string) {
  const [a, m, d] = f.split("-").map(Number);
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${meses[m - 1]} ${a}`;
}

// Mi contador: anotas ventas y gastos, y Disco suma cuánto vendiste, gastaste y ganaste.
export function MiContador({
  iniciales,
  hoy,
  monedaPreferida,
}: {
  iniciales: Movimiento[];
  hoy: string;
  monedaPreferida?: string;
}) {
  const [lista, setLista] = useState<Movimiento[]>(iniciales);
  const [moneda, setMoneda] = useState<string>(monedaPreferida ?? iniciales[0]?.moneda ?? "COP");
  const [filtro, setFiltro] = useState<"mes" | "todo">("todo");
  const [tipo, setTipo] = useState<TipoMovimiento>("venta");
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");
  const [fecha, setFecha] = useState(hoy);
  const [aviso, setAviso] = useState<string | null>(null);
  const [guardando, iniciar] = useTransition();

  const mesActual = hoy.slice(0, 7);
  const visibles = lista.filter((m) => m.moneda === moneda && (filtro === "todo" || m.fecha.startsWith(mesActual)));
  const { vendido, gastado, ganancia, porcentaje } = resumir(visibles);
  const valor = precioANumero(monto, moneda);
  const otrasMonedas = [...new Set(lista.map((m) => m.moneda))].filter((m) => m !== moneda);

  function anotar(e: React.FormEvent) {
    e.preventDefault();
    setAviso(null);
    if (!descripcion.trim()) return setAviso("Escribe qué fue (por ejemplo: 3 tortas o harina).");
    if (valor === null) return setAviso("Escribe cuánto fue, solo con números.");
    iniciar(async () => {
      try {
        const nuevo = await anotarMovimiento({ tipo, descripcion, monto: valor, moneda, fecha });
        setLista((l) => [nuevo, ...l].sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0)));
        setDescripcion("");
        setMonto("");
        contar("movimiento_anotado", { tipo });
      } catch {
        setAviso("No se pudo guardar. Intenta otra vez.");
      }
    });
  }

  function borrar(id: string) {
    const antes = lista;
    setLista((l) => l.filter((m) => m.id !== id));
    borrarMovimiento(id).catch(() => {
      setLista(antes);
      setAviso("No se pudo borrar. Intenta otra vez.");
    });
  }

  const tarjetas = [
    { titulo: "💵 Vendido en total", valor: formatearMoneda(vendido, moneda), fondo: "#E8F7EE", color: VERDE, extra: null },
    { titulo: "🧾 Gastado en total", valor: formatearMoneda(gastado, moneda), fondo: "#FDECEC", color: ROJO, extra: null },
    {
      titulo: "📈 Ganancia",
      valor: `${ganancia < 0 ? "− " : ""}${formatearMoneda(Math.abs(ganancia), moneda)}`,
      fondo: ganancia < 0 ? "#FDECEC" : "#E8F7EE",
      color: ganancia < 0 ? ROJO : VERDE,
      extra:
        porcentaje === null
          ? "Anota una venta para ver tu porcentaje"
          : ganancia < 0
            ? `Estás perdiendo el ${Math.abs(porcentaje)} % de lo que vendes`
            : `Ganas el ${porcentaje} % de lo que vendes`,
    },
  ];

  return (
    <section style={{ color: oscuro }}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 rounded-full bg-[#EEF4FD] p-1" role="group" aria-label="Qué movimientos ver">
          {(["todo", "mes"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFiltro(f)}
              aria-pressed={filtro === f}
              className="rounded-full px-4 py-2 text-sm font-bold transition"
              style={filtro === f ? { background: secundario, color: "#fff" } : undefined}
            >
              {f === "todo" ? "Todo" : "Este mes"}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          Moneda
          <select
            value={moneda}
            onChange={(e) => setMoneda(e.target.value)}
            className="rounded-full border border-border bg-white px-3 py-2"
          >
            {monedasWeb.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} · {m.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {tarjetas.map((t) => (
          <div key={t.titulo} className="rounded-3xl p-6" style={{ background: t.fondo }}>
            <p className="text-sm font-bold opacity-80">{t.titulo}</p>
            <p className="mt-2 break-words text-3xl font-extrabold" style={{ color: t.color }}>
              {t.valor}
            </p>
            {t.extra && <p className="mt-1 text-sm font-semibold opacity-75">{t.extra}</p>}
          </div>
        ))}
      </div>
      {otrasMonedas.length > 0 && (
        <p className="mt-2 text-sm text-muted">También tienes movimientos en {otrasMonedas.join(", ")}: cambia la moneda para verlos.</p>
      )}

      <form onSubmit={anotar} className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-sm">
        <h3 className="text-xl font-extrabold">✍️ Anotar un movimiento</h3>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {(["venta", "gasto"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTipo(t)}
              aria-pressed={tipo === t}
              className="rounded-2xl border-2 px-4 py-3 font-bold transition"
              style={
                tipo === t
                  ? { borderColor: t === "venta" ? VERDE : ROJO, background: t === "venta" ? "#E8F7EE" : "#FDECEC" }
                  : { borderColor: "#E2E8F0" }
              }
            >
              {t === "venta" ? "💵 Venta" : "🧾 Gasto"}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm font-semibold md:col-span-1">
            ¿Qué fue?
            <input
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              maxLength={80}
              placeholder={tipo === "venta" ? "Ej: 3 tortas" : "Ej: harina"}
              className="rounded-xl border border-border px-4 py-3 text-base font-normal"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            ¿Cuánto? ({moneda})
            <input
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              inputMode="decimal"
              placeholder="Ej: 50000"
              className="rounded-xl border border-border px-4 py-3 text-base font-normal"
            />
            <span className="text-xs font-normal text-muted">{valor !== null ? formatearMoneda(valor, moneda) : " "}</span>
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Fecha
            <input
              type="date"
              value={fecha}
              max={hoy}
              onChange={(e) => setFecha(e.target.value || hoy)}
              className="rounded-xl border border-border px-4 py-3 text-base font-normal"
            />
          </label>
        </div>
        {aviso && <p className="mt-3 font-semibold text-red-600">{aviso}</p>}
        <button
          type="submit"
          disabled={guardando}
          className="mt-4 w-full rounded-full px-6 py-3.5 text-lg font-extrabold shadow transition hover:scale-[1.01] disabled:opacity-60 md:w-auto"
          style={{ background: principal, color: oscuro }}
        >
          {guardando ? "Guardando…" : tipo === "venta" ? "Anotar venta" : "Anotar gasto"}
        </button>
      </form>

      <h3 className="mt-10 text-xl font-extrabold">📒 Mis movimientos</h3>
      {visibles.length === 0 ? (
        <p className="mt-3 rounded-2xl bg-[#EEF4FD] p-5 text-muted">
          {filtro === "mes" ? "Este mes todavía no has anotado nada." : "Todavía no has anotado nada. ¡Empieza con tu última venta!"}
        </p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {visibles.map((m) => (
            <li key={m.id} className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3">
              <span className="text-xl">{m.tipo === "venta" ? "💵" : "🧾"}</span>
              <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{m.descripcion}</p>
                  <p className="text-xs text-muted">{fechaBonita(m.fecha)}</p>
                </div>
                <span className="font-extrabold sm:whitespace-nowrap" style={{ color: m.tipo === "venta" ? VERDE : ROJO }}>
                  {m.tipo === "venta" ? "+" : "−"} {formatearMoneda(m.monto, m.moneda)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => borrar(m.id)}
                aria-label={`Borrar ${m.descripcion}`}
                className="rounded-full px-2 py-1 text-lg opacity-50 transition hover:bg-red-50 hover:opacity-100"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
