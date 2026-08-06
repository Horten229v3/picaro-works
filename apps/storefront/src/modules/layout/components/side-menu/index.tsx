"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Fragment } from "react"
import { usePathname } from "next/navigation"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"

const SideMenuItems = {
  Home: "/",
  "Spare Parts": "/store",
  "Import a Bike": "/import-a-bike",
  "Registration Prep": "/registration-prep",
  Workshop: "/workshop",
  Contact: "/contact",
  Account: "/account",
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()
  const pathname = usePathname()
  const withoutCountry = "/" + pathname.split("/").slice(2).join("/")

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-full flex items-center border-[3px] border-ink px-3.5 py-2 picaro-heading text-[13px] tracking-wide focus:outline-none hover:bg-ink hover:text-paper transition-colors"
                >
                  Menu
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-ink/70 pointer-events-auto"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0 -translate-x-4"
                enterTo="opacity-100 translate-x-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-x-0"
                leaveTo="opacity-0 -translate-x-4"
              >
                <PopoverPanel className="flex flex-col fixed top-0 left-0 bottom-0 w-[min(360px,92vw)] z-[51] border-r-4 border-ink">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-paper justify-between p-6 overflow-y-auto"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-7">
                        <span className="picaro-heading text-sm">Menu</span>
                        <button
                          data-testid="close-menu-button"
                          onClick={close}
                          className="text-ink"
                          aria-label="Close menu"
                        >
                          <XMark />
                        </button>
                      </div>
                      <ul className="flex flex-col gap-5 items-start">
                        {Object.entries(SideMenuItems).map(([name, href]) => {
                          const isActive =
                            href === "/"
                              ? withoutCountry === "/" || withoutCountry === "//"
                              : withoutCountry.startsWith(href)

                          return (
                            <li key={name}>
                              <LocalizedClientLink
                                href={href}
                                className={`picaro-heading text-[22px] leading-tight pb-1 border-b-[3px] ${
                                  isActive
                                    ? "border-brandred"
                                    : "border-transparent"
                                }`}
                                onClick={close}
                                data-testid={`${name.toLowerCase()}-link`}
                              >
                                {name}
                              </LocalizedClientLink>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-y-5 mt-10 text-ink w-full">
                      {!!locales?.length && (
                        <div
                          className="w-full"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                        </div>
                      )}
                      <div
                        className="w-full"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                      </div>
                      <p className="text-xs text-ink/60 uppercase tracking-wide">
                        © {new Date().getFullYear()} Picaro Works
                      </p>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
