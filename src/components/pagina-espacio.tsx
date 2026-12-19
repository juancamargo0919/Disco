import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { after, connection } from "next/server";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";
import { MenuEspacio } from "@/components/menu-espacio";
import { MiEspacio, type Seccion } from "@/components/mi-espacio";
import { leerMisDatos } from "@/lib/datos";
import { claveActiva, listarEspacios } from "@/lib/espacio";
import { leerPlan, limiteEmprendimientos } from "@/lib/datos";
import { MisEmprendimientos } from "@/components/mis-emprendimientos";
import { darBienvenida } from "@/lib/bienvenida";
import { leerMovimientos } from "@/lib/contador";
import { MiContador } from "@/components/mi-contador";
import { leerPreferencias } from "@/lib/preferencias";
import { claseApariencia } from "@/content/preferencias";
import { Configuracion } from "@/components/configuracion";
import { COOKIE_IDIOMA, elegirIdioma } from "@/content/idiomas";

// Configuración: la cuenta, el plan, los emprendimientos y las preferencias de la persona.
async function ConfiguracionConDatos({ user }: { user: { id: string; email: string; firstName: string | null; lastName: string | null } }) {
  await connection();
  const galletas = await cookies();
  const [prefs, plan, lista, activa] = await Promise.all([
    leerPreferencias(user.id),
    leerPlan(user.id),
    listarEspacios(user.id),
    claveActiva(user.id),
  ]);
  const nombrePlan = !plan.esPro
    ? "Gratis"
    : plan.tipo === "business"
      ? "Business"
      : plan.tipo === "prueba"
        ? "Pro · prueba gratis"
        : "Pro";
  const vence =
    plan.esPro && plan.vence
      ? `Activo hasta el ${new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeStyle: "short", timeZone: "America/Bogota" }).format(new Date(plan.vence))}`
      : null;
  return (
    <Configuracion
      nombre={[user.firstName, user.lastName].filter(Boolean).join(" ") || "Emprendedor"}
      correo={user.email}
      plan={{ nombre: nombrePlan, vence, esPro: plan.esPro }}
      emprendimientos={{
        actual: lista.find((e) => e.clave === activa)?.nombre ?? "Nuevo emprendimiento",
        cantidad: Math.max(1, lista.length),
      }}
      inicial={prefs}
      idioma={elegirIdioma(galletas.get(COOKIE_IDIOMA)?.value, null)}
    />
  );
}

// Mi contador: las ventas y los gastos del emprendimiento activo.
async function ContadorConDatos({ userId }: { userId: string }) {
  await connection();
  const movimientos = await leerMovimientos(await claveActiva(userId));
  // La fecha de hoy en Colombia, para el formulario y el filtro "Este mes".
  const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());
  const { moneda } = await leerPreferencias(userId);
  return <MiContador iniciales={movimientos} hoy={hoy} monedaPreferida={moneda} />;
}

// Trae de Supabase el emprendimiento, las ⭐ y el logo de esta persona, en cada visita.
async function EspacioConDatos({ userId, seccion }: { userId: string; seccion: Seccion }) {
  await connection();
  const [misDatos, prefs] = await Promise.all([
    claveActiva(userId).then((clave) => leerMisDatos(clave, userId)),
    leerPreferencias(userId),
  ]);
  return (
    <MiEspacio
      monedaPreferida={prefs.moneda}
      seccion={seccion}
      emprendimientoInicial={misDatos.emprendimiento}
      guardadosIniciales={misDatos.guardados}
      tipsIAGuardados={misDatos.tipsIA}
      tipsIAIniciales={misDatos.tipsIAActuales}
      logoInicial={misDatos.logo}
      webInicial={misDatos.web}
      planInicial={misDatos.plan}
      pruebaInicial={misDatos.pruebaGratis}
      pagoDemoUsado={misDatos.pagoDemoUsado}
      materiasIniciales={misDatos.materias}
    />
  );
}

// La lista de emprendimientos de la persona, con cuál está elegido y su límite.
async function ListaEmprendimientos({ userId }: { userId: string }) {
  await connection();
  const [lista, activa, plan] = await Promise.all([listarEspacios(userId), claveActiva(userId), leerPlan(userId)]);
  return (
    <MisEmprendimientos
      lista={lista}
      activa={activa}
      limite={limiteEmprendimientos(plan)}
      esBusiness={plan.esPro && plan.tipo === "business"}
    />
  );
}

// Arriba de todo: en qué emprendimiento está trabajando. Al tocarlo, va a "Mis emprendimientos".
async function EmprendimientoActual({ userId }: { userId: string }) {
  await connection();
  const [lista, activa] = await Promise.all([listarEspacios(userId), claveActiva(userId)]);
  const actual = lista.find((e) => e.clave === activa);
  return (
    <Link
      href="/mi-espacio/emprendimientos"
      className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold transition hover:bg-white/25"
    >
      🏪 {actual?.nombre ?? "Nuevo emprendimiento"}
      <span className="opacity-70">· {lista.length > 1 ? `${lista.length} emprendimientos` : "Cambiar"} ▾</span>
    </Link>
  );
}

// El marco que comparten las 4 pantallas de Mi espacio: cabecera con menú, contenido y pie.
export async function PaginaEspacio({
  seccion,
  titulo,
  subtitulo,
}: {
  seccion: Seccion | "emprendimientos" | "contador" | "configuracion";
  titulo: (nombre: string) => string;
  subtitulo: string;
}) {
  await connection();
  const { user } = await withAuth({ ensureSignedIn: true });
  // Si es la primera vez que esta persona abre su espacio, le llega la bienvenida (sin hacer esperar la página).
  after(() => darBienvenida(user));
  const { principal, secundario, oscuro } = producto.colores;
  const nombre = user.firstName || "emprendedor";
  // Clara, oscura o automática: se pinta desde el servidor para que no "parpadee".
  const { apariencia } = await leerPreferencias(user.id);

  return (
    <div data-espacio className={`flex min-h-screen flex-col ${claseApariencia(apariencia)}`} style={{ color: oscuro }}>
      <header
        className="text-white"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-6">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full text-lg"
              style={{ background: principal, color: oscuro }}
            >
              D
            </span>
            {producto.nombre}
          </Link>
          <MenuEspacio />
        </div>
        <div className="mx-auto w-full max-w-5xl px-6 pb-12 pt-4">
          <Suspense fallback={null}>
            <EmprendimientoActual userId={user.id} />
          </Suspense>
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">{titulo(nombre)}</h1>
          <p className="mt-3 text-lg text-white/85">{subtitulo}</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Suspense fallback={<p className="text-muted">Cargando tu espacio…</p>}>
          {seccion === "emprendimientos" ? (
            <ListaEmprendimientos userId={user.id} />
          ) : seccion === "contador" ? (
            <ContadorConDatos userId={user.id} />
          ) : seccion === "configuracion" ? (
            <ConfiguracionConDatos user={user} />
          ) : (
            <EspacioConDatos userId={user.id} seccion={seccion} />
          )}
        </Suspense>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
