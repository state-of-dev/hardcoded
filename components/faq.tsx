"use client"

import { useState } from "react"

const questions = [
  {
    question: "¿Cuándo comienzan los siete días hábiles?",
    topic: "Entrega",
    answer: "Cuando recibimos el anticipo y todos los textos, imágenes, logo y datos necesarios para construir la página.",
  },
  {
    question: "¿Qué incluye una ronda de ajustes?",
    topic: "Ajustes",
    answer: "Una lista consolidada de cambios menores sobre el diseño entregado. No incluye rediseño o nuevas secciones o funciones adicionales.",
  },
  {
    question: "¿Dominio y hosting están incluidos?",
    topic: "Dominio",
    answer: "Si. La publicación incluye el dominio y el servicio de hosting por 1 año, sujeto a. Ejemplo: https://www.tu-empresa.com", 
  },
  {
    question: "¿Puedo solicitar más de siete secciones?",
    topic: "Secciones",
    answer: "Sí. Las secciones adicionales se revisan y cotizan antes de comenzar.",
  },
  {
    question: "¿Qué se considera una función especial?",
    topic: "Funciones",
    answer: "Pagos, reservaciones, e-commerce, membresías, bases de datos, capas de IA, paneles administrativos e integraciones con servicios de terceros.",
  },
  {
    question: "¿Cómo se realiza el pago?",
    topic: "Pago",
    answer: "Se solicita un anticipo del 50% para iniciar. El precio total de Landing Express es $5,800 MXN, IVA incluido.",
  },
]

export function FAQ() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({})
  function readQuestion(index: number) {
    const entry = document.getElementById(`faq-${index}`) as HTMLDetailsElement
    entry.open = true
    entry.querySelector("summary")?.focus({ preventScroll: true })
    entry.scrollIntoView({ block: "nearest" })
  }
  return (
    <section id="preguntas" className="px-8 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="studio-kicker mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">PREGUNTAS FRECUENTES</p>
          <h2 className="font-sans text-4xl font-light italic md:text-6xl">Alcance claro desde el inicio.</h2>
          <nav className="hc-index-panel" aria-label="Índice de preguntas">
            <div className="hc-panel-header"><span>HC / ÍNDICE</span><span>01—06</span></div>
            <div className="hc-index-grid">
              {questions.map((item, index) => (
                <button type="button" key={item.topic} aria-controls={`faq-${index}`} aria-expanded={Boolean(expanded[index])} onClick={() => readQuestion(index)}>
                  <small>0{index + 1}</small><span>{item.topic}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>

        <div className="border-t border-white/10">
          {questions.map((item, index) => (
            <details key={item.question} id={`faq-${index}`} className="studio-faq group scroll-mt-24 border-b border-white/10"
              onToggle={event => {
                const open = event.currentTarget.open
                setExpanded(previous => ({ ...previous, [index]: open }))
              }}>
              <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 font-mono text-sm text-white">
                <span className="flex items-baseline gap-3"><small aria-hidden="true">0{index + 1}</small>{item.question}</span>
                <span className="text-xl font-light text-[#2563eb] transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 pr-10 font-mono text-sm leading-7 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
