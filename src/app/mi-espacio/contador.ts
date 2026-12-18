"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { supabaseServidor } from "@/lib/supabase";
import { claveActiva } from "@/lib/espacio";
import { monedasWeb } from "@/content/web";
import type { Movimiento, TipoMovimiento } from "@/content/contador";

// Anota una venta o un gasto en el contador del emprendimiento activo.
export async function anotarMovimiento(datos: {
  tipo: TipoMovimiento;
  descripcion: string;
  monto: number;
  moneda: string;
  fecha: string;
}): Promise<Movimiento> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  const tipo = datos.tipo === "gasto" ? "gasto" : "venta";
  const descripcion = String(datos.descripcion ?? "").trim().slice(0, 80);
  const monto = Math.round(Number(datos.monto) * 100) / 100;
  const moneda = monedasWeb.some((m) => m.id === datos.moneda) ? datos.moneda : "COP";
  const fecha = /^\d{4}-\d{2}-\d{2}$/.test(datos.fecha) ? datos.fecha : new Date().toISOString().slice(0, 10);
  if (!descripcion) throw new Error("Escribe qué fue.");
  if (!Number.isFinite(monto) || monto <= 0 || monto >= 1e12) throw new Error("Escribe un valor válido.");
  const { data, error } = await supabaseServidor()
    .from("movimientos")
    .insert({ user_id: clave, tipo, descripcion, monto, moneda, fecha })
    .select("id, tipo, descripcion, monto, moneda, fecha")
    .single();
  if (error) throw error;
  return { ...data, monto: Number(data.monto) } as Movimiento;
}

// Borra un movimiento del emprendimiento activo (solo si es suyo).
export async function borrarMovimiento(id: string): Promise<void> {
  const { user } = await withAuth({ ensureSignedIn: true });
  const clave = await claveActiva(user.id);
  if (!/^[0-9a-f-]{36}$/.test(id)) return;
  const { error } = await supabaseServidor().from("movimientos").delete().eq("id", id).eq("user_id", clave);
  if (error) throw error;
}
