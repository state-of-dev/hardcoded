"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { demos } from "@/lib/site-config"

function DemoCard({ demo, index }: { demo: (typeof demos)[number]; index: number }) {
  const frame = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center 75%"] })
  // Slide the mask and counter-slide the drawing so only the reveal edge moves.
  const maskX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  const drawingX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"])
  const content = (
    <div ref={frame} className="relative h-[430px] w-full overflow-hidden md:h-[550px]">
      <Image
        src={demo.backdrop}
        alt=""
        fill
        unoptimized
        className="scale-110 object-cover opacity-70"
      />
      <Image
        src={demo.image}
        alt=""
        fill
        sizes={index === 0 ? "(min-width: 768px) 30vw, 100vw" : "(min-width: 768px) 65vw, 100vw"}
        className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        style={{ objectPosition: demo.position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/10" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform motion-reduce:hidden"
        style={{ x: maskX }}
      >
        <motion.div className={`studio-demo-blueprint studio-plan-${index} will-change-transform`} style={{ x: drawingX }}>
          <div className="studio-drawing">
            <div className="studio-drawing-nav"><i /><i /><i /></div>
            <div className="studio-drawing-grid"><i /><i /><i /><i /></div>
          </div>
        </motion.div>
      </motion.div>
      <span className="studio-channel" aria-hidden="true">CH / 0{index + 1}</span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 md:p-8">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">{demo.category}</p>
          <h3 className="font-sans text-3xl font-light text-white md:text-4xl">{demo.title}</h3>
          {!demo.href && <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">URL pendiente</p>}
        </div>
        <ArrowUpRight className="h-7 w-7 text-white/70 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </div>
  )

  return demo.href ? (
    <a href={demo.href} target="_blank" rel="noopener noreferrer" className="group block h-full" aria-label={`Ver ${demo.title}`}>
      {content}
    </a>
  ) : (
    <div className="group h-full" aria-disabled="true">
      {content}
    </div>
  )
}

export function CityGallery() {
  const gallery = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: gallery, offset: ["start end", "end center"] })
  return (
    <section id="demos" className="relative px-2 py-20 md:px-4 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 px-6 text-center md:px-8"
      >
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">DIRECCIÓN VISUAL</p>
        <h2 className="font-sans text-3xl font-light italic md:text-5xl">Mira cómo puede sentirse tu próxima landing.</h2>
      </motion.div>

      <div ref={gallery} className="studio-feed">
        <div className="studio-feed-bar">
          <span>HC® / SIGNAL</span>
          <span><i aria-hidden="true" /> STUDIO FEED</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 md:flex-row md:gap-3">
          {demos.map((demo, index) => (
            <div
              key={demo.title}
              className={`relative w-full max-w-none overflow-hidden border border-white/10 bg-black/30 ${
                index === 0 ? "md:w-[30%]" : "md:w-[65%]"
              }`}
            >
              <DemoCard demo={demo} index={index} />
            </div>
          ))}
        </div>
        <div className="studio-feed-track" aria-hidden="true">
          <motion.i className="motion-reduce:transform-none!" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  )
}
