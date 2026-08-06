import { Metadata } from "next"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export const metadata: Metadata = {
  title: "Workshop — Picaro Works",
  description:
    "Picaro Works started in a small Vienna workshop. Here's the story behind the parts sourcing, bike imports, and registration prep.",
}

const VALUES = [
  {
    title: "One bike at a time",
    body: "Two on the lift, max. Every job gets full attention, start to finish.",
  },
  {
    title: "Original where it counts",
    body: "We keep what makes the bike what it is, and improve what makes it ride right.",
  },
  {
    title: "No guessing, no shortcuts",
    body: "If we're not sure, we find out first. That's how bikes stay running.",
  },
]

export default function WorkshopPage() {
  return (
    <>
      <div className="content-container pt-12 small:pt-[70px] pb-10">
        <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
          The Workshop
        </div>
        <h1 className="picaro-heading text-[28px] xsmall:text-[34px] small:text-[48px] mt-3.5 max-w-3xl">
          Where it all started.
        </h1>
        <div className="grid grid-cols-1 small:grid-cols-[1.1fr_0.9fr] gap-7 small:gap-12 mt-9 items-start">
          <div className="flex flex-col gap-4.5 text-[16px] small:text-lg leading-relaxed text-ink/80">
            <p className="m-0">
              Picaro Works started as Eugene's garage — a small Vienna
              workshop, working on classic motorcycles, Japanese and European,
              one bike and a rented lift at a time. That hands-on habit is
              where everything else comes from.
            </p>
            <p className="m-0">
              Sourcing parts, importing bikes, and prepping paperwork all grew
              out of the same instinct that built the workshop — if the right
              part isn't on the shelf, go find it. That same care now goes
              into every part sourced, every bike imported, and every
              registration coordinated.
            </p>
          </div>
          <div className="picaro-frame aspect-[4/5] overflow-hidden">
            <img
              src="/about-eugene.png"
              alt="Eugene with a motorcycle"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="content-container pb-12 small:pb-[70px] grid grid-cols-1 xsmall:grid-cols-2 small:grid-cols-3 gap-6">
        <div className="border-2 border-ink h-[220px] overflow-hidden">
          <img
            src="/example-bikes/honda-cb750-01.jpg"
            alt="Classic Honda CB750"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="border-2 border-ink h-[220px] overflow-hidden">
          <img
            src="/example-bikes/yamaha-sr400-02.jpg"
            alt="Classic Yamaha SR400"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="border-2 border-ink h-[220px] overflow-hidden">
          <img
            src="/example-bikes/moto-guzzi-v7-03.jpg"
            alt="Classic Moto Guzzi"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="border-y-4 border-ink max-w-[1440px] mx-auto grid grid-cols-1 small:grid-cols-3">
        {VALUES.map((value, i) => (
          <div
            key={value.title}
            className={`py-8 small:py-9 px-5 small:px-7 border-b-2 border-ink/20 last:border-b-0 small:border-b-0 ${
              i < VALUES.length - 1 ? "small:border-r-2 small:border-ink/20" : ""
            }`}
          >
            <div className="picaro-heading text-[17px]">{value.title}</div>
            <div className="text-sm leading-relaxed text-ink/80 mt-2">
              {value.body}
            </div>
          </div>
        ))}
      </div>

      <LocalizedClientLink
        href="/contact"
        className="block bg-ink text-paper py-12 small:py-16 px-5 text-center hover:bg-[#2a2a2a] transition-colors"
      >
        <div className="picaro-heading text-xl small:text-2xl">
          Looking for a part, a bike, or help with registration?
        </div>
        <div className="text-brandred font-bold text-sm mt-2.5">
          Get in touch →
        </div>
      </LocalizedClientLink>
    </>
  )
}
