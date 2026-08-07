/**
 * One-off fix for the spare parts catalog: the initial seed reused the same
 * handful of stock photos across multiple products (e.g. the same carburetor
 * shot for both a carb set and a fork seal kit). This updates each existing
 * product's thumbnail/image to a distinct photo that matches its category,
 * using the same handle -> filename mapping now in seed-example-parts.ts.
 *
 * Run with:  npx medusa exec ./src/scripts/update-part-images.ts
 */
import { MedusaContainer } from "@medusajs/framework"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { updateProductsWorkflow } from "@medusajs/medusa/core-flows"

const STOREFRONT_ORIGIN =
  process.env.STOREFRONT_URL?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/$/, "") ||
  "https://picaro-works.at"

const HANDLE_TO_IMAGE: Record<string, string> = {
  "cb750-carburetor-set": "carburetor-brass-01.jpg",
  "cb350-points-ignition-kit": "ignition-spark-plug-07.jpg",
  "z1-4-into-1-exhaust": "exhaust-system-06.jpg",
  "sr400-exhaust-downpipe": "exhaust-pipe-05.jpg",
  "xs650-stator-rewind": "stator-rotor-coil-08.jpg",
  "z400fx-seat-pan": "leather-seat-stitch-09.jpg",
  "kz900-fork-seals-bushings": "fork-suspension-10.jpg",
  "gs550-clutch-basket": "engine-parts-restoration-11.jpg",
  "gt380-expansion-chambers": "expansion-chambers-pair-15.jpg",
  "bonneville-t140-carb-rebuild-kit": "carburetor-vintage-02.jpg",
  "r100-cylinder-head-gasket-set": "engine-gasket-part-13.jpg",
}

function imageUrl(filename: string) {
  return `${STOREFRONT_ORIGIN}/example-parts/${filename}`
}

export default async function updatePartImages({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const handles = Object.keys(HANDLE_TO_IMAGE)

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
    filters: { handle: handles },
  })

  if (!products?.length) {
    logger.info("No matching spare-part products found — nothing to update.")
    return
  }

  for (const product of products as { id: string; handle: string }[]) {
    const filename = HANDLE_TO_IMAGE[product.handle]
    if (!filename) continue

    const url = imageUrl(filename)

    await updateProductsWorkflow(container).run({
      input: {
        selector: { id: product.id },
        update: {
          thumbnail: url,
          images: [{ url }],
        },
      },
    })

    logger.info(`Updated ${product.handle} -> ${filename}`)
  }

  logger.info(`Updated images for ${products.length} product(s).`)
}
