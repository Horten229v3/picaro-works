import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SideMenu from "@modules/layout/components/side-menu"
import NavLinks from "@modules/layout/components/nav-links"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative mx-auto border-b-4 duration-200 bg-paper border-ink">
        <nav className="content-container txt-xsmall-plus text-ink flex items-center justify-between w-full py-2.5 gap-5 flex-wrap text-small-regular">
          <div className="flex items-center gap-x-4">
            <div className="flex items-center small:hidden">
              <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            </div>

            <LocalizedClientLink
              href="/"
              className="flex items-center"
              data-testid="nav-store-link"
            >
              <img
                src="/logo-badge.png"
                alt="Picaro Works"
                className="h-14 w-auto"
              />
            </LocalizedClientLink>
          </div>

          <NavLinks />

          <div className="hidden small:flex items-center gap-x-5">
            <LocalizedClientLink
              className="font-bold uppercase text-[13px] tracking-wide hover:text-brandred"
              href="/account"
              data-testid="nav-account-link"
            >
              Account
            </LocalizedClientLink>
          </div>
        </nav>
      </header>
    </div>
  )
}
