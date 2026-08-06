type Props = {
  caption: string
  className?: string
}

export default function PhotoPlaceholder({ caption, className }: Props) {
  return (
    <div className={`picaro-photo-placeholder ${className ?? ""}`}>
      <span>Photo — {caption}</span>
    </div>
  )
}
