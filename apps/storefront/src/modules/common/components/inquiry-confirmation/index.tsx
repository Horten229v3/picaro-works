"use client"

import { ReactNode } from "react"

type Props = {
  heading: string
  body: string
  onReset: () => void
  resetLabel?: string
  children?: ReactNode
}

export default function InquiryConfirmation({
  heading,
  body,
  onReset,
  resetLabel = "Submit another request",
  children,
}: Props) {
  return (
    <div className="border-4 border-ink p-10 text-center flex flex-col items-center gap-4">
      <div className="picaro-confirm-badge">✓</div>
      <h2 className="picaro-heading text-2xl m-0">{heading}</h2>
      <p className="text-ink/80 text-base leading-relaxed max-w-md m-0">{body}</p>
      {children}
      <button
        type="button"
        onClick={onReset}
        className="text-[13px] uppercase tracking-wide font-bold text-brandred border-b-2 border-brandred mt-1.5"
      >
        {resetLabel}
      </button>
    </div>
  )
}
