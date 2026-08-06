import { Suspense } from "react"

import { OptionValueIds } from "@lib/util/product-option-filters"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import SparePartsRequestForm from "@modules/store/components/spare-parts-request-form"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <>
      <div className="content-container pt-12 small:pt-[70px] pb-8">
        <div className="text-brandred font-bold uppercase tracking-[0.12em] text-xs">
          Spare Parts
        </div>
        <h1 className="picaro-heading text-[28px] xsmall:text-[34px] small:text-[48px] mt-3.5 max-w-3xl">
          Hard-to-find parts for classic motorcycles.
        </h1>
        <p className="text-[16px] small:text-lg leading-relaxed max-w-2xl text-ink/80 mt-5">
          A running sample of what we've sourced before — mostly Japanese,
          some European. Reserve what's in stock, or if it's not listed,
          tell us below — that's usually how it starts anyway.
        </p>
      </div>

      <div
        className="flex flex-col small:flex-row small:items-start content-container pb-[60px]"
        data-testid="category-container"
      >
        <RefinementList sortBy={sort} />
        <div className="w-full">
          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
              optionValueIds={optionValueIds}
            />
          </Suspense>
        </div>
      </div>

      <div className="max-w-[820px] mx-auto px-4 xsmall:px-7 pt-12 small:pt-16 pb-16 small:pb-28">
        <SparePartsRequestForm />
      </div>
    </>
  )
}

export default StoreTemplate
