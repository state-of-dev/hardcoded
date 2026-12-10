"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion"

const steps = [
  "01 · CONTACTO",
  "02 · ANTICIPO",
  "03 · MATERIALES",
  "04 · DESARROLLO",
  "05 · AJUSTES",
  "06 · PUBLICACIÓN",
]

export function About() {
  const containerRef = useRef<HTMLElement>(null)
  const artRef = useRef<SVGSVGElement>(null)
  const artVisible = useInView(artRef)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"])
  const reduced = useReducedMotion()
  const twist = useTransform(scrollYProgress, [0, 1], [-42, 64])

  return (
    <section id="proceso" ref={containerRef} className="relative overflow-hidden py-32 md:py-0">
      <div className="grid items-center px-8 py-16 md:grid-cols-[1fr_minmax(15rem,30%)] md:gap-12 md:px-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="studio-kicker mb-4 font-mono text-xs tracking-[0.3em] text-muted-foreground">PROCESO CLARO</p>
        <h2 className="max-w-6xl font-sans text-3xl font-light italic md:text-5xl">
          Siete días hábiles a partir de recibir el <span className="text-[#2563eb]">anticipo</span> y todos tus{" "}
          <span className="text-[#2563eb]">materiales completos</span>.
        </h2>
        <p className="mt-7 max-w-3xl font-mono text-sm leading-7 text-muted-foreground">
          Tú entregas textos, logo, fotografías y datos de contacto. Nosotros organizamos la información, desarrollamos
          la página, aplicamos una ronda de ajustes y publicamos.
        </p>
      </motion.div>
      <svg ref={artRef} aria-hidden="true" viewBox="0 0 300 210" data-running={artVisible && !reduced || undefined} className="process-orbit mx-auto mt-6 h-32 w-full md:mt-0 md:h-auto">
        <defs>
          <linearGradient id="process-light">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".55" stopColor="white" stopOpacity=".3" />
            <stop offset=".74" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="process-sweep" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200">
            <g transform="rotate(-25)">
              <rect className="process-beam" x="-150" y="-130" width="48" height="260" fill="url(#process-light)" />
            </g>
          </mask>
          <g id="process-filaments">
            {Array.from({ length: 24 }, (_, i) => (
              <ellipse key={i} cx="26" cy="0" rx="61" ry="22" transform={`rotate(${i * 15})`} opacity={i % 4 === 0 ? 1 : .65} />
            ))}
          </g>
        </defs>
        <g fill="none" stroke="#48556e" strokeWidth=".7">
          <path d="M8 18V8h10m264 0h10v10M8 192v10h10m264 0h10v-10" />
          <path d="M8 105h284M150 8v194" strokeDasharray="2 6" />
        </g>
        <g transform="translate(150 105)">
          <motion.g style={{ rotate: reduced ? 0 : twist, transformOrigin: "0px 0px", transformBox: "view-box" }} fill="none" strokeWidth=".9">
            <g className="process-spin">
              <use href="#process-filaments" stroke="#85a9ff" />
              <use href="#process-filaments" mask="url(#process-sweep)" stroke="#e0f5ff" strokeWidth="2.3" />
            </g>
          </motion.g>
        </g>
      </svg>
      </div>

      <div aria-hidden="true" className={`relative ${reduced ? "hidden" : "flex"} h-20 items-center overflow-hidden`}>
        <motion.div style={{ x }} className="flex whitespace-nowrap px-8 md:px-12">
          {steps.map((step, index) => (
            <p
              key={step}
              className="mr-16 font-sans text-4xl font-light tracking-tight text-white/90 md:mr-24 md:text-6xl lg:text-7xl"
              style={{
                WebkitTextStroke: index % 2 === 0 ? "none" : "1px rgba(255,255,255,0.3)",
                color: index % 2 === 0 ? "inherit" : "transparent",
              }}
            >
              {step}
            </p>
          ))}
        </motion.div>
      </div>

      <div className="studio-sequencer mx-8 mt-12 md:mx-12">
        <div className="studio-ruler" aria-hidden="true"><motion.i style={{ scaleX: reduced ? 1 : scrollYProgress }} /></div>
        <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
      </div>
    </section>
  )
}
