import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PastHuntCard from "@modules/common/components/past-hunt-card"
import { pastHunts } from "@lib/data/past-hunts"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Picaro Works — Custom Garage, Vienna",
  description:
    "Picaro Works sources hard-to-find spareparts, imports rare classic motorcycles from Japan and Europe, and coordinates Austrian registration — done properly.",
}

const OFFER_CARDS = [
  {
    href: "/store",
    title: "Spare Parts",
    body: "Hard-to-find parts for classic motorcycles — mostly Japanese, some European. Browse the catalog and reserve what's in stock, or ask us to track it down.",
    cta: "Browse Spare Parts →",
  },
  {
    href: "/import-a-bike",
    title: "Import a Bike",
    body: "Tell us what you're chasing. We'll hunt it down — primarily in Japan, but also Italy, Germany, and other corners of Europe when a rare one turns up.",
    cta: "Start a Bike Request →",
  },
  {
    href: "/registration-prep",
    title: "Import Prep & Registration",
    body: "Once your bike's sourced, we handle delivery to Vienna and coordinate everything it needs for Austrian registration — paperwork and specialist coordination, done properly.",
    cta: "Ask About Registration →",
  },
]

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Tell us what you need",
    body: "A part, a bike, or help getting one road-legal in Austria — describe it and we'll take it from there.",
  },
  {
    num: "02",
    title: "We go to work",
    body: "Sourcing, hunting, or coordinating paperwork and specialists — whatever the job calls for.",
  },
  {
    num: "03",
    title: "You're sorted",
    body: "Parts ship, bikes land in Vienna, paperwork's ready for inspection.",
  },
]

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />

      <section className="content-container pt-2.5 pb-12 small:pb-[90px]">
        <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs mb-4.5">
          Two ways to work with us
        </div>
        <div className="grid grid-cols-1 small:grid-cols-3 gap-6">
          {OFFER_CARDS.map((card) => (
            <LocalizedClientLink
              key={card.title}
              href={card.href}
              className="picaro-card bg-white p-6 small:p-8 flex flex-col gap-3"
            >
              <div className="picaro-heading text-xl">{card.title}</div>
              <div className="text-[15px] leading-relaxed text-ink/80 flex-1">
                {card.body}
              </div>
              <div className="picaro-heading text-[13px] text-brandred">
                {card.cta}
              </div>
            </LocalizedClientLink>
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper border-y-4 border-ink">
        <div className="content-container py-12 small:py-[70px]">
          <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs mb-6">
            How it works
          </div>
          <div className="grid grid-cols-1 small:grid-cols-3 gap-8 small:gap-10">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.num}>
                <div className="font-display font-black text-brandred text-[34px]">
                  {step.num}
                </div>
                <div className="picaro-heading text-lg mt-2">{step.title}</div>
                <div className="text-[15px] leading-relaxed text-paper/80 mt-2">
                  {step.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-container grid grid-cols-1 small:grid-cols-[0.9fr_1.1fr] gap-7 small:gap-14 items-center py-12 small:py-[90px]">
        <div className="picaro-frame aspect-square overflow-hidden">
          <img
            src="/about-eugene.png"
            alt="Eugene with a motorcycle"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="picaro-heading text-[28px] small:text-4xl">Servus, I'm Eugene.</h2>
          <p className="text-[16px] small:text-[17px] leading-relaxed text-ink/80 max-w-[520px] m-0">
            Picaro Works started as one motorcycle on a lift in a small
            Vienna garage. It's still that garage — I keep it to two bikes at
            a time, on purpose, so nothing gets rushed. The parts sourcing,
            bike imports, and registration prep all grew out of the same
            habit: if the right part isn't on the shelf, I go looking until I
            find it.
          </p>
          <LocalizedClientLink
            href="/workshop"
            className="picaro-heading text-sm text-brandred border-b-[3px] border-brandred w-fit"
          >
            More about the workshop →
          </LocalizedClientLink>
        </div>
      </section>

      <section className="content-container pb-14 small:pb-[100px]">
        <div className="flex justify-between items-baseline flex-wrap gap-3 mb-7">
          <h2 className="picaro-heading text-[22px] small:text-[28px]">A few recent finds</h2>
          <LocalizedClientLink
            href="/import-a-bike"
            className="text-brandred font-bold uppercase text-[13px] tracking-wide"
          >
            See every hunt →
          </LocalizedClientLink>
        </div>
        <div className="grid grid-cols-1 xsmall:grid-cols-2 small:grid-cols-3 gap-6">
          {pastHunts.slice(0, 3).map((hunt) => (
            <PastHuntCard key={hunt.name} hunt={hunt} />
          ))}
        </div>
      </section>

      <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
