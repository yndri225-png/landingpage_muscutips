interface CoachEmailParams {
  replyTo: string;
  subject: string;
  title: string;
  rows: Array<{ label: string; value: string }>;
  message: string;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Envoie un e-mail HTML + texte sécurisé et rapide via l'API Resend.
 * Retourne { configured: false } si RESEND_API_KEY ou CONTACT_EMAIL est absent.
 */
export async function sendCoachEmail(
  params: CoachEmailParams
): Promise<{ configured: boolean; sent: boolean }> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim();
  const resendFromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "MUSCUTIPS Coaching <onboarding@resend.dev>";

  if (!resendApiKey || !contactEmail) {
    return { configured: false, sent: false };
  }

  const textBody = [
    params.title,
    "",
    ...params.rows.map((row) => `${row.label} : ${row.value}`),
    "",
    "Message :",
    params.message,
  ].join("\n");

  const htmlRows = params.rows
    .map(
      (row) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;width:40%;">${escapeHtml(row.label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;">${escapeHtml(row.value)}</td>
        </tr>`
    )
    .join("");

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
      <div style="background:#000000;padding:20px 24px;color:#ffffff;">
        <p style="margin:0;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8f95ff;">MUSCUTIPS · Awa Coaching</p>
        <h1 style="margin:6px 0 0;font-size:20px;">${escapeHtml(params.title)}</h1>
      </div>
      <div style="padding:24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRows}
        </table>
        <div style="margin-top:20px;padding:16px;background:#f3f5f9;border-radius:12px;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;color:#4a53ff;">Message du client</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#111827;white-space:pre-line;">${escapeHtml(params.message)}</p>
        </div>
      </div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      from: resendFromEmail,
      to: [contactEmail],
      reply_to: params.replyTo,
      subject: params.subject,
      text: textBody,
      html: htmlBody,
    }),
  });

  return { configured: true, sent: response.ok };
}
