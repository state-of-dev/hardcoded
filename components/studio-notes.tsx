"use client"

import { useRef, type ReactNode } from "react"
import { useInView } from "framer-motion"

const notes = [
  [
    ["Diseño web", "Tu oferta, clara desde el inicio", "fields"],
    ["WhatsApp", "Del producto a la conversación", "return"],
    ["Accesibilidad", "Navega también con el teclado", "focus"],
    ["Frontend", "Tu catálogo se adapta al celular", "grid"],
    ["Three.js", "Tu producto, en tres dimensiones", "fold"],
    ["Rendimiento", "Primero lo que necesitas ver", "scale"],
  ],
  [
    ["Backend", "Las consultas llegan a tu correo", "mail"],
    ["Integraciones API", "Cada contacto llega a tu CRM", "tree"],
    ["Azure Functions", "Recibe un aviso con cada pedido", "pulse"],
    ["Scripts", "Actualiza precios desde Excel", "steps"],
    ["Automatización", "Tu reporte, cada lunes", "curve"],
    ["Infraestructura", "Tu web en tu propio dominio", "packet"],
  ],
]

export function StudioNotes({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return (
    <div ref={ref} className="hc-notes-layout" data-running={visible || undefined}>
      <header className="col-span-full mx-auto max-w-6xl px-6 py-6 text-center">
        <h2 className="font-sans text-2xl italic md:text-3xl">Capacidades del estudio</h2>
        <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
          Integraciones y automatizaciones se cotizan según el proyecto.
        </p>
      </header>
      <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <g id="note-fold"><path d="m8 25 25-15 25 15 25-15 29 15-25 10-25-10-25 10z"/><path d="m33 10 4 25m21-10 4 0m21-15 4 25" /></g>
          <g id="note-pulse"><path d="M2 25h24l6-10 8 19 10-29 9 23 7-9h18l5-7 5 13h24"/><circle cx="66" cy="19" r="3"/></g>
          <g id="note-focus"><rect x="26" y="10" width="68" height="23" rx="2"/><path d="M19 15V5h12m58 0h12v10m0 14v9H89m-58 0H19v-9M37 21h24m5-5v11"/></g>
          <g id="note-tree"><path d="M19 21h24m0-13v26m0-26h32m-32 13h46m-46 13h23"/><circle cx="15" cy="21" r="4"/><path d="M75 5h19v6H75zm14 13h13v6H89zm-23 13h15v6H66z"/></g>
          <g id="note-curve"><path d="M9 33C39-13 64 57 110 8"/><path d="m9 33 22-26m79 1L86 33" strokeDasharray="2 3"/><circle cx="31" cy="7" r="3"/><circle cx="86" cy="33" r="3"/></g>
          <g id="note-scale"><path d="M5 28h109m-106 0V14m10 14v-6m10 6V14m10 14v-6m10 6V14m10 14v-6m10 6V14m10 14v-6m10 6V14m10 14v-6m10 6V14"/><path d="m59 4 5 7 5-7z" fill="currentColor"/></g>
          <g id="note-fields"><path d="M8 7h45v12H8zm54 0h50v12H62zM8 25h104v11H8z"/><path d="M14 13h20m34 0h12m-65 18h42"/></g>
          <g id="note-mail"><path d="M17 7h55v29H17zM17 8l27 19L72 8"/><circle cx="91" cy="21" r="13"/><path d="m84 21 5 5 9-11"/></g>
          <g id="note-steps"><path d="M14 21h92" strokeDasharray="2 4"/>{[17,45,73,101].map((x,i) => <circle key={x} cx={x} cy="21" r="6" fill={i < 3 ? "currentColor" : "#090c12"}/>)}</g>
          <g id="note-packet"><path d="M4 10h32v23H4zm78-2h32v27H82zm0 9h32M82 26h32M43 21h29l-6-6m6 6-6 6"/><circle cx="89" cy="13" r="1.5"/></g>
          <g id="note-grid"><path d="M7 7h54v29H7zm0 9h54m-34 0v20m46-29h38v29H73zm0 10h38m-38 9h38"/></g>
          <g id="note-return"><path d="M107 8v13H21m9-9-9 9 9 9"/><path d="M45 28h37m-24 6h25" strokeDasharray="3 3"/></g>
        </defs>
      </svg>
      {notes.map((entries, side) => (
        <div key={side} className={`hc-note-rail hc-note-side-${side}`} role="group" aria-label={side === 0 ? "Lo que ve tu cliente" : "Lo que trabaja detrás de tu página"}>
          <div className="hc-note-window">
            <div className="hc-note-belt">
              {[0, 1].map(copy => (
                <div key={copy} aria-hidden={copy === 1 || undefined}>
                  {entries.map(([tag, caption, drawing], index) => (
                    <div className="hc-note" key={`${tag}:${caption}`}>
                      <small>{tag} / 0{index + 1}</small>
                      <svg aria-hidden="true" width="76" height="27" className="hc-note-diagram" viewBox="0 0 120 42" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <use href={`#note-${drawing}`} />
                        <use className="hc-note-trace" href={`#note-${drawing}`} stroke="#cde9ff" strokeWidth="2.6" strokeDasharray="10 38" />
                      </svg>
                      <span>{caption}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      {children}
    </div>
  )
}
