import "server-only";

// Evita que un nombre escrito por un usuario se convierta en código dentro del correo.
function limpiar(texto: string) {
  return texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

// Le manda un aviso por correo al dueño de Disco usando Resend.
// La clave (RESEND_API_KEY) y el correo del dueño (CORREO_AVISOS) viven solo en el servidor.
// Si algo falla, no rompe la app: el aviso simplemente no llega.
export async function avisarAlDueno(asunto: string, titulo: string, lineas: string[]) {
  const clave = process.env.RESEND_API_KEY;
  const para = process.env.CORREO_AVISOS;
  if (!clave || !para) return;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;border-radius:16px;background:#FFF8EC">
      <div style="width:56px;height:56px;border-radius:50%;background:#FFC93C;color:#0B1F4D;font-size:32px;font-weight:800;text-align:center;line-height:56px">D</div>
      <h1 style="color:#0B1F4D;font-size:22px">${limpiar(titulo)}</h1>
      ${lineas.map((l) => `<p style="color:#333;font-size:16px">${limpiar(l)}</p>`).join("")}
      <p style="color:#888;font-size:12px">Aviso automático de Disco · Tu idea merece crecer</p>
    </div>`;
  await enviar(clave, para, asunto, html);
}

// Envía un correo con Resend. Si falla, no rompe la app.
async function enviar(clave: string, para: string, asunto: string, html: string) {
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Disco <onboarding@resend.dev>", to: [para], subject: asunto, html }),
    });
    if (!r.ok) {
      // Dejamos anotado en los registros de Vercel qué respondió Resend (nunca la clave).
      console.error("[Resend] no se pudo enviar el correo:", r.status, await r.text());
    }
    return r.ok;
  } catch (e) {
    console.error("[Resend] no respondió:", e);
    return false;
  }
}

// El link de Disco al que lleva el botón del correo.
const linkDisco = "https://disco-r3vb.vercel.app/mi-espacio";

// Correo de bienvenida para quien se registra en Disco. Se manda una sola vez por persona.
export async function enviarBienvenida(correo: string, nombre: string | null) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) return false;
  const saludo = nombre ? `¡Hola, ${limpiar(nombre)}!` : "¡Hola!";
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:32px;border-radius:24px;background:linear-gradient(135deg,#3B6FD8,#0B1F4D);color:#ffffff">
      <div style="width:64px;height:64px;border-radius:50%;background:#FFC93C;color:#0B1F4D;font-size:38px;font-weight:800;text-align:center;line-height:64px">D</div>
      <h1 style="font-size:28px;margin:20px 0 8px">${saludo} Bienvenido a Disco 🎉</h1>
      <p style="font-size:18px;margin:0 0 16px;color:#FFE7A3"><b>Tu idea merece crecer.</b></p>
      <p style="font-size:16px;line-height:1.5">En Disco tienes tips hechos para tu emprendimiento, ideas para crecer, dónde vender y comprar tu materia prima, y un socio de marketing que te habla por voz.</p>
      <p style="font-size:16px;line-height:1.5">Con <b>Disco Pro</b> creas tu logo, tus imágenes de publicidad y tu propia página web. Con el plan Gratis puedes probar el creador de logos o el de páginas web.</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${linkDisco}" style="display:inline-block;background:#FFC93C;color:#0B1F4D;font-size:18px;font-weight:800;text-decoration:none;padding:14px 32px;border-radius:999px">Entrar a mi espacio en Disco 🚀</a>
      </p>
      <p style="font-size:12px;color:#C9D6F5">Recibiste este correo porque creaste tu cuenta en Disco. Hecho en NEXT.</p>
    </div>`;
  return enviar(clave, correo, "¡Bienvenido a Disco! 🎉 Tu idea merece crecer", html);
}
