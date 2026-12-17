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
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Disco <onboarding@resend.dev>", to: [para], subject: asunto, html }),
    });
  } catch {
    // Si Resend no responde, seguimos sin el aviso.
  }
}
