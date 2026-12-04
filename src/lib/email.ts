import { Resend } from "resend";
import type { ContactFormValues } from "./validations";

/**
 * Thin wrapper around Resend so the API route doesn't know about the
 * provider directly -- swapping to another transactional email service
 * later means editing this one file only.
 */
export async function sendContactEmail(data: ContactFormValues) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;

  if (!apiKey || !to) {
    throw new Error(
      "Email is not configured: set RESEND_API_KEY and CONTACT_EMAIL_TO in your environment."
    );
  }

  // Resend's shared onboarding sender only delivers to the Resend account
  // owner. Set CONTACT_EMAIL_FROM to an address on a verified domain for real use.
  const from =
    process.env.CONTACT_EMAIL_FROM || "Portfolio Contact Form <onboarding@resend.dev>";

  // Strip line breaks so a crafted name cannot inject extra header content.
  const safeName = data.name.replace(/[\r\n]+/g, " ");

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New portfolio message from ${safeName}`,
    text: [`Name: ${data.name}`, `Email: ${data.email}`, "", data.message].join("\n"),
  });

  if (error) {
    throw new Error(error.message ?? "Failed to send email.");
  }
}
