import PhotoPlaceholder from "@modules/common/components/photo-placeholder"
import { PastHunt } from "@lib/data/past-hunts"

export default function PastHuntCard({ hunt }: { hunt: PastHunt }) {
  return (
    <div className="picaro-card flex flex-col bg-white">
      {hunt.image ? (
        <div className="h-[170px] border-b-[3px] border-ink overflow-hidden">
          <img
            src={hunt.image}
            alt={hunt.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <PhotoPlaceholder
          caption={hunt.name}
          className="h-[170px] border-b-[3px] border-ink"
        />
      )}
      <div className="p-[18px] flex flex-col gap-1.5">
        <div className="picaro-heading text-base">{hunt.name}</div>
        <div className="text-xs text-brandred font-bold uppercase">
          {hunt.tag}
        </div>
        <div className="text-sm leading-relaxed text-ink/80">{hunt.story}</div>
      </div>
    </div>
  )
}
