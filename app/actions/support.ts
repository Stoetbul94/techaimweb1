"use server";

import { isEmail, sendEnquiry } from "@/lib/send-enquiry";

export async function submitSupportTicket(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !subject || !message || !isEmail(email)) {
    return { success: false };
  }

  const sent = await sendEnquiry({
    subject: `Website support ticket: ${subject}`,
    replyTo: email,
    fields: [
      ["Name", name],
      ["Email", email],
      ["Company", formData.get("company")],
      ["Subject", subject],
      ["Message", message],
    ],
  });

  return { success: sent };
}
