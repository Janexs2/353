"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Carousel } from "@/components/ui/carousel"

// ─────────────────────────────────────────────────────────────
// PRINTS — substitua `src` pelos links reais quando disponíveis
// ─────────────────────────────────────────────────────────────
const PRINTS: { id: number; src: string; alt: string; tema: string }[] = [
  { id: 1, src: "", alt: "Print de depoimento — família 1", tema: "Evolução na fala" },
  { id: 2, src: "", alt: "Print de depoimento — família 2", tema: "Sono e comportamento" },
  { id: 3, src: "", alt: "Print de depoimento — família 3", tema: "Seletividade alimentar" },
  { id: 4, src: "", alt: "Print de depoimento — família 4", tema: "Hiperatividade" },
  { id: 5, src: "", alt: "Print de depoimento — família 5", tema: "Foco e atenção" },
  { id: 6, src: "", alt: "Print de depoimento — família 6", tema: "Comportamento" },
]

function PrintCard({ print }: { print: typeof PRINTS[0] }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden w-full"
      style={{
        aspectRatio: "4/5",
        background: "white",
        border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 10%, transparent)",
        boxShadow: "0 4px 20px rgba(148,110,61,0.08)",
      }}
    >
      {print.src ? (
        <Image
          src={print.src}
          alt={print.alt}
          fill
          sizes="(max-width: 768px) 80vw, 30vw"
          className="object-cover object-top"
        />
      ) : (
        /* Placeholder */
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-4 px-5 overflow-hidden relative"
          style={{ background: "linear-gradient(160deg, white 0%, color-mix(in srgb, var(--brand-creme) 55%, white) 100%)" }}
        >
          {/* Número decorativo fundo */}
          <span aria-hidden="true" className="absolute font-serif font-bold select-none pointer-events-none"
            style={{ fontSize: 120, lineHeight: 1, bottom: -10, right: 2, color: "color-mix(in srgb, var(--brand-dourado-escuro) 5%, transparent)" }}
          >
            {print.id}
          </span>

          {/* Ícone */}
          <div className="relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: "color-mix(in srgb, var(--brand-rosa) 8%, transparent)", border: "1px solid color-mix(in srgb, var(--brand-rosa) 14%, transparent)" }}
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" style={{ color: "var(--brand-rosa)" }}>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          <div className="relative z-10 text-center">
            <p className="font-bold uppercase tracking-widest mb-1" style={{ fontSize: 9, color: "var(--brand-rosa)" }}>Em breve</p>
            <p className="font-serif font-semibold" style={{ fontSize: 13, color: "var(--brand-cinza-escuro)" }}>Print real de depoimento</p>
            <p className="font-serif mt-1" style={{ fontSize: 11, fontStyle: "italic", color: "var(--brand-cinza)" }}>{print.tema}</p>
          </div>

          {/* Contador */}
          <span aria-hidden="true" className="absolute bottom-4 right-4 font-serif font-bold z-10"
            style={{ fontSize: 10, color: "color-mix(in srgb, var(--brand-dourado-escuro) 28%, transparent)", letterSpacing: "0.1em" }}
          >
            {String(print.id).padStart(2, "0")} / {String(PRINTS.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  )
}

export function Depoimentos() {
  return (
    <section
      id="depoimentos"
      aria-label="Resultados reais — prints de depoimentos"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-creme)" }}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent), transparent)" }}
      />
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ right: -80, top: "15%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 5%, transparent) 0%, transparent 70%)", filter: "blur(52px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-rosa) 40%, transparent)" }} aria-hidden="true" />
            <span className="font-bold tracking-[0.3em] uppercase" style={{ fontSize: 10, color: "var(--brand-rosa)" }}>Resultados Reais</span>
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-rosa) 40%, transparent)" }} aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold mb-3"
            style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", color: "var(--brand-cinza-escuro)", lineHeight: 1.05 }}
          >
            O que as famílias dizem
          </h2>
          <p className="font-serif italic mx-auto"
            style={{ fontSize: "clamp(.9rem, 1.5vw, 1.05rem)", lineHeight: 1.7, color: "color-mix(in srgb, var(--brand-cinza) 80%, var(--brand-dourado-escuro))", maxWidth: 440 }}
          >
            Histórias reais de quem vivenciou a transformação.
          </p>
        </motion.div>

        {/* Carrossel padronizado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        >
          <Carousel
            items={PRINTS.map(p => <PrintCard key={p.id} print={p} />)}
            autoPlayMs={4500}
            accentColor="var(--brand-dourado-escuro)"
            visibleDesktop={3}
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="flex justify-center mt-10"
        >
          <a href="#qualificacao"
            className="inline-flex items-center justify-center rounded-full font-bold uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 text-white"
            style={{ fontSize: 11, letterSpacing: "0.18em", padding: "14px 36px", minHeight: 48, background: "var(--brand-blue)", boxShadow: "0 8px 28px color-mix(in srgb, var(--brand-blue) 35%, transparent)" }}
          >
            Quero esse resultado também
          </a>
        </motion.div>

      </div>
    </section>
  )
}
