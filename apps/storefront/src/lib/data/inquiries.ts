"use server"

import { Resend } from "resend"

export type InquiryType =
  | "import-a-bike"
  | "registration-prep"
  | "contact"
  | "spare-parts-request"
  | "spare-parts-reserve"

const INQUIRY_SUBJECTS: Record<InquiryType, string> = {
  "import-a-bike": "New bike import request",
  "registration-prep": "New registration prep inquiry",
  contact: "New contact message",
  "spare-parts-request": "New spare part request",
  "spare-parts-reserve": "New spare part reservation",
}

export type InquiryResult = { ok: true } | { ok: false; error: string }

export type InquiryAttachment = { filename: string; base64: string }

export async function submitInquiry(
  type: InquiryType,
  fields: Record<string, string>,
  attachment?: InquiryAttachment
): Promise<InquiryResult> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_TO_EMAIL
  const from = process.env.INQUIRY_FROM_EMAIL

  if (!apiKey || !to || !from) {
    return {
      ok: false,
      error:
        "Inquiry emails aren't configured yet — RESEND_API_KEY, INQUIRY_TO_EMAIL, and INQUIRY_FROM_EMAIL need to be set in apps/storefront/.env.local.",
    }
  }

  const resend = new Resend(apiKey)

  const rows = Object.entries(fields)
    .filter(([, value]) => value && value.trim().length > 0)
    .map(
      ([key, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top;">${escapeHtml(
          key
        )}</td><td style="padding:4px 0;">${escapeHtml(value).replace(
          /\n/g,
          "<br />"
        )}</td></tr>`
    )
    .join("")

  const { error } = await resend.emails.send({
    from: `Picaro Works Storefront <${from}>`,
    to,
    replyTo: fields.email || undefined,
    subject: INQUIRY_SUBJECTS[type],
    html: `<table style="font-family:Arial,sans-serif;font-size:14px;">${rows}</table>`,
    attachments: attachment
      ? [{ filename: attachment.filename, content: attachment.base64 }]
      : undefined,
  })

  if (error) {
    return { ok: false, error: error.message }
  }

  return { ok: true }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}
