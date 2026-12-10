"use client"

import Image from "next/image"
import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import "./studio-showcase.css"

const studies = ["JavaScript", "CSS", "Motion"] as const
const captions = [
  ["Rotar con código", "Three.js en vivo"],
  ["Layout flexible", "De escritorio a móvil"],
  ["Ritmo de transición", "Una tarjeta en acción"],
]
const codeSamples = ["mesh.rotation.y += dt", "flex-wrap: wrap", "cubic-bezier(.4,0,.25,1)"]

function Geometry({ result }: { result: boolean }) {
  return (
    <div className="studio-orb" data-orb={result || undefined}>
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">
        <g transform="rotate(-22 50 50)">
          <circle cx="50" cy="50" r="37" />
          {[12, 26, 34].map(rx => <ellipse key={rx} cx="50" cy="50" rx={rx} ry="37" />)}
          {[-20, 0, 20].map(y => <ellipse key={y} cx="50" cy={50 + y} rx={y ? 31 : 37} ry="7" />)}
        </g>
      </svg>
    </div>
  )
}

function Study({ index, result }: { index: number; result: boolean }) {
  return (
    <div className="studio-study">
      <div className="studio-index"><span>0{index + 1} / {studies[index]}</span><i /></div>
      <div className="studio-stage">
        {!result && <code className="studio-source">{codeSamples[index]}</code>}
        {index === 0 && <Geometry result={result} />}
        {index === 1 && (
          <div className="studio-browser">
            <div className="studio-chrome"><b /><b /><b /></div>
            {result ? (
              <div className="studio-screen">
                <Image src="/estrategia-fiscal.png" alt="" fill sizes="160px" loading="lazy" />
                <Image className="studio-phone" src="/estrategia-fiscal-mobile.png" alt="" fill sizes="128px" loading="lazy" />
              </div>
            ) : <div className="studio-layout"><i /><i /><i /></div>}
          </div>
        )}
        {index === 2 && (result ? (
          <div className="studio-reveal">
            <Image src="/norte-arquitectos-web.png" alt="" fill sizes="160px" />
          </div>
        ) : (
          <svg className="studio-curve" viewBox="0 0 110 78" fill="none">
            <path d="M8 8V68H104" stroke="#536072" strokeDasharray="2 4" />
            <path d="M8 68 C48 68 38 10 102 10" stroke="#6494ff" strokeWidth="2" />
            <circle className="studio-dot" r="4" fill="white" />
          </svg>
        ))}
      </div>
      <div className="studio-caption"><span>{captions[index][Number(result)]}</span><span>↗</span></div>
    </div>
  )
}

function Rail({ result, control }: { result: boolean; control?: ReactNode }) {
  return (
    <aside className={`studio-rail ${result ? "studio-right" : "studio-left"}`}>
      <div className="studio-sticky">
        <div className="studio-label">{result ? "B / Resultado" : "A / Construcción"}</div>
        <div className="studio-window" aria-hidden="true">
          <div className="studio-belt">
            {[0, 1].map(copy => (
              <div className="studio-sequence" key={copy}>
                {studies.map((name, index) => <Study key={name} index={index} result={result} />)}
              </div>
            ))}
          </div>
        </div>
        {control}
      </div>
    </aside>
  )
}

export function StudioShowcase({ works, gallery }: { works: ReactNode; gallery: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(1)
  const [paused, setPaused] = useState(false)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    const section = root.current
    if (!section) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const wide = matchMedia("(min-width: 1440px)")
    let visible = false
    const sync = () => setRunning(visible && !document.hidden && !motion.matches && !paused)
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const observeLayout = () => {
      observer.disconnect()
      visible = false
      sync()
      observer.observe(wide.matches ? section : section.querySelector(".studio-mobile")!)
    }
    observeLayout()
    wide.addEventListener("change", observeLayout)
    motion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      wide.removeEventListener("change", observeLayout)
      motion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [paused])

  useEffect(() => {
    const section = root.current
    if (!running || !section) return
    let dispose: (() => void) | undefined
    let cancelled = false
    const wide = matchMedia("(min-width: 1440px)")
    function mount() {
      dispose?.()
      dispose = undefined
      if (!wide.matches && active !== 0) return
      const host = section!.querySelector<HTMLElement>(wide.matches ? ".studio-right .studio-window" : ".studio-mobile .studio-pair")!
      void import("./studio-renderer").then(({ renderStudio }) => {
        if (!cancelled && host.offsetWidth && !dispose) dispose = renderStudio(host)
      }).catch(() => { /* The wire illustration remains visible without WebGL. */ })
    }
    mount()
    wide.addEventListener("change", mount)
    return () => { cancelled = true; wide.removeEventListener("change", mount); dispose?.() }
  }, [running, active])

  const control = (
    <button type="button" className="studio-control" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={12} /> : <Pause size={12} />} Movimiento
      <span className="sr-only">{paused ? " en pausa" : " activo"}</span>
    </button>
  )
  return (
    <div ref={root} className="studio-showcase" data-running={running || undefined}>
      <Rail result={false} control={control} />
      {works}
      <section className="studio-mobile" aria-label="Laboratorio de desarrollo">
        <header><span className="studio-label">Hardcoded / Laboratorio</span>{control}</header>
        <div className="studio-tabs">
          {studies.map((name, index) => (
            <button type="button" key={name} aria-pressed={active === index} onClick={() => setActive(index)}>0{index + 1} · {name}</button>
          ))}
        </div>
        <div className="studio-pair">
          <div><div className="studio-label">A / Construcción</div><Study index={active} result={false} /></div>
          <div><div className="studio-label">B / Resultado</div><Study index={active} result /></div>
        </div>
      </section>
      {gallery}
      <Rail result />
    </div>
  )
}
