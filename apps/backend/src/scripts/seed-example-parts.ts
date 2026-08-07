/**
 * Seeds the Spare Parts catalog from design-handover/v1 (11 placeholder SKUs).
 *
 * Photos are free-license Unsplash images in storefront `public/example-parts/`.
 * Titles, fitment, brands, and prices are invented placeholders for layout —
 * not photographs of parts Picaro Works actually holds. Replace before treating
 * this as real inventory.
 *
 * Run with:  npx medusa exec ./src/scripts/seed-example-parts.ts
 */
import { MedusaContainer } from "@medusajs/framework"
import {
  ContainerRegistrationKeys,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createProductCategoriesWorkflow,
  createProductsWorkflow,
} from "@medusajs/medusa/core-flows"

type ExamplePart = {
  title: string
  handle: string
  brand: string
  fits: string
  description: string
  image: string
  sku: string
  priceEur: number
}

/** Public origin for part photos served by the Next.js storefront. */
const STOREFRONT_ORIGIN =
  process.env.STOREFRONT_URL?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/$/, "") ||
  "https://picaro-works.at"

const BRANDS = [
  "Honda",
  "Yamaha",
  "Kawasaki",
  "Suzuki",
  "Triumph",
  "BMW",
] as const

const EXAMPLE_PARTS: ExamplePart[] = [
  {
    title: "CB750 Carburetor Set (Keihin)",
    handle: "cb750-carburetor-set",
    brand: "Honda",
    fits: "CB750 K0–K6",
    description:
      "Matched set of four Keihin carburettors off an early CB750. Bodies are clean with no stripped threads, slides move freely. Rebuilt with new gaskets, floats and needle valves before it ships.",
    image: "carburetor-brass-01.jpg",
    sku: "PW-CB750-CARB",
    priceEur: 480,
  },
  {
    title: "CB350 Points Ignition Kit",
    handle: "cb350-points-ignition-kit",
    brand: "Honda",
    fits: "CB350 / CB360",
    description:
      "Complete points ignition kit for the small Honda twins — condensers, points, and base plate. Straightforward roadside-to-running swap when the spark goes intermittent.",
    image: "ignition-spark-plug-07.jpg",
    sku: "PW-CB350-POINTS",
    priceEur: 95,
  },
  {
    title: "Z1 4-into-1 Exhaust System",
    handle: "z1-4-into-1-exhaust",
    brand: "Kawasaki",
    fits: "Z1 / Z900",
    description:
      "Four-into-one system for the big Kawasaki fours. Headers are straight, collector is clean, can has removable baffles. Louder than stock, lighter on the scale.",
    image: "exhaust-system-06.jpg",
    sku: "PW-Z1-EXHAUST",
    priceEur: 340,
  },
  {
    title: "SR400 Exhaust Downpipe",
    handle: "sr400-exhaust-downpipe",
    brand: "Yamaha",
    fits: "SR400 '78–'01",
    description:
      "Single downpipe for the SR400 single. Flange is true, no cracks at the welds. Pair with your preferred silencer.",
    image: "exhaust-pipe-05.jpg",
    sku: "PW-SR400-DOWNPIPE",
    priceEur: 140,
  },
  {
    title: "XS650 Stator Rewind",
    handle: "xs650-stator-rewind",
    brand: "Yamaha",
    fits: "XS650, all years",
    description:
      "Rewound stator for the XS650 — fresh windings, tested output. The usual fix when charging voltage starts drifting and the battery cooks itself.",
    image: "stator-rotor-coil-08.jpg",
    sku: "PW-XS650-STATOR",
    priceEur: 210,
  },
  {
    title: "Z400FX Seat Pan (Reproduction)",
    handle: "z400fx-seat-pan",
    brand: "Kawasaki",
    fits: "Z400FX",
    description:
      "Reproduction seat pan for the Z400FX. Mounts line up with the stock brackets; cover not included — bring your own foam and vinyl.",
    image: "leather-seat-stitch-09.jpg",
    sku: "PW-Z400FX-SEAT",
    priceEur: 165,
  },
  {
    title: "KZ900 Fork Seals & Bushings",
    handle: "kz900-fork-seals-bushings",
    brand: "Kawasaki",
    fits: "KZ900 / KZ1000",
    description:
      "Seal and bushing kit for the big Kawasaki fork tubes. Enough for both legs. The cheap way to stop the oily sock look on the lower tubes.",
    image: "fork-suspension-10.jpg",
    sku: "PW-KZ900-FORK",
    priceEur: 60,
  },
  {
    title: "GS550 Clutch Basket",
    handle: "gs550-clutch-basket",
    brand: "Suzuki",
    fits: "GS550 / GS650",
    description:
      "Clutch basket off a GS550/650. Dogs are unworn, basket fingers are straight. Ready to take a fresh plate pack.",
    image: "engine-parts-restoration-11.jpg",
    sku: "PW-GS550-CLUTCH",
    priceEur: 190,
  },
  {
    title: "GT380 Expansion Chambers (Pair)",
    handle: "gt380-expansion-chambers",
    brand: "Suzuki",
    fits: "GT380",
    description:
      "Pair of expansion chambers for the GT380 triple. Correct bends, solid welds, surface rust only. These change the whole character of the bike.",
    image: "expansion-chambers-pair-15.jpg",
    sku: "PW-GT380-CHAMBERS",
    priceEur: 520,
  },
  {
    title: "Bonneville T140 Carb Rebuild Kit",
    handle: "bonneville-t140-carb-rebuild-kit",
    brand: "Triumph",
    fits: "T140, 750cc",
    description:
      "Full rebuild kit for the T140 Amals — gaskets, needles, jets, float valves. Enough for both carbs on a twin.",
    image: "carburetor-vintage-02.jpg",
    sku: "PW-T140-CARB-KIT",
    priceEur: 110,
  },
  {
    title: "R100 Cylinder Head Gasket Set",
    handle: "r100-cylinder-head-gasket-set",
    brand: "BMW",
    fits: "R100 / R80 airheads",
    description:
      "Head gasket set for the airhead boxers. Fresh paper and seals for a top-end reseal after a valve job or leak-down scare.",
    image: "engine-gasket-part-13.jpg",
    sku: "PW-R100-GASKET",
    priceEur: 75,
  },
]

function brandHandle(brand: string) {
  return brand.toLowerCase()
}

function imageUrl(filename: string) {
  return `${STOREFRONT_ORIGIN}/example-parts/${filename}`
}

export default async function seedExampleParts({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info(
    `Seeding spare parts catalog (images from ${STOREFRONT_ORIGIN}/example-parts/)...`
  )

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

  const { data: existingCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name", "handle"],
  })

  const categoriesByHandle = new Map<string, string>(
    (existingCategories || []).map((c: { id: string; handle: string }) => [
      c.handle,
      c.id,
    ])
  )

  const brandsToCreate = BRANDS.filter(
    (brand) => !categoriesByHandle.has(brandHandle(brand))
  )

  if (brandsToCreate.length) {
    const { result: created } = await createProductCategoriesWorkflow(
      container
    ).run({
      input: {
        product_categories: brandsToCreate.map((name) => ({
          name,
          handle: brandHandle(name),
          is_active: true,
          is_internal: false,
        })),
      },
    })

    for (const cat of created) {
      categoriesByHandle.set(cat.handle, cat.id)
      logger.info(`Created brand category: ${cat.name}`)
    }
  }

  const { data: existingProducts } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  })
  const existingHandles = new Set(
    (existingProducts || []).map((p: { handle: string }) => p.handle)
  )

  const toCreate = EXAMPLE_PARTS.filter((p) => !existingHandles.has(p.handle))

  if (!toCreate.length) {
    logger.info("Spare parts already exist — nothing to create.")
    return
  }

  await createProductsWorkflow(container).run({
    input: {
      products: toCreate.map((part) => {
        const categoryId = categoriesByHandle.get(brandHandle(part.brand))
        const url = imageUrl(part.image)

        return {
          title: part.title,
          handle: part.handle,
          description: part.description,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfileId,
          category_ids: categoryId ? [categoryId] : [],
          images: [{ url }],
          thumbnail: url,
          metadata: {
            brand: part.brand,
            fits: part.fits,
          },
          options: [{ title: "Condition", values: ["Used"] }],
          variants: [
            {
              title: "Used",
              sku: part.sku,
              manage_inventory: false,
              options: { Condition: "Used" },
              prices: [{ amount: part.priceEur, currency_code: "eur" }],
            },
          ],
          sales_channels: [{ id: salesChannelId }],
        }
      }),
    },
  })

  logger.info(`Created ${toCreate.length} spare-part product(s).`)
}
