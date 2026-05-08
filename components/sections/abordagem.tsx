"use client"

import { motion } from "framer-motion"
import { useRef, useState } from "react"
import { CONFIG } from "@/lib/config"
import { Brain, Heart, Leaf } from "lucide-react"

const categorias = [
  {
    icon: Brain,
    titulo: "Neuro & Comportamento",
    acento: "var(--brand-dourado-escuro)",
    acentoRaw: "var(--brand-dourado-escuro)",
    acentoBg: "color-mix(in srgb, var(--brand-dourado-escuro) 6%, transparent)",
    itens: [
      "Eixo intestino-cérebro desregulado",
      "Irritabilidade e agitação",
      "Dificuldade de foco e atenção",
      "Sono ruim ou despertares noturnos",
    ],
  },
  {
    icon: Leaf,
    titulo: "Digestão & Intestino",
    acento: "var(--brand-blue)",
    acentoRaw: "var(--brand-blue)",
    acentoBg: "color-mix(in srgb, var(--brand-blue) 6%, transparent)",
    itens: [
      "Constipação ou diarreia frequente",
      "Dores abdominais recorrentes",
      "Baixa imunidade",
    ],
  },
  {
    icon: Heart,
    titulo: "Alimentação & Nutrição",
    acento: "var(--brand-rosa)",
    acentoRaw: "var(--brand-rosa)",
    acentoBg: "color-mix(in srgb, var(--brand-rosa) 6%, transparent)",
    itens: [
      "Seletividade alimentar intensa",
      "Recusa de frutas, verduras e proteínas",
      "Dificuldade de crescimento ou baixo peso",
      "Necessidade de suplementação correta",
    ],
  },
]

function AbordagemCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const index = Math.round(el.scrollLeft / el.offsetWidth)
    setActive(Math.min(index, categorias.length - 1))
  }

  return (
    <div className="md:hidden -mx-6 px-6 mb-10">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3"
        style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        {categorias.map((cat) => {
          const Icon = cat.icon
          return (
            <div
              key={cat.titulo}
              className="flex-shrink-0 snap-start flex flex-col gap-5 rounded-[20px] p-6"
              style={{
                width: "78vw",
                maxWidth: 300,
                background: "white",
                boxShadow: `0 8px 32px ${cat.acentoRaw}20, 0 1px 4px rgba(0,0,0,0.04)`,
                border: `1px solid ${cat.acentoRaw}22`,
                borderTop: `3px solid ${cat.acentoRaw}`,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
                  style={{ background: cat.acentoBg }}
                >
                  <Icon className="w-5 h-5" style={{ color: cat.acento }} />
                </div>
                <h3
                  className="font-bold text-xs tracking-widest uppercase leading-tight"
                  style={{ color: cat.acento }}
                >
                  {cat.titulo}
                </h3>
              </div>
              <div className="h-px w-full" style={{ background: `linear-gradient(to right, ${cat.acentoRaw}55, transparent)` }} />
              <ul className="space-y-3">
                {cat.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-snug" style={{ color: "var(--brand-cinza)" }}>
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: cat.acento, opacity: 0.7 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        <div className="flex-shrink-0 w-4" />
      </div>
      <div className="flex justify-center gap-2 mt-3">
        {categorias.map((cat, i) => (
          <span
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === active ? 20 : 6,
              height: 6,
              background: i === active ? cat.acentoRaw : "rgba(148,110,61,0.18)",
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function Abordagem() {
  return (
    <section
      id="abordagem"
      className="relative overflow-hidden"
      style={{
        background: "var(--brand-creme)",
        paddingTop: "clamp(56px, 7vw, 120px)",
        paddingBottom: "clamp(56px, 7vw, 120px)",
      }}
    >
      {/* Watermark controlado — opacidade extremamente reduzida, conteúdo em z-10 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none" style={{ zIndex: 0 }}>
        <span
          className="font-serif font-bold"
          style={{
            fontSize: "clamp(6rem, 18vw, 16rem)",
            color: "var(--brand-dourado-claro)",
            opacity: 0.03,
            lineHeight: 1,
            whiteSpace: "nowrap",
            userSelect: "none",
          }}
          aria-hidden="true"
        >
          NUTRIÇÃO
        </span>
      </div>

      {/* Glows animados */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-dourado-escuro) 4%, transparent) 0%, transparent 70%)", top: -140, right: -120, zIndex: 0 }}
        animate={{ x: [0,-12,0], y: [0,10,0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative" style={{ zIndex: 10 }}>

        {/* Cabeçalho */}
        <motion.div
          className="mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-px" style={{ background: "var(--brand-dourado-escuro)" }} />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase" style={{ color: "var(--brand-dourado-escuro)" }}>
              Para quem é
            </span>
          </div>

          <h2
            className="font-serif uppercase leading-tight tracking-tight mb-4"
            style={{
              color: "var(--brand-cinza-escuro)",
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
              hyphens: "none",
            }}
          >
            PARA QUEM É<br />
            ESSE{" "}
            <span style={{ color: "var(--brand-rosa)" }}>ATENDIMENTO?</span>
          </h2>

          <p
            className="text-base max-w-xl leading-relaxed"
            style={{ color: "var(--brand-cinza-escuro)", opacity: 0.75 }}
          >
            Se você é mãe ou pai atípico e seu filho apresenta algum desses sinais,
            esse acompanhamento foi feito para você.
          </p>
        </motion.div>

        {/* Mobile: carrossel */}
        <AbordagemCarousel />

        {/* Desktop: grid 3 colunas limpo */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {categorias.map((cat, ci) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.titulo}
                className="brand-card card-depth-2 rounded-[20px] p-7 md:p-8 flex flex-col gap-5"
                style={{
                  background: "white",
                  borderTop: `4px solid ${cat.acentoRaw}`,
                  position: "relative",
                  overflow: "hidden",
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 * ci, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0"
                    style={{ background: cat.acentoBg, boxShadow: `0 4px 12px ${cat.acentoRaw}30` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: cat.acento }} />
                  </div>
                  <h3 className="font-bold text-sm tracking-widest uppercase leading-tight" style={{ color: cat.acento }}>
                    {cat.titulo}
                  </h3>
                </div>

                <div className="h-px w-full" style={{ background: `linear-gradient(to right, ${cat.acentoRaw}55, transparent)` }} />

                <ul className="space-y-3 flex-1">
                  {cat.itens.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-relaxed" style={{ color: "var(--brand-cinza-escuro)", fontSize: 14 }}>
                      <span
                        className="mt-1.5 rounded-full flex-shrink-0"
                        style={{ background: cat.acento, width: 7, height: 7, boxShadow: `0 0 5px ${cat.acentoRaw}60` }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--brand-cinza-escuro)", opacity: 0.75 }}>
            Se algum desses sinais descreve o seu filho, estou aqui para ajudar.
          </p>
          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-3.5 font-bold text-sm tracking-widest uppercase rounded-full text-white flex-shrink-0 transition-shadow duration-300"
            style={{ background: "var(--brand-blue)", boxShadow: "0 6px 24px color-mix(in srgb, var(--brand-blue) 30%, transparent)" }}
          >
            Quero Agendar Agora
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
            <span aria-hidden="true" style={{
              position: 'absolute', top: 0, left: '-75%',
              width: '50%', height: '100%',
              background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
              animation: 'btnShine 2.8s ease-in-out infinite',
              pointerEvents: 'none',
            }} />
          </a>
        </motion.div>

      </div>
    </section>
  )
}
