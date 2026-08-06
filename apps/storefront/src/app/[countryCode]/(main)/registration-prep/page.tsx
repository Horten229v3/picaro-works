import { Metadata } from "next"

import RegistrationForm from "@modules/registration-prep/components/registration-form"

export const metadata: Metadata = {
  title: "Import Prep & Registration — Picaro Works",
  description:
    "Once your bike's sourced, we handle delivery to Vienna and coordinate everything it needs for Austrian registration — paperwork and specialist coordination.",
}

const INFO_CARDS = [
  {
    title: "Einzelgenehmigung / Typisierung",
    body: "Individual approval needed to register a bike not already type-approved for Austria. If it was previously registered abroad, foreign papers usually cover the technical data; if missing, an accredited technical service or a specialist for historic vehicles can provide a Gutachten instead.",
  },
  {
    title: '§57a Begutachtung ("Pickerl")',
    body: "The periodic roadworthiness test. We coordinate everything the bike needs beforehand — connecting you with a qualified specialist for any mechanical work — the test itself is carried out by ARBÖ, ÖAMTC, TÜV Austria, or another accredited Prüfstelle, never by us. A positive Anmeldegutachten from one of those bodies (or a Ziviltechniker) speeds up first registration.",
  },
  {
    title: "The Oldtimer Path",
    body: "Most of the classics we deal in qualify: over 30 years old and listed on the Approbierte Liste Historische Fahrzeuge. Historic plates mean the §57a check drops to once every two years instead of annually — though usage is capped, generally 120 days a year, 60 for historic motorcycles, logged in a logbook.",
  },
]

export default function RegistrationPrepPage() {
  return (
    <>
      <div className="content-container pt-12 small:pt-[70px] pb-5">
        <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
          Import Prep &amp; Registration
        </div>
        <h1 className="picaro-heading text-[28px] xsmall:text-[34px] small:text-[48px] mt-3.5 max-w-3xl">
          Landed in Vienna. Let's make it road-legal.
        </h1>
        <p className="text-[16px] small:text-lg leading-relaxed max-w-3xl text-ink/80 mt-5">
          Once your bike's sourced and delivered to Vienna, we handle two
          things: getting the paperwork in order, and coordinating with
          qualified specialists to get the bike ready for inspection.
          Inquiry-based, priced per vehicle.
        </p>
        <div className="picaro-disclaimer max-w-[760px] mt-7">
          <div className="picaro-heading text-sm">Important</div>
          <div className="text-sm leading-relaxed text-ink/80 mt-2">
            We prepare and assist — we don't perform the official inspection
            ourselves, and we can't guarantee registration. Final approval
            always rests with the registering authority (MA 46 in Vienna, or
            your Landesregierung) and the inspection body.
          </div>
        </div>
      </div>

      <div className="content-container py-12 small:py-16 grid grid-cols-1 small:grid-cols-3 gap-6">
        {INFO_CARDS.map((card) => (
          <div
            key={card.title}
            className="picaro-card bg-white p-6 small:p-7 flex flex-col gap-3"
          >
            <div className="picaro-heading text-[17px]">{card.title}</div>
            <div className="text-sm leading-relaxed text-ink/80">
              {card.body}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-[820px] mx-auto px-4 xsmall:px-7 pt-12 small:pt-16 pb-16 small:pb-28">
        <RegistrationForm />
      </div>
    </>
  )
}
