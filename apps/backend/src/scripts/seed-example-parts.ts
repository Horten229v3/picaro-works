/**
 * TEMPORARY LAYOUT-PREVIEW SEED — NOT REAL INVENTORY.
 *
 * Creates six example spare-part products so the Spare Parts cards can be
 * reviewed with real photos instead of the striped placeholders.
 *
 * The photos are free-license Unsplash images kept in
 * `design-handover/example-parts-photos/` (mirrored into the storefront's
 * `public/example-parts/`). They are generic motorcycle-part stock photos —
 * they are NOT photographs of parts Picaro Works actually holds, and the
 * titles, fitment, prices, and descriptions below are invented placeholders.
 *
 * Do not mistake any of this for real listing data. Replace every product and
 * every photo before this site goes anywhere near production.
 *
 * Run with:  npx medusa exec ./src/scripts/seed-example-parts.ts
 */
import { MedusaContainer } from "@medusajs/framework"
import {
  ContainerRegistrationKeys,
  ProductStatus,
} from "@medusajs/framework/utils"
import { createProductsWorkflow } from "@medusajs/medusa/core-flows"

type ExamplePart = {
  title: string
  handle: string
  description: string
  image: string
  sku: string
  priceEur: number
}

const EXAMPLE_PARTS: ExamplePart[] = [
  {
    title: "CB750 Carburetor Set (Keihin)",
    handle: "cb750-carburetor-set",
    description:
      "Matched set of four Keihin carburettors off an early CB750. Bodies are clean with no stripped threads, slides move freely. Rebuilt with new gaskets, floats and needle valves before it ships. Fits CB750 K0–K6.",
    image: "/example-parts/carburetor-brass-01.jpg",
    sku: "EXAMPLE-CB750-CARB",
    priceEur: 480,
  },
  {
    title: "Vintage Amal Carburettor Body",
    handle: "vintage-amal-carburettor-body",
    description:
      "Cast alloy Amal body with the original bellmouth intact, pulled from a running machine. Some honest patina on the outside, bore is unworn. Suits pre-unit British singles and twins.",
    image: "/example-parts/carburetor-vintage-02.jpg",
    sku: "EXAMPLE-AMAL-BODY",
    priceEur: 265,
  },
  {
    title: "Mikuni VM-Series Carburettor, Serviced",
    handle: "mikuni-vm-carburettor-serviced",
    description:
      "Single Mikuni VM slide carb, stripped, ultrasonically cleaned and reassembled with a fresh jet kit. Throttle action is smooth, float bowl seals renewed. A straightforward swap for most Japanese singles.",
    image: "/example-parts/carburetor-in-hand-03.jpg",
    sku: "EXAMPLE-MIKUNI-VM",
    priceEur: 190,
  },
  {
    title: "Velocity Stack & Mesh Filter",
    handle: "velocity-stack-mesh-filter",
    description:
      "Polished alloy intake horn with a fitted mesh screen — the usual pairing when you drop the airbox and want something that still keeps grit out. Clamps to standard 32–36mm intakes.",
    image: "/example-parts/air-intake-horn-04.jpg",
    sku: "EXAMPLE-VELOCITY-STACK",
    priceEur: 85,
  },
  {
    title: "Twin Slip-On Silencers (Pair)",
    handle: "twin-slip-on-silencers",
    description:
      "Pair of slip-on cans with carbon end caps and a stainless mid-section. Baffles are removable. Marks on the heat shields from fitment, nothing structural.",
    image: "/example-parts/exhaust-pipe-05.jpg",
    sku: "EXAMPLE-TWIN-SLIPONS",
    priceEur: 540,
  },
  {
    title: "Titanium Slip-On Muffler",
    handle: "titanium-slip-on-muffler",
    description:
      "Single titanium slip-on, carbon tip, factory bracket included. Weighs a fraction of the stock unit and picks up a noticeably harder note above half throttle. Clamp diameter 60mm.",
    image: "/example-parts/exhaust-system-06.jpg",
    sku: "EXAMPLE-TI-MUFFLER",
    priceEur: 620,
  },
]

export default async function seedExampleParts({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("Seeding EXAMPLE spare parts (layout preview only)...")

  const { data: salesChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id", "name"],
  })

  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id", "name"],
  })

  if (!salesChannels?.length || !shippingProfiles?.length) {
    logger.error(
      "No sales channel or shipping profile found — run the initial data seed first."
    )
    return
  }

  const salesChannelId = salesChannels[0].id
  const shippingProfileId = shippingProfiles[0].id

  const { data: existing } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  })
  const existingHandles = new Set(existing?.map((p: { handle: string }) => p.handle))

  const toCreate = EXAMPLE_PARTS.filter((p) => !existingHandles.has(p.handle))

  if (!toCreate.length) {
    logger.info("Example parts already exist — nothing to create.")
    return
  }

  await createProductsWorkflow(container).run({
    input: {
      products: toCreate.map((part) => ({
        title: part.title,
        handle: part.handle,
        description: part.description,
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfileId,
        images: [{ url: part.image }],
        thumbnail: part.image,
        options: [{ title: "Type", values: ["Standard"] }],
        variants: [
          {
            title: "Standard",
            sku: part.sku,
            manage_inventory: false,
            options: { Type: "Standard" },
            prices: [{ amount: part.priceEur, currency_code: "eur" }],
          },
        ],
        sales_channels: [{ id: salesChannelId }],
      })),
    },
  })

  logger.info(`Created ${toCreate.length} example spare-part products.`)
}
