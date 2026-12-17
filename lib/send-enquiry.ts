import { contactEmail } from "@/lib/contact";

type Field = [label: string, value: FormDataEntryValue | FormDataEntryValue[] | null | undefined];

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function asText(v: Field[1]) {
  if (v == null) return "";
  if (Array.isArray(v)) return v.map(String).filter(Boolean).join(", ");
  return String(v).trim();
}

/**
 * Emails a website enquiry to the business inbox via Resend (https://resend.com).
 * Needs RESEND_API_KEY in the Vercel project. Without it, nothing can be delivered,
 * so we return false and the form tells the visitor to use email or WhatsApp instead
 * (never a false "message sent").
 */
export async function sendEnquiry(opts: { subject: string; replyTo: string; fields: Field[] }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL || contactEmail;
  const from = process.env.ENQUIRY_FROM_EMAIL || "TECH AIM Website <onboarding@resend.dev>";

  const rows = opts.fields.map(([label, v]) => [label, asText(v)] as const).filter(([, v]) => v);
  console.log("[Enquiry]", opts.subject, Object.fromEntries(rows));

  if (!apiKey) {
    console.error("[Enquiry] RESEND_API_KEY is not set: enquiry NOT delivered by email.");
    return false;
  }

  const text = rows.map(([l, v]) => `${l}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([l, v]) => `<tr><td style="vertical-align:top"><b>${escapeHtml(l)}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: opts.replyTo, subject: opts.subject, text, html }),
    });
    if (!res.ok) {
      console.error("[Enquiry] Resend error", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[Enquiry] Send failed", err);
    return false;
  }
}

export function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
