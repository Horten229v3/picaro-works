"use client"

import { useState } from "react"
import { submitInquiry } from "@lib/data/inquiries"
import PillSelect from "@modules/common/components/pill-select"
import InquiryConfirmation from "@modules/common/components/inquiry-confirmation"

const URGENCY_OPTIONS = ["No rush", "Needed soon", "Urgent"]

const emptyForm = {
  name: "",
  email: "",
  make: "",
  model: "",
  year: "",
  part: "",
  urgency: URGENCY_OPTIONS[0],
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      resolve(result.split(",")[1] ?? "")
    }
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function SparePartsRequestForm() {
  const [form, setForm] = useState(emptyForm)
  const [file, setFile] = useState<File | null>(null)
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

    const attachment = file
      ? { filename: file.name, base64: await fileToBase64(file) }
      : undefined

    const result = await submitInquiry("spare-parts-request", form, attachment)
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
        heading="Got it — we're on the hunt for your part."
        body={`We'll check our usual sources and get back to you within a couple of days on price and timing. Danke, ${form.name}.`}
        onReset={() => {
          setSubmitted(false)
          setForm(emptyForm)
          setFile(null)
        }}
      >
        <div className="bg-paperalt border-2 border-ink px-6 py-5 text-left text-sm leading-relaxed w-full max-w-[420px]">
          <div>
            <strong>Bike:</strong> {form.make} {form.model} {form.year}
          </div>
          <div>
            <strong>Part:</strong> {form.part}
          </div>
          <div>
            <strong>Urgency:</strong> {form.urgency}
          </div>
        </div>
      </InquiryConfirmation>
    )
  }

  return (
    <>
      <div className="text-brandred font-bold uppercase tracking-[0.1em] text-xs mb-2">
        Can't find what you need?
      </div>
      <h2 className="picaro-heading text-[28px] mb-8">Request a part</h2>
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
        <div className="grid grid-cols-1 small:grid-cols-3 gap-5">
          <label className="picaro-label">
            Make
            <input
              placeholder="e.g. Suzuki"
              value={form.make}
              onChange={field("make")}
              className="picaro-input"
            />
          </label>
          <label className="picaro-label">
            Model
            <input
              placeholder="e.g. GS550"
              value={form.model}
              onChange={field("model")}
              className="picaro-input"
            />
          </label>
          <label className="picaro-label">
            Year
            <input
              placeholder="e.g. 1982"
              value={form.year}
              onChange={field("year")}
              className="picaro-input"
            />
          </label>
        </div>
        <label className="picaro-label">
          Part needed
          <textarea
            required
            rows={3}
            placeholder="Describe the part, or paste a part number if you have one"
            value={form.part}
            onChange={field("part")}
            className="picaro-input resize-y"
          />
        </label>
        <div className="flex flex-col gap-2">
          <div className="text-xs uppercase tracking-wide font-bold">
            Urgency
          </div>
          <PillSelect
            options={URGENCY_OPTIONS}
            value={form.urgency}
            onChange={(v) => setForm((f) => ({ ...f, urgency: v }))}
          />
        </div>
        <label className="picaro-label">
          Photo of the part (optional)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="picaro-input"
          />
          {file && (
            <div className="text-[13px] text-ink/60 normal-case font-normal">
              Selected: {file.name}
            </div>
          )}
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
