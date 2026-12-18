// Mi contador: las ventas y los gastos de un emprendimiento.
export type TipoMovimiento = "venta" | "gasto";

export type Movimiento = {
  id: string;
  tipo: TipoMovimiento;
  descripcion: string;
  monto: number;
  moneda: string;
  fecha: string; // AAAA-MM-DD
};

// Suma las ventas y los gastos y calcula la ganancia y su porcentaje sobre lo vendido.
export function resumir(lista: Movimiento[]) {
  const vendido = lista.filter((m) => m.tipo === "venta").reduce((s, m) => s + m.monto, 0);
  const gastado = lista.filter((m) => m.tipo === "gasto").reduce((s, m) => s + m.monto, 0);
  const ganancia = vendido - gastado;
  const porcentaje = vendido > 0 ? Math.round((ganancia / vendido) * 100) : null;
  return { vendido, gastado, ganancia, porcentaje };
}
