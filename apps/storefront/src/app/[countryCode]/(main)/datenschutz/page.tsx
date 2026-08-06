import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Datenschutzerklärung — Picaro Works",
  description: "Datenschutzerklärung von Picaro Works.",
}

export default function DatenschutzPage() {
  return (
    <div className="content-container py-12 small:py-[70px] max-w-[820px]">
      <h1 className="text-[28px] small:text-[36px] font-bold mb-8">
        Datenschutzerklärung
      </h1>
      <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink/90">
        <section>
          <h2 className="text-lg font-bold mb-3">Verantwortlicher</h2>
          <p>
            Eugene Borisenko
            <br />
            Gutenberggasse 23/7
            <br />
            1070 Wien, Österreich
            <br />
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
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">
            Welche Daten wir verarbeiten
          </h2>
          <p>
            Wenn Sie eines der Formulare auf dieser Website nutzen
            (Ersatzteil-Reservierung, Ersatzteil-Anfrage,
            Fahrzeug-Import-Anfrage, Anfrage zu Zulassung/Begutachtung oder
            das allgemeine Kontaktformular), verarbeiten wir die von Ihnen
            eingegebenen Daten — insbesondere Name, E-Mail-Adresse, optional
            Telefonnummer, sowie die jeweiligen Angaben zu Ihrer Anfrage
            (z.&nbsp;B. gewünschtes Fahrzeug, Modell, Zeitraum, Nachricht).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">
            Zweck und Rechtsgrundlage
          </h2>
          <p>
            Die Verarbeitung erfolgt ausschließlich zur Bearbeitung Ihrer
            Anfrage bzw. zur Vorbereitung eines möglichen Vertrags (Art.&nbsp;6
            Abs.&nbsp;1 lit.&nbsp;b DSGVO — vorvertragliche Maßnahmen) sowie,
            soweit erforderlich, auf Basis unseres berechtigten Interesses an
            einer geordneten Kommunikation (Art.&nbsp;6 Abs.&nbsp;1
            lit.&nbsp;f DSGVO).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">Weitergabe an Dritte</h2>
          <p>
            Zur technischen Zustellung von Formular-Benachrichtigungen setzen
            wir den E-Mail-Dienst <strong>Resend</strong> ein. Dabei können
            Ihre Daten (Name, E-Mail-Adresse, Anfrageinhalt) durch diesen
            Dienst verarbeitet werden, unter Umständen auch außerhalb der
            EU/des EWR. Wir achten darauf, dass hierfür geeignete Garantien
            (z.&nbsp;B. Standardvertragsklauseln) bestehen.
          </p>
          <p className="mt-3">
            Sobald die Website produktiv über Railway (Hosting) und Neon
            (Datenbank) läuft, werden zudem technisch notwendige
            Server-Logdaten (u.&nbsp;a. IP-Adresse, Zeitpunkt des Zugriffs)
            zur Sicherstellung des Betriebs und der Sicherheit verarbeitet
            (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">
            Cookies und Analyse-Tools
          </h2>
          <p>
            Aktuell setzt diese Website <strong>keine</strong> Analyse- oder
            Tracking-Cookies ein. Sobald Produktanalyse (PostHog, EU-Region)
            aktiviert wird, wird diese Datenschutzerklärung aktualisiert und
            vor Aktivierung nicht technisch notwendiger Cookies eine
            Einwilligung über ein Cookie-Banner eingeholt (§&nbsp;165
            TKG&nbsp;2021).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">Speicherdauer</h2>
          <p>
            Ihre Daten werden nur so lange gespeichert, wie es zur Bearbeitung
            Ihrer Anfrage erforderlich ist, danach gelöscht — sofern keine
            gesetzliche Aufbewahrungspflicht entgegensteht.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3">Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung,
            Einschränkung der Verarbeitung, Datenübertragbarkeit und
            Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten.
            Wenden Sie sich hierzu an die oben genannte E-Mail-Adresse.
          </p>
          <p className="mt-3">
            Sie haben zudem das Recht, sich bei der österreichischen
            Datenschutzbehörde zu beschweren:
            <br />
            Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,{" "}
            <a
              href="https://www.dsb.gv.at"
              className="text-brandred hover:text-brandredhover"
              target="_blank"
              rel="noopener noreferrer"
            >
              dsb.gv.at
            </a>
          </p>
        </section>
      </div>
    </div>
  )
}
