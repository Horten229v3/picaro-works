"use client"

import { useState } from "react"
import { submitInquiry } from "@lib/data/inquiries"
import PillSelect from "@modules/common/components/pill-select"
import InquiryConfirmation from "@modules/common/components/inquiry-confirmation"

const BUDGET_OPTIONS = [
  "Under €5,000",
  "€5,000–€10,000",
  "€10,000–€20,000",
  "€20,000+",
]

const CONDITION_OPTIONS = [
  "Ready to ride",
  "Light recommissioning",
  "Full restoration project",
]

const emptyForm = {
  name: "",
  email: "",
  makes: "",
  years: "",
  budget: BUDGET_OPTIONS[0],
  condition: CONDITION_OPTIONS[0],
  notes: "",
}

export default function HuntForm() {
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
    const result = await submitInquiry("import-a-bike", form)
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
        heading="Got it — the hunt is on."
        body={`We'll go through what's actually out there and get back to you within 2–3 business days, no obligation. Danke for the details, ${form.name}.`}
        onReset={() => {
          setSubmitted(false)
          setForm(emptyForm)
        }}
      >
        <div className="bg-paperalt border-2 border-ink px-6 py-5 text-left text-sm leading-relaxed w-full max-w-[420px]">
          <div>
            <strong>Make(s):</strong> {form.makes || "—"}
          </div>
          <div>
            <strong>Era:</strong> {form.years || "—"}
          </div>
          <div>
            <strong>Budget:</strong> {form.budget}
          </div>
          <div>
            <strong>Condition:</strong> {form.condition}
          </div>
        </div>
      </InquiryConfirmation>
    )
  }

  return (
    <>
      <h2 className="picaro-heading text-[28px] mb-2">Start the hunt</h2>
      <p className="text-sm text-ink/70 mb-8">
        Inquiry only — pricing is per bike, no obligation.
      </p>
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
        <div className="grid grid-cols-1 xsmall:grid-cols-2 gap-5">
          <label className="picaro-label">
            Preferred make(s)
            <input
              placeholder="e.g. Honda CB400 Four, Kawasaki Z650"
              value={form.makes}
              onChange={field("makes")}
              className="picaro-input"
            />
          </label>
          <label className="picaro-label">
            Era / years
            <input
              placeholder="e.g. 1970–1985"
              value={form.years}
              onChange={field("years")}
              className="picaro-input"
            />
          </label>
        </div>
        <label className="picaro-label">
          Budget range
          <select
            value={form.budget}
            onChange={field("budget")}
            className="picaro-input"
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <div className="flex flex-col gap-2">
          <div className="text-xs uppercase tracking-wide font-bold">
            Condition preference
          </div>
          <PillSelect
            options={CONDITION_OPTIONS}
            value={form.condition}
            onChange={(v) => setForm((f) => ({ ...f, condition: v }))}
          />
        </div>
        <label className="picaro-label">
          Notes
          <textarea
            rows={4}
            placeholder="Anything else we should know?"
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
          {submitting ? "Sending…" : "Send the request"}
        </button>
      </form>
    </>
  )
}
