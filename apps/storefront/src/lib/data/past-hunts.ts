export type PastHunt = {
  name: string
  tag: string
  story: string
  image?: string
}

export const pastHunts: PastHunt[] = [
  {
    name: "Honda CB750 Four (K2)",
    tag: "Imported from Japan · 2024",
    story:
      "Sourced from a Nagoya collector, four-owner history, matching numbers.",
    image: "/example-bikes/honda-cb750-01.jpg",
  },
  {
    name: "Triumph Bonneville T140",
    tag: "Sourced in the UK · 2023",
    story: "Barn find near Coventry, tracked down through an old parts contact.",
    image: "/example-bikes/triumph-bonneville-t140-04.jpg",
  },
  {
    name: "Yamaha SR400",
    tag: "Imported from Japan · 2023",
    story: "Low-mile garage find outside Osaka, exactly the patina he wanted.",
    image: "/example-bikes/yamaha-sr400-02.jpg",
  },
  {
    name: "BMW R75/5",
    tag: "Sourced in Germany · 2025",
    story:
      "Munich collector selling down — one call led to another until we found this one.",
    image: "/example-bikes/bmw-r75-5-05.jpg",
  },
  {
    name: "Kawasaki Z400FX",
    tag: "Imported from Japan · 2024",
    story:
      "Rare in this condition — tracked down through a Kyoto parts dealer's network.",
    image: "/example-bikes/kawasaki-z400fx-06.jpg",
  },
  {
    name: "Moto Guzzi V7 Sport",
    tag: "Sourced in Italy · 2022",
    story: "Two-year search before the right example surfaced near Mandello.",
    image: "/example-bikes/moto-guzzi-v7-03.jpg",
  },
]
