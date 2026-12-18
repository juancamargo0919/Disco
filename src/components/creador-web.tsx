"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { producto } from "@/content/producto";
import { guardarWeb } from "@/app/mi-espacio/acciones";
import { contar } from "@/lib/metricas";
import type { ConfigLogo, EstiloLogo, IconoLogo } from "@/content/logos";
import {
  beneficiosPorDefecto,
  cambiosWebPorDia,
  maxProductos,
  monedasWeb,
  formatearPrecio,
  precioANumero,
  type MonedaWeb,
  plantillasWeb,
  eventoArmarWeb,
  guardadoArmarWeb,
  linkBase,
  type ConfigWeb,
  type PedidoWeb,
  type PlantillaWeb,
  type ProductoWeb,
} from "@/content/web";
import { PaginaWeb } from "@/components/web";
import { BotonSoloPro } from "@/components/mi-plan";
import { CamaraFoto } from "@/components/camara-foto";
import { subirFotoProducto } from "@/app/mi-espacio/fotos";
import { Paso, SelectorColores, SelectorDosTres, SelectorEstilo, SelectorIcono } from "@/components/creador-logo";

const { principal, secundario, oscuro } = producto.colores;
const borde = `${secundario}33`;


// Una vista previa pequeña de la página: la dibuja a 1000 px de ancho y la encoge.
export function VistaPrevia({ config, logo }: { config: ConfigWeb; logo: ConfigLogo | null }) {
  const caja = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0.3);
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const medir = () => setEscala(el.clientWidth / 1000);
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={caja} className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-white shadow">
      <div className="pointer-events-none absolute left-0 top-0 w-[1000px] origin-top-left" style={{ transform: `scale(${escala})` }} aria-hidden>
        <PaginaWeb config={config} logo={logo} vistaPrevia />
      </div>
    </div>
  );
}

const input = "rounded-xl border-2 bg-white px-4 py-3 font-normal outline-none focus:border-current";

export function CreadorWeb({
  nombreInicial,
  logo,
  webGuardada,
  soloPrueba = false,
  monedaPreferida = "COP",
}: {
  nombreInicial: string;
  logo: ConfigLogo | null;
  webGuardada: { slug: string; config: ConfigWeb; numeros?: { visitas: number; whatsapp: number } } | null;
  // Prueba gratis: puede diseñar su web, pero no publicarla.
  soloPrueba?: boolean;
  // La moneda de Configuración: sale elegida al crear una web nueva.
  monedaPreferida?: string;
}) {
  const g = webGuardada?.config;
  const [nombre, setNombre] = useState(g?.nombre ?? logo?.nombre ?? nombreInicial);
  const [frase, setFrase] = useState(g?.frase ?? "");
  const [sobre, setSobre] = useState(g?.sobre ?? "");
  const [whatsapp, setWhatsapp] = useState(g?.whatsapp ?? "");
  const [instagram, setInstagram] = useState(g?.instagram ?? "");
  const [horario, setHorario] = useState(g?.horario ?? "");
  const [zona, setZona] = useState(g?.zona ?? "");
  const [beneficios, setBeneficios] = useState<string[]>(
    g?.beneficios?.length ? [...g.beneficios, "", "", ""].slice(0, 3) : ["", "", ""],
  );
  const [productos, setProductos] = useState<ProductoWeb[]>(
    g?.productos?.length ? g.productos : [{ nombre: "", precio: "", descripcion: "" }],
  );
  const [estilo, setEstilo] = useState<EstiloLogo>(g?.estilo ?? logo?.estilo ?? "divertido");
  const [color1, setColor1] = useState(g?.color1 ?? logo?.color1 ?? "#FFC93C");
  const [color2, setColor2] = useState(g?.color2 ?? logo?.color2 ?? "#0B1F4D");
  const [icono, setIcono] = useState<IconoLogo>(g?.icono ?? logo?.icono ?? "tienda");
  const [elegida, setElegida] = useState<PlantillaWeb | null>(g?.plantilla ?? null);
  const [moneda, setMoneda] = useState<MonedaWeb>(g?.moneda ?? (monedasWeb.some((m) => m.id === monedaPreferida) ? (monedaPreferida as MonedaWeb) : "COP"));
  const [iconos3D, setIconos3D] = useState(g?.iconos3D ?? false);
  // Fotos reales de los productos: para qué producto está abierta la cámara y cuál se está subiendo.
  const [camaraPara, setCamaraPara] = useState<number | null>(null);
  const [subiendo, setSubiendo] = useState<number | null>(null);
  const [slug, setSlug] = useState(webGuardada?.slug ?? null);
  const [guardando, iniciar] = useTransition();
  const [mensaje, setMensaje] = useState<{ texto: string; bien: boolean } | null>(null);
  const [copiado, setCopiado] = useState(false);
  const opciones = useRef<HTMLHeadingElement>(null);

  const config = (plantilla: PlantillaWeb): ConfigWeb => ({
    nombre: nombre.trim() || nombreInicial,
    frase,
    sobre,
    whatsapp,
    instagram,
    horario,
    zona,
    beneficios: beneficios.map((b) => b.trim()).filter(Boolean),
    productos: productos.filter((p) => p.nombre.trim()),
    plantilla,
    moneda,
    iconos3D,
    estilo,
    color1,
    color2,
    icono,
  });

  // Llena el creador con lo que mandó el socio de marketing (o "Créala por mí").
  const aplicar = (p: PedidoWeb) => {
    if (p.nombre) setNombre(p.nombre);
    if (p.frase) setFrase(p.frase);
    if (p.sobre) setSobre(p.sobre);
    if (p.whatsapp) setWhatsapp(p.whatsapp);
    if (p.instagram) setInstagram(p.instagram);
    if (p.horario) setHorario(p.horario);
    if (p.zona) setZona(p.zona);
    if (p.beneficios?.length) setBeneficios([...p.beneficios.map(String), "", "", ""].slice(0, 3));
    if (p.productos?.length) {
      setProductos(
        p.productos.slice(0, maxProductos).map((x) => ({
          nombre: String(x.nombre ?? ""),
          precio: formatearPrecio(String(x.precio ?? ""), moneda) ?? String(x.precio ?? ""),
          descripcion: String(x.descripcion ?? ""),
        })),
      );
    }
    if (p.estilo) setEstilo(p.estilo);
    if (p.color1) setColor1(p.color1);
    if (p.color2) setColor2(p.color2);
    if (p.icono) setIcono(p.icono);
    if (p.plantilla) setElegida(p.plantilla);
  };

  // Escucha al socio de marketing: puede llegar ahora mismo o desde otra pantalla.
  useEffect(() => {
    const recibir = (e: Event) => {
      aplicar((e as CustomEvent<PedidoWeb>).detail);
      setMensaje({ texto: "🎙️ ¡Tu socio de marketing armó tu web! Elige tu diseño favorito y publícala.", bien: true });
      opciones.current?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener(eventoArmarWeb, recibir);
    const pendiente = sessionStorage.getItem(guardadoArmarWeb);
    if (pendiente) {
      sessionStorage.removeItem(guardadoArmarWeb);
      try {
        recibir(new CustomEvent(eventoArmarWeb, { detail: JSON.parse(pendiente) }));
      } catch {
        /* si viene dañado, lo ignoramos */
      }
    }
    return () => window.removeEventListener(eventoArmarWeb, recibir);
  }, []);

  const cambiarProducto = (i: number, campo: keyof ProductoWeb, valor: string) =>
    setProductos((ps) => ps.map((p, j) => (j === i ? { ...p, [campo]: valor } : p)));

  // Cuando toma la foto: en la prueba gratis solo se ve aquí; con Pro se sube y queda en la web.
  const usarFoto = async (i: number, foto: Blob) => {
    setCamaraPara(null);
    if (soloPrueba) {
      cambiarProducto(i, "foto", URL.createObjectURL(foto));
      return;
    }
    setSubiendo(i);
    try {
      const datos = new FormData();
      datos.append("foto", new File([foto], "foto.jpg", { type: "image/jpeg" }));
      cambiarProducto(i, "foto", await subirFotoProducto(datos));
      contar("foto_producto_subida");
    } catch {
      setMensaje({ texto: "No pudimos subir la foto. Intenta otra vez.", bien: false });
    } finally {
      setSubiendo(null);
    }
  };

  // Disco pone los puntos, las comas y la moneda cuando el cliente termina de escribir el precio.
  const arreglarPrecio = (i: number, m: MonedaWeb = moneda) =>
    setProductos((ps) => ps.map((p, j) => (j === i && p.precio.trim() ? { ...p, precio: formatearPrecio(p.precio, m) ?? p.precio } : p)));
  const cambiarMoneda = (m: MonedaWeb) => {
    // Al cambiar la moneda, se vuelven a escribir todos los precios con la nueva.
    setProductos((ps) =>
      ps.map((p) => {
        const n = precioANumero(p.precio, moneda);
        return n === null ? p : { ...p, precio: formatearPrecio(String(n).replace(".", ","), m) ?? p.precio };
      }),
    );
    setMoneda(m);
  };

  const publicar = () => {
    if (!elegida) {
      setMensaje({ texto: "Primero toca el diseño que más te guste.", bien: false });
      return;
    }
    if (!whatsapp.replace(/\D/g, "")) {
      setMensaje({ texto: "Pon tu número de WhatsApp para que tus clientes te puedan pedir.", bien: false });
      return;
    }
    setMensaje(null);
    iniciar(async () => {
      try {
        const r = await guardarWeb(config(elegida));
        if ("limite" in r) {
          setMensaje({
            texto: `Llegaste al límite de ${cambiosWebPorDia} cambios por hoy. Mañana puedes seguir mejorando tu web. 🌙`,
            bien: false,
          });
          return;
        }
        setSlug(r.slug);
        setWhatsapp(r.config.whatsapp);
        contar("web_publicada", { plantilla: elegida, productos: String(r.config.productos.length) });
        setMensaje({
          texto: `🎉 ¡Tu web está publicada! Comparte el link con tus clientes. Te quedan ${r.cambiosRestantes} cambios por hoy.`,
          bien: true,
        });
      } catch {
        setMensaje({ texto: "No pudimos publicar tu web. Revisa el WhatsApp e intenta de nuevo.", bien: false });
      }
    });
  };

  const link = slug ? `${linkBase}/t/${slug}` : null;

  return (
    <section className="rounded-3xl border-2 p-6 md:p-8" style={{ borderColor: borde, background: `${principal}0d` }}>
      <h2 className="mb-1 text-2xl font-extrabold">Crea tu página web 🌐</h2>
      <p className="mb-6 text-muted">Tu propia página con tus productos y un botón para que te pidan por WhatsApp.</p>

      {link && (
        <div className="mb-6 flex flex-col gap-3 rounded-2xl border-2 bg-white p-5 md:flex-row md:items-center md:justify-between" style={{ borderColor: secundario }}>
          <div className="min-w-0">
            <p className="font-bold">Tu página está publicada 🎉</p>
            <p className="truncate text-muted">{link}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(link);
                setCopiado(true);
                setTimeout(() => setCopiado(false), 2000);
              }}
              className="rounded-full border-2 px-5 py-2 font-bold"
              style={{ borderColor: secundario, color: secundario }}
            >
              {copiado ? "¡Copiado! ✅" : "Copiar link"}
            </button>
            <a href={`/t/${slug}`} target="_blank" rel="noopener noreferrer" className="rounded-full px-5 py-2 font-bold text-white" style={{ background: secundario }}>
              Ver mi web ↗
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`¡Mira la página de ${nombre.trim() || nombreInicial}! Haz tu pedido aquí 👉 ${link}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => contar("web_compartida")}
              className="rounded-full px-5 py-2 font-bold text-white"
              style={{ background: "#25D366" }}
            >
              📲 Compartir por WhatsApp
            </a>
          </div>
        </div>
      )}

      {link && webGuardada?.numeros && (
        <div className="mb-6 rounded-2xl border-2 bg-white p-5" style={{ borderColor: borde }}>
          <p className="mb-3 font-extrabold">📊 Mis números</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { n: webGuardada.numeros.visitas, t: "visitas a tu web", e: "👀" },
              { n: webGuardada.numeros.whatsapp, t: "toques en Pedir por WhatsApp", e: "💬" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl p-4" style={{ background: `${principal}22` }}>
                <p className="text-3xl font-extrabold">
                  {x.e} {x.n.toLocaleString("es-CO")}
                </p>
                <p className="text-sm text-muted">{x.t}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            {webGuardada.numeros.visitas === 0
              ? "Comparte tu link para que lleguen tus primeras visitas 🚀"
              : `De cada 10 visitas, ${Math.min(10, Math.round((webGuardada.numeros.whatsapp / webGuardada.numeros.visitas) * 10))} tocan Pedir por WhatsApp.`}
          </p>
        </div>
      )}

      <div
        className="mb-6 flex flex-col items-start gap-3 rounded-2xl p-5 text-white md:flex-row md:items-center md:justify-between"
        style={{ background: `linear-gradient(135deg, ${secundario}, ${oscuro})` }}
      >
        <div>
          <p className="text-lg font-bold">🎙️ Tu socio de marketing te ayuda a armarla</p>
          <p className="text-white/85">
            Abre el botón del socio (abajo a la derecha) y dile, por ejemplo: <i>“Ayúdame a crear mi página web”</i>.
            Te hace unas preguntas y llena todo por ti. Tú eliges el diseño y la publicas.
          </p>
        </div>
        <span
          className="shrink-0 rounded-full px-6 py-3 text-lg font-extrabold shadow-lg"
          style={{ background: principal, color: oscuro }}
          aria-hidden
        >
          ↘ Háblale aquí
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Paso numero={1} titulo="Tu negocio">
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1 font-semibold">
                Nombre
                <input value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={40} className={input} style={{ borderColor: borde }} />
              </label>
              <label className="flex flex-col gap-1 font-semibold">
                Frase principal
                <input value={frase} onChange={(e) => setFrase(e.target.value)} maxLength={80} placeholder="Ej: Postres caseros que alegran tu día" className={input} style={{ borderColor: borde }} />
              </label>
              <label className="flex flex-col gap-1 font-semibold">
                Sobre nosotros (opcional)
                <textarea value={sobre} onChange={(e) => setSobre(e.target.value)} maxLength={300} rows={3} placeholder="Cuenta quién eres y qué te hace especial" className={input} style={{ borderColor: borde }} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 font-semibold">
                  WhatsApp
                  <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} maxLength={20} inputMode="tel" placeholder="Ej: 300 123 4567" className={input} style={{ borderColor: borde }} />
                </label>
                <label className="flex flex-col gap-1 font-semibold">
                  Instagram (opcional)
                  <input value={instagram} onChange={(e) => setInstagram(e.target.value)} maxLength={31} placeholder="@tunegocio" className={input} style={{ borderColor: borde }} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 font-semibold">
                  Horario (opcional)
                  <input value={horario} onChange={(e) => setHorario(e.target.value)} maxLength={60} placeholder="Ej: Lunes a sábado, 9 a.m. a 6 p.m." className={input} style={{ borderColor: borde }} />
                </label>
                <label className="flex flex-col gap-1 font-semibold">
                  Zona de entregas (opcional)
                  <input value={zona} onChange={(e) => setZona(e.target.value)} maxLength={60} placeholder="Ej: Norte de Bogotá" className={input} style={{ borderColor: borde }} />
                </label>
              </div>
              <p className="text-sm text-muted">
                ⚠️ Tu WhatsApp e Instagram se verán en tu página para que te escriban. Usa los de tu negocio y pídele permiso a un adulto.
              </p>
            </div>
          </Paso>

          <Paso numero={2} titulo="Tus productos">
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted">
                💱 Escribe el precio con números y elige tu moneda al lado. Disco le pone los puntos y las comas por ti.
              </p>
              {productos.map((p, i) => (
                <div key={i} className="flex flex-col gap-2 rounded-xl border-2 p-3" style={{ borderColor: borde }}>
                  <div className="flex flex-wrap gap-2">
                    <input value={p.nombre} onChange={(e) => cambiarProducto(i, "nombre", e.target.value)} maxLength={40} placeholder="Producto" className={`${input} min-w-[10rem] flex-1 py-2`} style={{ borderColor: borde }} />
                    <input
                      value={p.precio}
                      onChange={(e) => cambiarProducto(i, "precio", e.target.value)}
                      onBlur={() => arreglarPrecio(i)}
                      maxLength={24}
                      inputMode="decimal"
                      placeholder="Precio"
                      aria-label={`Precio de ${p.nombre || "este producto"}`}
                      className={`${input} w-32 py-2`}
                      style={{ borderColor: borde }}
                    />
                    <select
                      value={moneda}
                      onChange={(e) => cambiarMoneda(e.target.value as MonedaWeb)}
                      aria-label="Moneda de los precios"
                      title="Moneda de tus precios"
                      className="shrink-0 cursor-pointer rounded-xl border-2 bg-white px-2 py-2 text-sm font-extrabold"
                      style={{ borderColor: borde }}
                    >
                      {monedasWeb.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.id}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      aria-label="Quitar producto"
                      onClick={() => setProductos((ps) => (ps.length > 1 ? ps.filter((_, j) => j !== i) : [{ nombre: "", precio: "", descripcion: "" }]))}
                      className="shrink-0 rounded-full px-3 text-lg"
                    >
                      🗑️
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {p.foto && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.foto} alt={`Foto de ${p.nombre}`} className="h-14 w-14 rounded-xl object-cover" />
                    )}
                    <button
                      type="button"
                      onClick={() => setCamaraPara(i)}
                      disabled={subiendo === i}
                      className="rounded-full px-4 py-2 text-sm font-extrabold text-white transition hover:scale-[1.03]"
                      style={{ background: secundario }}
                    >
                      {subiendo === i ? "Subiendo foto…" : p.foto ? "📷 Cambiar foto" : "📷 Activar cámara"}
                    </button>
                    {p.foto && (
                      <button
                        type="button"
                        onClick={() => cambiarProducto(i, "foto", "")}
                        className="text-sm font-bold text-muted underline"
                      >
                        Quitar foto
                      </button>
                    )}
                    {!p.foto && <span className="text-xs text-muted">Pon una foto real de tu producto (opcional)</span>}
                  </div>
                  {p.precio.trim() && precioANumero(p.precio, moneda) === null && (
                    <p className="text-sm font-semibold text-amber-700">
                      ✍️ Escribe el precio solo con números (por ejemplo 25000). Disco le pone los puntos y la moneda.
                    </p>
                  )}
                  <input value={p.descripcion} onChange={(e) => cambiarProducto(i, "descripcion", e.target.value)} maxLength={90} placeholder="Descripción corta (opcional)" className={`${input} py-2 text-sm`} style={{ borderColor: borde }} />
                </div>
              ))}
              {productos.length < maxProductos && (
                <button
                  type="button"
                  onClick={() => setProductos((ps) => [...ps, { nombre: "", precio: "", descripcion: "" }])}
                  className="self-start rounded-full border-2 px-5 py-2 font-bold"
                  style={{ borderColor: secundario, color: secundario }}
                >
                  + Agregar producto
                </button>
              )}
            </div>
          </Paso>
        </div>

        <div className="flex flex-col gap-4">
          <Paso numero={3} titulo="¿Por qué elegirte? (3 razones)">
            <div className="flex flex-col gap-2">
              {beneficios.map((b, i) => (
                <input
                  key={i}
                  value={b}
                  onChange={(e) => setBeneficios((bs) => bs.map((x, j) => (j === i ? e.target.value : x)))}
                  maxLength={50}
                  placeholder={beneficiosPorDefecto[i]}
                  className={`${input} py-2`}
                  style={{ borderColor: borde }}
                />
              ))}
            </div>
          </Paso>
          <Paso numero={4} titulo="Estilo">
            <SelectorEstilo estilo={estilo} alCambiar={setEstilo} />
          </Paso>
          <Paso numero={5} titulo="Colores">
            <SelectorColores color1={color1} color2={color2} alCambiar={(a, b) => { setColor1(a); setColor2(b); }} />
          </Paso>
          <Paso numero={6} titulo="Ícono">
            <SelectorIcono icono={icono} alCambiar={setIcono} />
            <div className="mt-3">
              <SelectorDosTres titulo="¿Cómo quieres los íconos de tu web?" etiqueta="Íconos en 2D o 3D" valor={iconos3D} alCambiar={setIconos3D} />
            </div>
          </Paso>
        </div>
      </div>

      <h3 ref={opciones} className="mb-3 mt-8 scroll-mt-6 text-xl font-bold">Tus 5 diseños · toca tu favorito</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {plantillasWeb.map((p) => {
          const activa = elegida === p.id;
          return (
            // Es un div (no un botón) porque la vista previa trae botones adentro, y un botón no puede ir dentro de otro.
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              aria-pressed={activa}
              onClick={() => setElegida(p.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setElegida(p.id);
                }
              }}
              className="flex cursor-pointer flex-col gap-3 rounded-2xl border-2 bg-white p-4 text-left transition hover:scale-[1.02]"
              style={{ borderColor: activa ? secundario : borde, borderWidth: activa ? 4 : 2 }}
            >
              <VistaPrevia config={config(p.id)} logo={logo} />
              <span>
                <span className="block font-semibold">
                  {activa ? "✅ " : ""}
                  {p.nombre}
                </span>
                <span className="text-sm text-muted">{p.detalle}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {soloPrueba ? (
          <BotonSoloPro que="Publicar tu web" />
        ) : (
          <>
            <button
              type="button"
              onClick={publicar}
              disabled={guardando}
              className="rounded-full px-8 py-3 text-lg font-extrabold shadow-lg transition hover:scale-[1.03]"
              style={{ background: principal, color: oscuro }}
            >
              {guardando ? "Publicando…" : slug ? "Guardar cambios" : "Publicar mi web 🚀"}
            </button>
            <span className="text-sm text-muted">
              ⭐ Incluido en Disco Pro · 1 web por emprendimiento · hasta {cambiosWebPorDia} cambios al día.
            </span>
          </>
        )}
      </div>
      {mensaje && (
        <p className={`mt-3 font-semibold ${mensaje.bien ? "text-green-700" : "text-red-600"}`}>{mensaje.texto}</p>
      )}
      {camaraPara !== null && (
        <CamaraFoto
          producto={productos[camaraPara]?.nombre ?? ""}
          alListo={(foto) => usarFoto(camaraPara, foto)}
          alCerrar={() => setCamaraPara(null)}
        />
      )}
    </section>
  );
}
