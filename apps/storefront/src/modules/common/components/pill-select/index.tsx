"use client"

type Props = {
  options: string[]
  value: string
  onChange: (value: string) => void
}

export default function PillSelect({ options, value, onChange }: Props) {
  return (
    <div className="flex gap-3 flex-wrap">
      {options.map((option) => (
        <button
          type="button"
          key={option}
          onClick={() => onChange(option)}
          className={`picaro-pill ${option === value ? "picaro-pill-active" : ""}`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
