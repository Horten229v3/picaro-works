"use client"

import { usePathname } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/store", label: "Spare Parts" },
  { href: "/import-a-bike", label: "Import a Bike" },
  { href: "/registration-prep", label: "Registration Prep" },
  { href: "/workshop", label: "Workshop" },
  { href: "/contact", label: "Contact" },
]

export default function NavLinks() {
  const pathname = usePathname()

  return (
    <div className="hidden small:flex items-center gap-x-7">
      {LINKS.map((link) => {
        const withoutCountry = "/" + pathname.split("/").slice(2).join("/")
        const isActive =
          link.href === "/"
            ? withoutCountry === "/" || withoutCountry === "//"
            : withoutCountry.startsWith(link.href)

        return (
          <LocalizedClientLink
            key={link.href}
            href={link.href}
            className={`picaro-heading text-[13px] pb-1 border-b-[3px] ${
              isActive
                ? "border-brandred"
                : "border-transparent hover:border-ink/30"
            }`}
          >
            {link.label}
          </LocalizedClientLink>
        )
      })}
    </div>
  )
}
