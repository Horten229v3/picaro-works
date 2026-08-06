/**
 * Removes Medusa's seeded demo apparel products (T-Shirt, Sweatshirt, Shorts,
 * Sweatpants) from the store, plus the shared Size/Color product options they
 * were built on — those are standalone records that survive product deletion
 * and would otherwise keep showing up as empty apparel filters in the Spare
 * Parts sidebar.
 *
 * These came from `create-medusa-app --seed` and have nothing to do with Picaro
 * Works. Everything else the initial seed created — regions, sales channel,
 * shipping profile, publishable key — is left untouched, since the store still
 * depends on it.
 *
 * Run with:  npx medusa exec ./src/scripts/remove-demo-products.ts
 */
import { MedusaContainer } from "@medusajs/framework"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  deleteProductsWorkflow,
  deleteProductOptionsWorkflow,
} from "@medusajs/medusa/core-flows"

const DEMO_HANDLES = ["t-shirt", "sweatshirt", "shorts", "sweatpants"]
const DEMO_OPTION_TITLES = ["Size", "Color"]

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

  // The apparel Size/Color options were created standalone in the initial seed
  // and are not deleted along with the products that used them.
  const { data: options } = await query.graph({
    entity: "product_option",
    fields: ["id", "title", "product_id"],
    filters: { title: DEMO_OPTION_TITLES },
  })

  const orphanOptions = (options || []).filter(
    (o: { product_id: string | null }) => !o.product_id
  )

  if (orphanOptions.length) {
    for (const o of orphanOptions) {
      logger.info(`Removing orphaned demo product option: ${o.title}`)
    }

    await deleteProductOptionsWorkflow(container).run({
      input: { ids: orphanOptions.map((o: { id: string }) => o.id) },
    })

    logger.info(`Removed ${orphanOptions.length} orphaned demo option(s).`)
  } else {
    logger.info("No orphaned demo product options found.")
  }
}
