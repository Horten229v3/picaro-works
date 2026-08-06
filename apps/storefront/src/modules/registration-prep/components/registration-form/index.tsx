"use client"

import { useState } from "react"
import { submitInquiry } from "@lib/data/inquiries"
import InquiryConfirmation from "@modules/common/components/inquiry-confirmation"

const STATUS_OPTIONS = [
  "Already in Vienna",
  "Still being imported",
  "Not yet sourced",
]

const emptyForm = {
  name: "",
  email: "",
  bike: "",
  status: STATUS_OPTIONS[0],
  notes: "",
}

export default function RegistrationForm() {
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const field = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const result = await submitInquiry("registration-prep", form)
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
        heading="Got it — let's get the paperwork moving."
        body={`We'll take a look at what's needed for your bike and follow up within a couple of days. Danke, ${form.name}.`}
        onReset={() => {
          setSubmitted(false)
          setForm(emptyForm)
        }}
        resetLabel="Send another inquiry"
      />
    )
  }

  return (
    <>
      <h2 className="picaro-heading text-2xl mb-8">
        Ask about registration prep
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 xsmall:grid-cols-2 gap-5">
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
        </div>
        <label className="picaro-label">
          Bike (make, model, year)
          <input
            placeholder="e.g. Kawasaki Z650, 1978"
            value={form.bike}
            onChange={field("bike")}
            className="picaro-input"
          />
        </label>
        <label className="picaro-label">
          Where is the bike now?
          <select
            value={form.status}
            onChange={field("status")}
            className="picaro-input"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <label className="picaro-label">
          Notes
          <textarea
            rows={4}
            placeholder="Papers you already have, timeline, anything else"
            value={form.notes}
            onChange={field("notes")}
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
          {submitting ? "Sending…" : "Send Inquiry"}
        </button>
      </form>
    </>
  )
}
