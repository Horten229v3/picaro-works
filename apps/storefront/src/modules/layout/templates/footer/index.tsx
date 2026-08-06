import LocalizedClientLink from "@modules/common/components/localized-client-link";

const FOOTER_LINKS = [
  { href: "/store", label: "Spare Parts" },
  { href: "/import-a-bike", label: "Import a Bike" },
  { href: "/registration-prep", label: "Registration Prep" },
  { href: "/workshop", label: "Workshop" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-ink w-full bg-ink text-paper">
      <div className="content-container flex flex-col gap-4.5 py-7 small:py-11">
        <div className="flex flex-col small:flex-row justify-between items-start small:items-center flex-wrap gap-5">
          <div className="flex flex-col gap-1.5">
            <div className="picaro-heading text-[17px]">Picaro Works</div>
            <div className="text-[13px] text-paper/70">
              Custom Garage · Vienna, Austria
            </div>
          </div>
          <div className="flex gap-5 flex-wrap text-xs uppercase tracking-wide font-bold">
            {FOOTER_LINKS.map((link) => (
              <LocalizedClientLink
                key={link.href}
                href={link.href}
                className="hover:text-brandred"
              >
                {link.label}
              </LocalizedClientLink>
            ))}
          </div>
          <div className="text-xs text-paper/70">
            © {new Date().getFullYear()} Picaro Works
          </div>
        </div>
        <div className="text-[11px] text-paper/50 border-t border-paper/20 pt-3.5 flex flex-wrap gap-x-4 gap-y-1">
          <LocalizedClientLink href="/impressum" className="hover:text-paper/80">
            Impressum
          </LocalizedClientLink>
          <LocalizedClientLink href="/datenschutz" className="hover:text-paper/80">
            Datenschutzerklärung
          </LocalizedClientLink>
        </div>
      </div>
    </footer>
  );
}
