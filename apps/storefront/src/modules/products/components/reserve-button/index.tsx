"use client"

import { useState } from "react"
import { submitInquiry } from "@lib/data/inquiries"

type Props = {
  productName: string
  variantLabel?: string
  price?: string
  className?: string
}

export default function ReserveButton({
  productName,
  variantLabel,
  price,
  className,
}: Props) {
  const [expanded, setExpanded] = useState(false)
  const [reserved, setReserved] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  if (reserved) {
    return (
      <div className={`text-xs font-bold uppercase tracking-wide text-brandred text-center py-2.5 ${className ?? ""}`}>
        Reserved — we'll be in touch
      </div>
    )
  }

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setExpanded(true)
        }}
        className={`bg-ink text-paper border-2 border-ink py-2.5 text-xs font-bold uppercase tracking-wide ${className ?? ""}`}
      >
        Reserve
      </button>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setSubmitting(true)
    setError(null)
    const result = await submitInquiry("spare-parts-reserve", {
      name,
      email,
      product: productName,
      variant: variantLabel || "",
      price: price || "",
    })
    setSubmitting(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setReserved(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      onClick={(e) => e.stopPropagation()}
      className={`flex flex-col gap-2 ${className ?? ""}`}
    >
      <input
        required
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="picaro-input !p-2 !text-[13px]"
      />
      <input
        required
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="picaro-input !p-2 !text-[13px]"
      />
      {error && (
        <p className="text-brandred text-xs" role="alert">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-brandred text-paper border-2 border-ink py-2 text-xs font-bold uppercase tracking-wide disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Confirm"}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setExpanded(false)
          }}
          className="border-2 border-ink py-2 px-3 text-xs font-bold uppercase tracking-wide"
        >
          ✕
        </button>
      </div>
    </form>
  )
}
