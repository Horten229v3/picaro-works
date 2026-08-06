import { Metadata } from "next"

import ContactForm from "@modules/contact/components/contact-form"

export const metadata: Metadata = {
  title: "Contact — Picaro Works",
  description: "Get in touch with Picaro Works, Vienna.",
}

export default function ContactPage() {
  return (
    <div className="content-container py-12 small:py-[70px]">
      <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
        Get In Touch
      </div>
      <h1 className="picaro-heading text-[28px] xsmall:text-[34px] small:text-[48px] mt-3.5 mb-8 small:mb-10">
        Say servus.
      </h1>
      <div className="grid grid-cols-1 small:grid-cols-[1.1fr_0.9fr] gap-8 small:gap-14 items-start">
        <ContactForm />
        <div className="picaro-card bg-paperalt p-6 small:p-7 flex flex-col gap-5">
          <div>
            <div className="picaro-heading text-sm">Picaro Works</div>
            <div className="text-[15px] text-ink/80 mt-1">
              Eugene Borisenko
              <br />
              Gutenberggasse 23/7
              <br />
              1070 Wien, Österreich
            </div>
          </div>
          <div>
            <div className="picaro-heading text-sm">Contact</div>
            <div className="text-[15px] text-ink/80 mt-1">
              <a href="mailto:hey@picaro-works.at" className="text-brandred hover:text-brandredhover">
                hey@picaro-works.at
              </a>
              <br />
              +43 664 99200222
            </div>
          </div>
          <div>
            <div className="picaro-heading text-sm">Follow</div>
            <div className="text-[15px] text-ink/80 mt-1 flex gap-3.5">
              <a href="#" className="text-brandred hover:text-brandredhover">
                Instagram
              </a>
              <a href="#" className="text-brandred hover:text-brandredhover">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
