"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

const BRANDS = [
  "All",
  "Honda",
  "Yamaha",
  "Kawasaki",
  "Suzuki",
  "Triumph",
  "BMW",
] as const

type BrandFilterChipsProps = {
  "data-testid"?: string
}

const BrandFilterChips = ({
  "data-testid": dataTestId,
}: BrandFilterChipsProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const active = (searchParams.get("brand") || "all").toLowerCase()

  const setBrand = useCallback(
    (brand: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.delete("page")

      if (brand === "All") {
        params.delete("brand")
      } else {
        params.set("brand", brand.toLowerCase())
      }

      const query = params.toString()
      router.push(query ? `${pathname}?${query}` : pathname)
    },
    [pathname, router, searchParams]
  )

  return (
    <div
      className="flex flex-wrap gap-2"
      data-testid={dataTestId || "brand-filter-chips"}
      role="group"
      aria-label="Filter by motorcycle brand"
    >
      {BRANDS.map((brand) => {
        const isActive =
          brand === "All" ? active === "all" : active === brand.toLowerCase()

        return (
          <button
            key={brand}
            type="button"
            onClick={() => setBrand(brand)}
            aria-pressed={isActive}
            className={
              isActive
                ? "picaro-heading text-[12px] tracking-wide px-3.5 py-2 border-[3px] border-ink bg-ink text-paper"
                : "picaro-heading text-[12px] tracking-wide px-3.5 py-2 border-[3px] border-ink bg-paper text-ink hover:bg-ink hover:text-paper transition-colors"
            }
          >
            {brand}
          </button>
        )
      })}
    </div>
  )
}

export default BrandFilterChips
