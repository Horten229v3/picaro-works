import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import { OptionValueIds } from "@lib/util/product-option-filters"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import StoreToolbar from "@modules/store/components/store-toolbar"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import SparePartsRequestForm from "@modules/store/components/spare-parts-request-form"

import PaginatedProducts from "./paginated-products"

const BRAND_HANDLES = new Set([
  "honda",
  "yamaha",
  "kawasaki",
  "suzuki",
  "triumph",
  "bmw",
])

const StoreTemplate = async ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
  brand,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
  brand?: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"
  const brandHandle = brand?.toLowerCase()

  let categoryId: string | undefined
  if (brandHandle && brandHandle !== "all" && BRAND_HANDLES.has(brandHandle)) {
    const categories = await listCategories({ limit: 50 })
    categoryId = categories?.find(
      (c) => c.handle?.toLowerCase() === brandHandle
    )?.id
  }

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
          A running sample of what we&apos;ve sourced before — mostly Japanese,
          some European. Reserve what&apos;s in stock, or if it&apos;s not
          listed, tell us below — that&apos;s usually how it starts anyway.
        </p>
      </div>

      <div
        className="content-container pb-6"
        data-testid="category-container"
      >
        <Suspense fallback={null}>
          <StoreToolbar sortBy={sort} />
        </Suspense>
      </div>

      <div className="content-container pb-[60px]">
        <Suspense fallback={<SkeletonProductGrid />}>
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            countryCode={countryCode}
            optionValueIds={optionValueIds}
            categoryId={categoryId}
          />
        </Suspense>
      </div>

      <div className="max-w-[820px] mx-auto px-4 xsmall:px-7 pt-12 small:pt-16 pb-16 small:pb-28">
        <SparePartsRequestForm />
      </div>
    </>
  )
}

export default StoreTemplate
