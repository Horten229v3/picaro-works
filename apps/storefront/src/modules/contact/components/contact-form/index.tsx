"use client"

import { useState } from "react"
import { submitInquiry } from "@lib/data/inquiries"
import InquiryConfirmation from "@modules/common/components/inquiry-confirmation"

const emptyForm = { name: "", email: "", message: "" }

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const field = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const result = await submitInquiry("contact", form)
    setSubmitting(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <InquiryConfirmation
        heading="Danke — we'll write back soon."
        body="Usually within a day or two."
        onReset={() => {
          setSubmitted(false)
          setForm(emptyForm)
        }}
        resetLabel="Send another message"
      />
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-[520px]">
      <label className="picaro-label">
        Name
        <input
          required
          value={form.name}
          onChange={field("name")}
          className="picaro-input"
        />
      </label>
      <label className="picaro-label">
        Email
        <input
          required
          type="email"
          value={form.email}
          onChange={field("email")}
          className="picaro-input"
        />
      </label>
      <label className="picaro-label">
        Message
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={field("message")}
          className="picaro-input resize-y"
        />
      </label>
      {error && (
        <p className="text-brandred text-sm" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="picaro-btn picaro-btn-primary self-start disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  )
}
