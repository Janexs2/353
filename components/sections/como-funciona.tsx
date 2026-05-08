"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { ClipboardList, FlaskConical, FileText, MessageCircleHeart, ArrowRight } from "lucide-react"
import { Carousel } from "@/components/ui/carousel"

const passos = [
  {
    num: "01",
    icon: ClipboardList,
    titulo: "Anamnese completa",
    desc: "Questionário com 54 perguntas sobre histórico clínico, alimentação, comportamento, sono e intestino — para que a consulta seja cirúrgica.",
    accent: "var(--brand-dourado-escuro)",
    accentLight: "color-mix(in srgb, var(--brand-dourado-escuro) 8%, transparent)",
    accentBorder: "color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent)",
  },
  {
    num: "02",
    icon: FlaskConical,
    titulo: "Investigação laboratorial",
    desc: "Solicitação de exames específicos para identificar deficiências, intolerâncias, inflamações e disbiose intestinal.",
    accent: "var(--brand-blue)",
    accentLight: "color-mix(in srgb, var(--brand-blue) 8%, transparent)",
    accentBorder: "color-mix(in srgb, var(--brand-blue) 18%, transparent)",
  },
  {
    num: "03",
    icon: FileText,
    titulo: "Plano individualizado",
    desc: "Protocolo alimentar e suplementação estratégica baseados nos resultados dos exames e no perfil sensorial único da sua criança.",
    accent: "var(--brand-rosa)",
    accentLight: "color-mix(in srgb, var(--brand-rosa) 8%, transparent)",
    accentBorder: "color-mix(in srgb, var(--brand-rosa) 18%, transparent)",
  },
  {
    num: "04",
    icon: MessageCircleHeart,
    titulo: "Suporte contínuo",
    desc: "Acompanhamento entre consultas por WhatsApp, avaliação de evolução e ajustes do protocolo a cada retorno — em média a cada 3 meses.",
    accent: "var(--brand-dourado-escuro)",
    accentLight: "color-mix(in srgb, var(--brand-dourado-escuro) 8%, transparent)",
    accentBorder: "color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent)",
  },
]

// ── Card individual ──
function PassoCard({ p, i, isActive = false }: { p: typeof passos[0]; i: number; isActive?: boolean }) {
  const Icon = p.icon
  return (
    <div
      className="relative flex flex-col gap-4 h-full overflow-hidden"
      style={{
        background: "white",
        borderRadius: 20,
        padding: "clamp(1.4rem, 3vw, 1.9rem)",
        border: `1px solid ${p.accentBorder}`,
        borderTop: `3px solid ${p.accent}`,
        boxShadow: isActive
          ? `0 12px 40px color-mix(in srgb, ${p.accent} 14%, rgba(0,0,0,0.08))`
          : "0 2px 12px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Número decorativo de fundo */}
      <span
        className="absolute font-serif font-bold select-none pointer-events-none"
        style={{
          fontSize: 120,
          lineHeight: 1,
          bottom: -16,
          right: -4,
          color: `color-mix(in srgb, ${p.accent} 5%, transparent)`,
        }}
        aria-hidden="true"
      >
        {p.num}
      </span>

      {/* Ícone + número */}
      <div className="flex items-center gap-3 relative z-10">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: p.accentLight, border: `1px solid ${p.accentBorder}` }}
        >
          <Icon size={18} style={{ color: p.accent }} aria-hidden="true" />
        </div>
        <span
          className="font-serif font-bold"
          style={{ fontSize: 11, color: p.accent, letterSpacing: "0.18em" }}
        >
          ETAPA {p.num}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col gap-2.5 flex-1">
        <h3
          className="font-serif"
          style={{ fontSize: "clamp(1rem, 1.5vw, 1.1rem)", fontWeight: 700, color: "var(--brand-cinza-escuro)", lineHeight: 1.25 }}
        >
          {p.titulo}
        </h3>
        <div style={{ height: 1, background: `linear-gradient(to right, ${p.accent}, transparent)`, maxWidth: 48 }} aria-hidden="true" />
        <p style={{ fontSize: "clamp(.82rem, 1.3vw, .9rem)", lineHeight: 1.75, color: "var(--brand-cinza)" }}>
          {p.desc}
        </p>
      </div>
    </div>
  )
}

export function ComoFunciona() {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  // Swipe horizontal — só ativa se movimento for mais horizontal que vertical

  return (
    <section
      id="como-funciona"
      aria-label="Como funciona o acompanhamento"
      className="relative overflow-hidden section-padding"
      style={{ background: "white" }}
    >
      {/* Divisor topo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 15%, transparent), transparent)" }}
      />

      {/* Blob decorativo */}
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ left: -80, top: "30%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,148,162,0.05) 0%, transparent 70%)", filter: "blur(44px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 35%, transparent)" }} aria-hidden="true" />
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[9.5px] font-bold tracking-[0.3em] uppercase border"
              style={{ background: "color-mix(in srgb, var(--brand-blue) 7%, transparent)", borderColor: "color-mix(in srgb, var(--brand-blue) 18%, transparent)", color: "var(--brand-blue)" }}
            >
              Passo a Passo
            </span>
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 35%, transparent)" }} aria-hidden="true" />
          </div>

          <h2 className="font-serif mb-3"
            style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", fontWeight: 700, lineHeight: 1.05, color: "var(--brand-cinza-escuro)" }}
          >
            Como funciona o acompanhamento
          </h2>
          <p className="font-serif italic mx-auto"
            style={{ fontSize: "clamp(.95rem, 1.5vw, 1.1rem)", lineHeight: 1.65, color: "color-mix(in srgb, var(--brand-cinza) 80%, var(--brand-dourado-escuro))", maxWidth: 480 }}
          >
            4 etapas estruturadas para uma investigação profunda e um plano verdadeiramente personalizado.
          </p>
        </motion.div>

        {/* ══════════════════════════════════
            CARROSSEL PADRONIZADO
            Desktop: 3 cards visíveis (com 4 itens = 1 offset)
            Mobile: 1 card por vez via Carousel
        ══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <Carousel
            items={passos.map((p, i) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .08 * i }}
                whileHover={{ y: -4 }}
                style={{ transition: "transform 0.22s ease", height: "100%" }}
              >
                <PassoCard p={p} i={i} />
              </motion.div>
            ))}
            autoPlayMs={5000}
            accentColor="var(--brand-dourado-escuro)"
            visibleDesktop={3}
          />
        </motion.div>

      </div>
    </section>
  )
}
