"use server";

import { isEmail, sendEnquiry } from "@/lib/send-enquiry";

export async function submitContactForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message || !isEmail(email)) {
    return { success: false };
  }

  const intent = String(formData.get("intent") ?? "") || "general";
  const sent = await sendEnquiry({
    subject: `Website enquiry (${intent}) from ${name}`,
    replyTo: email,
    fields: [
      ["Name", name],
      ["Email", email],
      ["Phone", formData.get("phone")],
      ["Company / club", formData.get("company")],
      ["Request type", intent],
      ["Product", formData.get("product")],
      ["Interested in", formData.getAll("interest")],
      ["Message", message],
    ],
  });

  return { success: sent };
}
