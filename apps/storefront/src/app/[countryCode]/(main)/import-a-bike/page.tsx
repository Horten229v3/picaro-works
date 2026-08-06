import { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PastHuntCard from "@modules/common/components/past-hunt-card"
import HuntForm from "@modules/import-a-bike/components/hunt-form"
import { pastHunts } from "@lib/data/past-hunts"

export const metadata: Metadata = {
  title: "Import a Bike — Picaro Works",
  description:
    "Tell us what you're after. We'll go find it — primarily in Japan, but also Italy, Germany, and other corners of Europe.",
}

const STEPS = [
  {
    num: "1",
    title: "You tell us",
    body: "Make, era, budget, how original you want it.",
  },
  {
    num: "2",
    title: "We hunt",
    body: "Japan primarily; Italy, Germany, and beyond when something rare surfaces.",
  },
  {
    num: "3",
    title: "Import & inspect",
    body: "Customs and shipping if it's coming from overseas, plus a full check.",
  },
]

export default function ImportABikePage() {
  return (
    <>
      <div className="content-container pt-12 small:pt-[70px] pb-8">
        <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
          Import a Bike
        </div>
        <h1 className="picaro-heading text-[28px] xsmall:text-[34px] small:text-[48px] mt-3.5 max-w-3xl">
          Tell us what you're after. We'll go find it.
        </h1>
        <p className="text-[16px] small:text-lg leading-relaxed max-w-2xl text-ink/80 mt-5">
          We source classic motorcycles primarily from Japan, but also Italy,
          Germany, and other corners of Europe when a rare model turns up —
          auctions, dealer networks, private collectors we've worked with for
          years. Tell us what you're chasing, we go hunting, and if it needs
          sorting when it lands in Vienna, that's what the workshop — and our
          registration prep service — are for.
        </p>
      </div>

      <div className="content-container py-6 small:py-12 grid grid-cols-1 small:grid-cols-4 border-y-4 border-ink">
        {STEPS.map((step, i) => (
          <div
            key={step.num}
            className={`py-6 small:py-8 px-0 small:px-6 border-b-2 border-ink/20 last:border-b-0 small:border-b-0 ${
              i < STEPS.length - 1 ? "small:border-r-2 small:border-ink/20" : ""
            }`}
          >
            <div className="font-display font-black text-brandred text-2xl">
              {step.num}
            </div>
            <div className="picaro-heading text-[15px] mt-2">{step.title}</div>
            <div className="text-sm leading-relaxed text-ink/80 mt-2">
              {step.body}
            </div>
          </div>
        ))}
        <div className="py-6 small:py-8 px-0 small:px-6">
          <div className="font-display font-black text-brandred text-2xl">4</div>
          <div className="picaro-heading text-[15px] mt-2">Landed in Vienna</div>
          <div className="text-sm leading-relaxed text-ink/80 mt-2">
            Ready to ride, or ready for the workshop and{" "}
            <LocalizedClientLink
              href="/registration-prep"
              className="text-brandred underline"
            >
              registration prep
            </LocalizedClientLink>
            .
          </div>
        </div>
      </div>

      <div className="content-container pt-12 small:pt-[70px] pb-5">
        <h2 className="picaro-heading text-[22px] small:text-2xl mb-6">Past hunts</h2>
        <div className="grid grid-cols-1 xsmall:grid-cols-2 small:grid-cols-3 gap-6">
          {pastHunts.map((hunt) => (
            <PastHuntCard key={hunt.name} hunt={hunt} />
          ))}
        </div>
      </div>

      <div className="max-w-[820px] mx-auto px-4 xsmall:px-7 pt-12 small:pt-20 pb-16 small:pb-28">
        <HuntForm />
      </div>
    </>
  )
}
