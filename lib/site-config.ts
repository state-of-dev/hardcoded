export const siteUrl = "https://hardcoded-studio.vercel.app/"

export const product = {
  name: "Landing Express",
  price: 6800,
  priceLabel: "$6,800 MXN",
  deposit: 3400,
  depositLabel: "$3,400 MXN",
  delivery: "7 días hábiles",
  sections: "hasta 7 secciones",
  taxLabel: "IVA incluido",
} as const

export const demos = [
  {
    title: "Cifra Consultores",
    category: "Landing para finanzas corporativas",
    href: process.env.NEXT_PUBLIC_FINANZAS_DEMO_URL ?? "",
    image: "/estrategia-fiscal-mobile.png",
    backdrop: "/estrategia-fiscal-mobile-blur.webp",
    position: "center top",
  },
  {
    title: "Norte Arquitectos",
    category: "Landing para inmobiliaria",
    href: process.env.NEXT_PUBLIC_NORTE_DEMO_URL ?? "",
    image: "/norte-arquitectos-web.png",
    backdrop: "/norte-arquitectos-web-blur.webp",
    position: "center",
  },
] as const
