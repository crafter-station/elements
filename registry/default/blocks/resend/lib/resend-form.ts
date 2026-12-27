"use server";

import { z } from "zod";

export async function sendResendForm(
  kind: "waitlist" | "contact",
  data: FormData,
) {
  const email = z.string().trim().max(254).email().safeParse(data.get("email"));
  if (!email.success) return "Enter a valid email address.";

  const message = kind === "contact" ? data.get("message") : email.data;
  if (typeof message !== "string" || !message.trim() || message.length > 5000) {
    return "Enter a message of up to 5,000 characters.";
  }

  const { RESEND_API_KEY, RESEND_FROM, RESEND_TO } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM || !RESEND_TO) {
    return "Email delivery is not configured.";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [RESEND_TO],
        reply_to: email.data,
        subject:
          kind === "contact" ? "New contact message" : "New waitlist signup",
        text: message.trim(),
      }),
    });
    if (response.ok) return null;
  } catch {
    // Use the same feedback for network and delivery errors.
  }
  return "Could not send your submission. Please try again.";
}
