/**
 * Removes Medusa's seeded demo apparel products (T-Shirt, Sweatshirt, Shorts,
 * Sweatpants), their Shirts/Sweatshirts/Pants/Merch categories, and the shared
 * Size/Color product options — leftover from `create-medusa-app --seed`.
 *
 * Everything else the initial seed created — regions, sales channel, shipping
 * profile, publishable key — is left untouched.
 *
 * Run with:  npx medusa exec ./src/scripts/remove-demo-products.ts
 */
import { MedusaContainer } from "@medusajs/framework"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  deleteProductCategoriesWorkflow,
  deleteProductOptionsWorkflow,
  deleteProductsWorkflow,
} from "@medusajs/medusa/core-flows"

const DEMO_HANDLES = ["t-shirt", "sweatshirt", "shorts", "sweatpants"]
const DEMO_OPTION_TITLES = ["Size", "Color"]
const DEMO_CATEGORY_HANDLES = ["shirts", "sweatshirts", "pants", "merch"]

export default async function removeDemoProducts({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "handle", "title"],
    filters: { handle: DEMO_HANDLES },
  })

  if (products?.length) {
    for (const p of products) {
      logger.info(`Removing demo product: ${p.title} (${p.handle})`)
    }

    await deleteProductsWorkflow(container).run({
      input: { ids: products.map((p: { id: string }) => p.id) },
    })

    logger.info(`Removed ${products.length} Medusa demo product(s).`)
  } else {
    logger.info("No Medusa demo products found — nothing to remove.")
  }

  const { data: categories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name", "handle"],
    filters: { handle: DEMO_CATEGORY_HANDLES },
  })

  if (categories?.length) {
    for (const c of categories) {
      logger.info(`Removing demo category: ${c.name} (${c.handle})`)
    }

    await deleteProductCategoriesWorkflow(container).run({
      input: { ids: categories.map((c: { id: string }) => c.id) },
    })

    logger.info(`Removed ${categories.length} demo categor${categories.length === 1 ? "y" : "ies"}.`)
  } else {
    logger.info("No demo apparel categories found.")
  }

  // The apparel Size/Color options were created standalone in the initial seed
  // and are not deleted along with the products that used them.
  const { data: options } = await query.graph({
    entity: "product_option",
    fields: ["id", "title", "product_id"],
    filters: { title: DEMO_OPTION_TITLES },
  })

  const orphanOptions = (options || []).filter(
    (o) => !(o as { product_id?: string | null }).product_id
  )

  if (orphanOptions.length) {
    for (const o of orphanOptions) {
      logger.info(`Removing orphaned demo product option: ${o.title}`)
    }

    await deleteProductOptionsWorkflow(container).run({
      input: { ids: orphanOptions.map((o) => o.id) },
    })

    logger.info(`Removed ${orphanOptions.length} orphaned demo option(s).`)
  } else {
    logger.info("No orphaned demo product options found.")
  }
}
