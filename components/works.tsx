"use client"

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"
import { product } from "@/lib/site-config"

const included = [
  "Una página de hasta 7 secciones",
  "Diseño responsive para celular y escritorio",
  "CTA al WhatsApp de tu negocio",
  "Una ronda consolidada de ajustes",
  "Entrega en 7 días hábiles",
]

const extras = [
  "Secciones adicionales",
  // "Integraciones con servicios externos",
]

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
}

function StudioMonitor({ progress }: { progress: MotionValue<number> }) {
  const reduced = useReducedMotion()
  const turn = useTransform(progress, [0, .5, 1], [-9, 4, 0])
  const tilt = useTransform(progress, [0, .5, 1], [24, -9, 0])
  const reveal = useTransform(progress, [.12, .58], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"])
  const seal = useTransform(progress, [.55, .74], [0, 1])
  const slide = useTransform(progress, [.55, .74], [36, 0])
  return (
    <div className="hc-monitor" aria-hidden="true">
      <div className="studio-feed-bar"><span>HC® / SIGNAL</span><span><i /> STUDIO FEED</span></div>
      <div className="hc-monitor-screen">
        <motion.div className="hc-monitor-plate" style={{ rotate: reduced ? 0 : turn, rotateY: reduced ? 0 : tilt }}>
          <div className="hc-monitor-chrome"><span>■ ■ □</span> NORTE / WEB</div>
          <div className="hc-monitor-view">
            <div className="studio-drawing-grid"><i /><i /><i /><i /></div>
            <motion.div className="absolute inset-0" style={{ clipPath: reduced ? undefined : reveal }}>
              <Image src="/norte-arquitectos-web.png" sizes="(min-width: 768px) 350px, 75vw" fill alt="" className="object-cover object-top" />
            </motion.div>
          </div>
        </motion.div>
        <motion.span className="hc-monitor-seal" style={{ opacity: reduced ? 1 : seal, x: reduced ? 0 : slide, rotate: -8 }}>
          PUBLICADA ↗
        </motion.span>
      </div>
      <div className="studio-feed-track"><motion.i style={{ scaleX: reduced ? 1 : progress }} /></div>
    </div>
  )
}

export function Works() {
  const sequence = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sequence, offset: ["start center", "end 75%"] })
  return (
    <section id="incluye" className="relative px-8 py-24 md:px-12 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <p className="studio-kicker mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">UN SOLO PRODUCTO</p>
        <h2 className="font-sans text-3xl font-light italic md:text-5xl">
          Todo lo necesario para <span className="text-[#2563eb]">presentar y vender.</span>
        </h2>
      </motion.div>

      <div ref={sequence} className="hc-offer-sequence">
        <StudioMonitor progress={scrollYProgress} />
        <div className="grid gap-12 border-l border-white/15 py-6 pl-5 md:gap-16 md:py-12 md:pl-10">
          <div className="flex flex-col">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#2563eb]">LANDING EXPRESS</p>
            <h3 className="font-sans text-4xl font-light tracking-tight text-white md:text-6xl">{product.priceLabel}</h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {product.taxLabel}
            </p>
            <div className="mt-8 border-t border-white/10 pt-7">
              <p className="font-mono text-sm text-white">50% de anticipo para iniciar</p>
              <p className="mt-1 font-mono text-2xl text-[#2563eb]">{product.depositLabel}</p>
            </div>
            <button
              onClick={scrollToContact}
              className="mt-10 rounded-none border border-[#1d4ed8] bg-[#1d4ed8] px-8 py-4 font-mono text-sm uppercase tracking-widest transition-colors hover:border-[#1e40af] hover:bg-[#1e40af]"
            >
              Iniciar proyecto
            </button>
          </div>

          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-wider text-white">Incluye</p>
            <div className="space-y-3">
              {included.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                  <p className="font-mono text-sm leading-6 text-muted-foreground">{feature}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-7">
              <p className="mb-4 font-mono text-xs uppercase tracking-wider text-white">Se cotiza por separado</p>
              <p className="font-mono text-sm leading-7 text-muted-foreground">{extras.join(" · ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
