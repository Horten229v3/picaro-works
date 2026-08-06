import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Impressum — Picaro Works",
  description: "Impressum gemäß § 5 ECG und § 25 Mediengesetz.",
}

export default function ImpressumPage() {
  return (
    <div className="content-container py-12 small:py-[70px] max-w-[820px]">
      <h1 className="text-[28px] small:text-[36px] font-bold mb-8">
        Impressum
      </h1>
      <div className="prose-legal flex flex-col gap-5 text-[15px] leading-relaxed text-ink/90">
        <p className="text-ink/70 text-sm">
          Angaben gemäß § 5 ECG (E-Commerce-Gesetz) und § 25 Mediengesetz.
        </p>

        <div>
          <p className="font-bold">Eugene Borisenko</p>
          <p>
            Gutenberggasse 23/7
            <br />
            1070 Wien, Österreich
          </p>
        </div>

        <div>
          <p>
            E-Mail:{" "}
            <a
              href="mailto:hey@picaro-works.at"
              className="text-brandred hover:text-brandredhover"
            >
              hey@picaro-works.at
            </a>
            <br />
            Telefon: +43 664 99200222
          </p>
        </div>

        <p>
          Picaro Works ist ein im Aufbau befindliches Einzelunternehmen. Eine
          Gewerbeberechtigung liegt derzeit nicht vor; Firmenbuch- und
          UID-Nummer entfallen daher.
        </p>

        <p>
          Verantwortlich für den Inhalt dieser Website: Eugene Borisenko
          (Anschrift wie oben).
        </p>
      </div>
    </div>
  )
}
