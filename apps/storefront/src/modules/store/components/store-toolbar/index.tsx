"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

import BrandFilterChips from "@modules/store/components/brand-filter-chips"
import SortProducts, {
  SortOptions,
} from "@modules/store/components/refinement-list/sort-products"

type StoreToolbarProps = {
  sortBy: SortOptions
}

const StoreToolbar = ({ sortBy }: StoreToolbarProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const setQueryParams = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set(name, value)
      params.delete("page")
      const query = params.toString()
      router.push(query ? `${pathname}?${query}` : pathname)
    },
    [pathname, router, searchParams]
  )

  return (
    <div className="flex flex-col gap-5">
      <BrandFilterChips />
      <div className="max-w-xs">
        <SortProducts sortBy={sortBy} setQueryParams={setQueryParams} />
      </div>
    </div>
  )
}

export default StoreToolbar
