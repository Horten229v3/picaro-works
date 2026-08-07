import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ReserveButton from "@modules/products/components/reserve-button"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <div
      className="picaro-card bg-white flex flex-col h-full"
      data-testid="product-wrapper"
    >
      <LocalizedClientLink href={`/products/${product.handle}`}>
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="full"
          isFeatured={isFeatured}
          className="!rounded-none border-b-[3px] border-ink"
        />
      </LocalizedClientLink>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <LocalizedClientLink href={`/products/${product.handle}`}>
          <div
            className="picaro-heading text-sm leading-tight"
            data-testid="product-title"
          >
            {product.title}
          </div>
        </LocalizedClientLink>
        {typeof product.metadata?.fits === "string" && product.metadata.fits && (
          <p className="text-sm text-ink/70">Fits {product.metadata.fits}</p>
        )}
        <div className="flex-1" />
        {cheapestPrice && (
          <div className="font-display font-black text-[17px] text-brandred">
            <PreviewPrice price={cheapestPrice} />
          </div>
        )}
        <ReserveButton
          productName={product.title}
          price={cheapestPrice?.calculated_price}
          className="mt-2 w-full"
        />
      </div>
    </div>
  )
}
