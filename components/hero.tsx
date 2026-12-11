"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "framer-motion"
import { product } from "@/lib/site-config"
const SentientSphere = dynamic(() => import("./sentient-sphere").then((mod) => mod.SentientSphere), { ssr: false })

const scrollToContact = () => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const [showIntro, setShowIntro] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)
  const [sequencePlayed, setSequencePlayed] = useState(false)
  const exiting = sceneReady && sequencePlayed
  const reveal = useCallback(() => setSceneReady(true), [])
  useEffect(() => {
    const timeout = window.setTimeout(() => setShowIntro(false), 2400)
    return () => window.clearTimeout(timeout)
  }, [])
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <section id="inicio" ref={containerRef} className="relative min-h-svh w-full overflow-hidden bg-[#050505]">
      <h1 className="sr-only">Landing Express, landing profesional por {product.priceLabel}</h1>

      <div className="absolute inset-0">
        <SentientSphere onReady={reveal} />
      </div>
      {showIntro && (
        <div aria-hidden="true" className="hc-hero-intro" data-ready={exiting || undefined}
          onTransitionEnd={event => {
            if (event.target === event.currentTarget && exiting) setShowIntro(false)
          }}>
          <div className="hc-intro-mark">
            <svg viewBox="-20 -20 160 160" fill="none" className="hc-intro-lock"
              onAnimationEnd={event => {
                if (event.animationName === "hc-intro-lock") setSequencePlayed(true)
              }}>
              <g stroke="#708bb8" strokeWidth=".6" strokeDasharray="2 4">
                <path d="M-20 60h160M60-20v160" />
              </g>
              <circle cx="60" cy="60" r="68" stroke="#6388c8" strokeWidth="2.5" pathLength="100" strokeDasharray=".3 2.2" />
              <g stroke="#96aace" strokeWidth=".65" transform="rotate(-18 60 60)">
                <circle cx="60" cy="60" r="40" />
                {[12, 27, 36].map(rx => <ellipse key={rx} cx="60" cy="60" rx={rx} ry="40" />)}
                {[9, 21, 33].map(ry => <ellipse key={ry} cx="60" cy="60" rx="40" ry={ry} />)}
              </g>
              <circle className="hc-intro-orbit" cx="60" cy="60" r="47" stroke="#548aff" strokeWidth="2.4" pathLength="100" strokeDasharray="32 12 2 54" />
              <circle className="hc-intro-orbit hc-intro-counter" cx="60" cy="60" r="57" stroke="#c2d9ff" pathLength="100" strokeDasharray="13 5 2 30" />
            </svg>
            <span>HC® / STUDIO FEED</span>
          </div>
        </div>
      )}

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 flex min-h-svh flex-col justify-between px-6 py-20 md:px-12 md:py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden md:block"
        >
          <p className="mb-2 font-mono text-xs tracking-[0.3em] text-muted-foreground">DESARROLLO WEB</p>
          <h2 className="text-balance font-sans text-4xl font-light tracking-tight md:text-6xl lg:text-7xl">
            UNA PÁGINA
            <br />
            <span className="italic">PARA VENDER</span>
          </h2>
        </motion.div>

        <div
          className="relative z-20 flex flex-1 flex-col items-center justify-center gap-5 px-4 text-center md:absolute md:left-1/2 md:top-1/2 md:max-w-4xl md:-translate-x-1/2 md:-translate-y-1/2 md:gap-0"
        >
          <div className="w-full md:hidden">
            <div className="-mx-4 mb-3 overflow-hidden">
              <div className="flex w-max animate-marquee-left whitespace-nowrap font-mono text-xs tracking-[0.3em] text-muted-foreground [animation-duration:12s]">
                {[0, 1].map((copy) => (
                  <p key={copy} aria-hidden={copy === 1} className="pr-[0.6em]">
                    LANDING EXPRESS • LANDING EXPRESS • LANDING EXPRESS • LANDING EXPRESS •
                  </p>
                ))}
              </div>
            </div>
            <h2 className="text-balance font-sans text-3xl font-light tracking-tight">
              UNA PÁGINA
              <br />
              <span className="italic">PARA VENDER</span>
            </h2>
          </div>

          <p className="max-w-2xl text-sm font-light leading-relaxed text-white/80 md:mb-4 md:text-lg">
            Una landing profesional de hasta 7 secciones, responsive para móvil y escritorio, una ronda de ajustes y publicación del proyecto.
          </p>
          <p className="font-mono text-xs tracking-[0.18em] text-white/70 md:mb-8 md:text-sm">
            {product.priceLabel} con {product.taxLabel}. Entrega en {product.delivery}.
          </p>
          <div className="flex justify-center">
            <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full rounded-none border border-white/20 bg-transparent px-7 py-4 font-mono text-xs uppercase tracking-widest backdrop-blur-sm transition-colors duration-500 hover:bg-white hover:text-black md:w-auto md:px-9 md:text-sm"
            >
              Quiero mi Landing
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="hidden self-end text-right md:block"
        >
          <p className="mb-2 font-mono text-xs tracking-[0.3em] text-muted-foreground">PRECIO FINAL · IVA INCLUIDO</p>
          <h2 className="text-balance font-sans text-4xl font-light tracking-tight md:text-6xl lg:text-7xl">
            $6,800
            <br />
            <span className="italic">MXN</span>
          </h2>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Explora</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
