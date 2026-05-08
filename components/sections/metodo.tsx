"use client"

import { motion } from "framer-motion"
import { FlaskConical, Brain, Microscope, Pill, Shield, Zap, ArrowRight } from "lucide-react"
import { CONFIG } from "@/lib/config"

const pilares = [
  { icon: FlaskConical, desc: "Análise do eixo intestino-cérebro, permeabilidade intestinal e microbiota — a base biológica do autismo.", accent: "var(--brand-dourado-escuro)" },
  { icon: Brain,        desc: "Identificação e redução de processos inflamatórios que afetam diretamente o comportamento, o sono e a fala.", accent: "var(--brand-blue)" },
  { icon: Microscope,   desc: "Rastreamento laboratorial de vitaminas, minerais e ácidos graxos com protocolos de reposição individualizados.", accent: "var(--brand-rosa)" },
  { icon: Pill,         desc: "Sim, trabalhamos com suplementação. Indicação estratégica e individualizada baseada em exames — sem protocolos genéricos.", accent: "var(--brand-dourado-escuro)" },
  { icon: Shield,       desc: "Modulação imunológica para reduzir reatividade, alergias e intolerâncias que impactam o desenvolvimento.", accent: "var(--brand-blue)" },
  { icon: Zap,          desc: "Suporte à detoxificação e equilíbrio dos neurotransmissores — dopamina, serotonina e GABA — que regulam foco e comportamento.", accent: "var(--brand-rosa)" },
]

export function Metodo() {
  return (
    <section
      id="metodo"
      aria-label="Método NEURODESENVOLVER TEA"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-creme)" }}
    >
      {/* Divisor topo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 20%, transparent), transparent)" }}
      />

      {/* Blob decorativo */}
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ right: -100, top: "20%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 5%, transparent) 0%, transparent 70%)", filter: "blur(52px)" }}
      />
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ left: -80, bottom: "10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-dourado-claro) 8%, transparent) 0%, transparent 70%)", filter: "blur(48px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* ── Header centralizado ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14 md:mb-16"
        >
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4 mb-5">
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 40%, transparent)" }} aria-hidden="true" />
            <span className="font-bold tracking-[0.3em] uppercase" style={{ fontSize: 10, color: "var(--brand-dourado-escuro)" }}>
              Método Exclusivo
            </span>
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 40%, transparent)" }} aria-hidden="true" />
          </div>

          {/* Título centralizado */}
          <h2
            className="font-serif font-bold"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              color: "var(--brand-cinza-escuro)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            Neurodesenvolver{" "}
            <span style={{ color: "var(--brand-dourado-escuro)" }}>TEA</span>
          </h2>

          {/* Divisória central */}
          <div className="flex items-center justify-center gap-3 mt-5 mb-5" aria-hidden="true">
            <div style={{ width: 40, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent)" }} />
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--brand-dourado-escuro)", opacity: 0.4 }} />
            <div style={{ width: 40, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent)" }} />
          </div>

          {/* Subtítulo */}
          <p
            className="font-serif italic mx-auto"
            style={{ fontSize: "clamp(.95rem, 1.6vw, 1.1rem)", lineHeight: 1.7, color: "color-mix(in srgb, var(--brand-cinza) 85%, var(--brand-dourado-escuro))", maxWidth: 520 }}
          >
            Um protocolo estratégico que atua nas causas biológicas do neurodesenvolvimento,{" "}
            <strong style={{ fontStyle: "normal", color: "var(--brand-dourado-escuro)" }}>desenvolvido em 13+ anos</strong>{" "}
            de prática clínica especializada em TEA e TDAH.
          </p>
        </motion.div>

        {/* ── Frase âncora ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative text-center mx-auto mb-10 px-6 py-6 rounded-2xl"
          style={{ maxWidth: 640, background: "white", border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 10%, transparent)", boxShadow: "0 2px 14px rgba(148,110,61,0.07)" }}
        >
<p className="font-serif italic relative z-10"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)", color: "var(--brand-dourado-escuro)", lineHeight: 1.6 }}
          >
            "Eu não trabalho com protocolos genéricos."
          </p>
          <p className="relative z-10 mt-2"
            style={{ fontSize: "clamp(.85rem, 1.3vw, .95rem)", color: "var(--brand-cinza)", lineHeight: 1.65 }}
          >
            Cada paciente recebe uma estratégia totalmente individualizada, desenvolvida a partir dos seus próprios exames e do seu perfil clínico único.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 relative z-10">
            <div style={{ width: 16, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent)" }} aria-hidden="true" />
            <span className="font-bold uppercase" style={{ fontSize: 9, letterSpacing: "0.22em", color: "color-mix(in srgb, var(--brand-dourado-escuro) 45%, transparent)" }}>
              Dra. Joice Mazzini
            </span>
            <div style={{ width: 16, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent)" }} aria-hidden="true" />
          </div>
        </motion.div>

        {/* ── Grid 2×3 de pilares ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {CONFIG.methodPillars.map((pilar, i) => {
            const { icon: Icon, desc, accent } = pilares[i]
            return (
              <motion.article
                key={pilar}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .07 * i }}
                className="relative overflow-hidden flex flex-col gap-4"
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: "clamp(1.3rem, 2.2vw, 1.8rem)",
                  borderTop: `3px solid ${accent}`,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                  border: `1px solid color-mix(in srgb, ${accent} 10%, transparent)`,
                  borderTopWidth: 3,
                }}
                whileHover={{ y: -3, boxShadow: `0 12px 32px color-mix(in srgb, ${accent} 12%, rgba(0,0,0,0.08))` }}
                transition={{ duration: 0.22 }}
              >
                {/* Número decorativo fundo */}
                <span
                  aria-hidden="true"
                  className="absolute font-serif font-bold select-none pointer-events-none"
                  style={{ fontSize: 100, lineHeight: 1, bottom: -10, right: 8, color: `color-mix(in srgb, ${accent} 5%, transparent)` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Ícone + número */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `color-mix(in srgb, ${accent} 10%, transparent)`, border: `1px solid color-mix(in srgb, ${accent} 18%, transparent)` }}
                    aria-hidden="true"
                  >
                    <Icon size={19} style={{ color: accent }} />
                  </div>
                  <span
                    className="font-serif font-bold"
                    style={{ fontSize: 11, color: `color-mix(in srgb, ${accent} 55%, transparent)`, letterSpacing: "0.14em" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Divisória */}
                <div style={{ height: 1, background: `linear-gradient(to right, ${accent}, transparent)`, maxWidth: 40, opacity: 0.4 }} aria-hidden="true" />

                {/* Texto */}
                <div className="relative z-10">
                  <h3 className="font-serif mb-2" style={{ fontSize: "clamp(1rem, 1.5vw, 1.1rem)", fontWeight: 700, color: "var(--brand-cinza-escuro)", lineHeight: 1.25 }}>
                    {pilar}
                  </h3>
                  <p style={{ fontSize: "clamp(.82rem, 1.25vw, .9rem)", lineHeight: 1.72, color: "var(--brand-cinza)" }}>
                    {desc}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .4 }}
          className="flex flex-col items-center gap-3 mt-4"
        >
          <a
            href="#qualificacao"
            className="inline-flex items-center justify-center gap-2.5 rounded-full font-bold uppercase whitespace-nowrap text-white transition-all duration-200 hover:-translate-y-0.5"
            style={{
              fontSize: 11,
              letterSpacing: "0.18em",
              padding: "15px 36px",
              minHeight: 50,
              background: "var(--brand-blue)",
              boxShadow: "0 8px 28px color-mix(in srgb, var(--brand-blue) 35%, transparent)",
            }}
          >
            Quero iniciar a investigação do meu filho
            <ArrowRight size={14} aria-hidden="true" />
          </a>
          <p style={{ fontSize: 11, color: "color-mix(in srgb, var(--brand-cinza) 55%, transparent)" }}>
            Atendimento 100% online · Todo o Brasil
          </p>
        </motion.div>
      </div>
    </section>
  )
}
