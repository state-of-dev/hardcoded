"use client"

import { useEffect, useRef } from "react"
import { motion, scroll, useInView } from "framer-motion"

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
  const artRef = useRef<HTMLDivElement>(null)
  const artVisible = useInView(artRef)
  const trackRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (CSS.supports("view-timeline-name: --process") && CSS.supports("animation-timeline: --process")) return
    const section = containerRef.current
    const track = trackRef.current
    const line = lineRef.current
    if (!section || !track || !line) return

    const motionAllowed = matchMedia("(prefers-reduced-motion: no-preference)")
    let stop: (() => void) | undefined
    const sync = () => {
      stop?.()
      if (motionAllowed.matches) {
        stop = scroll((progress: number) => {
          track.style.transform = `translateX(${-70 * progress}%)`
          line.style.transform = `scaleX(${progress})`
        }, { target: section, offset: ["start end", "end start"] })
      } else {
        line.style.removeProperty("transform")
      }
    }
    sync()
    motionAllowed.addEventListener("change", sync)
    return () => {
      stop?.()
      motionAllowed.removeEventListener("change", sync)
    }
  }, [])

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
      <div ref={artRef} aria-hidden="true" data-running={artVisible || undefined} className="process-orbit relative mx-auto mt-6 h-32 w-full md:mt-0 md:aspect-[300/210] md:h-auto">
        <svg className="size-full" viewBox="0 0 300 210" fill="none" stroke="#48556e" strokeWidth=".7">
          <path d="M8 18V8h10m264 0h10v10M8 192v10h10m264 0h10v-10" />
          <path d="M8 105h284M150 8v194" strokeDasharray="2 6" />
        </svg>
        <div className="process-twist absolute inset-0">
          <div className="process-spin size-full">
            <svg className="size-full" viewBox="-150 -105 300 210" fill="none" strokeWidth=".9">
              {Array.from({ length: 24 }, (_, i) => (
                <ellipse key={i} cx="26" rx="61" ry="22" transform={`rotate(${i * 15})`}
                  stroke={i % 4 === 0 ? "#e0f5ff" : "#85a9ff"} opacity={i % 4 === 0 ? 1 : .65} />
              ))}
            </svg>
          </div>
        </div>
      </div>
      </div>

      <div aria-hidden="true" className="relative flex h-20 items-center overflow-hidden motion-reduce:hidden">
        <div ref={trackRef} className="process-track flex whitespace-nowrap px-8 md:px-12">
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
        </div>
      </div>

      <div className="studio-sequencer mx-8 mt-12 md:mx-12">
        <div className="studio-ruler" aria-hidden="true"><i ref={lineRef} /></div>
        <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
      </div>
    </section>
  )
}
