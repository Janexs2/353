"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Minus, ArrowRight } from "lucide-react"

const sinais = [
  "Não fala ou fala pouco para a idade",
  "Sono fragmentado e despertares noturnos",
  "Seletividade alimentar intensa",
  "Crises de comportamento frequentes",
  "Dificuldade de foco e atenção",
  "Constipação ou diarreia recorrente",
  "Hiperatividade ou agitação excessiva",
  "Não evolui nas terapias como esperado",
]

export function DorConexao() {
  return (
    <section
      id="dor"
      aria-label="Você não está sozinha"
      className="relative overflow-hidden section-padding"
      style={{
        background: "linear-gradient(160deg, color-mix(in srgb, var(--brand-creme) 55%, white) 0%, white 55%, color-mix(in srgb, var(--brand-creme) 25%, white) 100%)",
      }}
    >
      {/* Divisor topo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent), transparent)" }}
      />

      {/* Blobs */}
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ top: "-5%", left: "0%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-dourado-claro) 7%, transparent) 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ bottom: "0%", right: "0%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 5%, transparent) 0%, transparent 70%)", filter: "blur(50px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 flex flex-col gap-12 lg:gap-14">

        {/* ══════════════════════════════════
            BLOCO 1 — TÍTULO ESTICADO
        ══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col gap-3 pl-6"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 40%, transparent)" }} aria-hidden="true" />
            <span className="font-bold tracking-[0.3em] uppercase" style={{ fontSize: 10, color: "var(--brand-dourado-escuro)" }}>
              Você não está sozinha
            </span>
          </div>

          {/* Título — ocupa toda a largura */}
          <h2 className="font-serif" style={{ lineHeight: 1.05, hyphens: "none" }}>
            <span
              className="block"
              style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.2rem)", fontWeight: 700, color: "var(--brand-cinza-escuro)" }}
            >
              Se você sente que já tentou{" "}
              <em style={{ fontStyle: "italic", color: "var(--brand-dourado-escuro)" }}>de tudo</em>
            </span>
            <span
              className="block"
              style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.9rem)", fontWeight: 500, color: "color-mix(in srgb, var(--brand-cinza) 80%, var(--brand-cinza-escuro))", marginTop: "0.15em" }}
            >
              e nada funciona como deveria…
            </span>
          </h2>
        </motion.div>

        {/* ══════════════════════════════════
            BLOCO 2 — TEXTO + SINAIS — faixa horizontal
        ══════════════════════════════════ */}
        <div
          className="flex flex-col gap-4 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-0 items-stretch lg:rounded-2xl lg:overflow-hidden"
          style={{
            border: "none",
          }}
        >

          {/* Col esquerda — texto + quote */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col justify-between p-7 lg:p-8 rounded-2xl lg:rounded-none"
            style={{ background: "white", border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 9%, transparent)", boxShadow: "0 2px 16px rgba(148,110,61,0.05)", borderRight: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 8%, transparent)" }}
          >
            {/* Topo — texto */}
            <div className="flex flex-col gap-5">
              <p style={{ fontSize: "clamp(.92rem, 1.4vw, 1rem)", lineHeight: 1.85, color: "var(--brand-cinza)" }}>
                Muitas famílias chegam até mim depois de anos em terapias sem resultado. O que está sendo ignorado são as{" "}
                <strong style={{ color: "var(--brand-dourado-escuro)" }}>causas orgânicas:</strong>{" "}
                intestino inflamado, deficiências nutricionais e intolerâncias não investigadas — que afetam diretamente o comportamento, o sono, a fala e a capacidade de aprendizado.
              </p>
            </div>

            {/* Base — quote */}
            <blockquote
              className="relative pl-5 mt-6"
              style={{ borderLeft: "3px solid var(--brand-dourado-escuro)" }}
            >
              <p
                className="font-serif relative z-10"
                style={{ fontStyle: "italic", fontSize: "clamp(1rem, 1.6vw, 1.15rem)", color: "var(--brand-dourado-escuro)", lineHeight: 1.55 }}
              >
                "Eu não trato o autismo. Eu trato a criança, o adolescente e o adulto autista."
              </p>
              <footer className="mt-3 flex items-center gap-2">
                <div style={{ width: 16, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 35%, transparent)" }} aria-hidden="true" />
                <span className="font-bold uppercase" style={{ fontSize: 9, letterSpacing: "0.22em", color: "color-mix(in srgb, var(--brand-dourado-escuro) 50%, transparent)" }}>
                  Dra. Joice Mazzini
                </span>
              </footer>
            </blockquote>
          </motion.div>

          {/* Col direita — sinais */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.12 }}
            className="overflow-hidden rounded-2xl lg:rounded-none"
            style={{ background: "white", border: "1px solid color-mix(in srgb, var(--brand-rosa) 16%, transparent)", boxShadow: "0 2px 16px rgba(148,110,61,0.05)" }}
          >
            {/* Header */}
            <div
              className="px-6 py-5"
              style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-rosa) 8%, white), white)", borderBottom: "1px solid color-mix(in srgb, var(--brand-rosa) 14%, transparent)" }}
            >
              <p className="font-serif font-bold" style={{ fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)", color: "var(--brand-rosa)", lineHeight: 1.3 }}>
                Seu filho apresenta algum desses sinais?
              </p>
            </div>

            {/* Grid 2×4 */}
            <div className="grid grid-cols-2 gap-2.5 p-5">
              {sinais.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .04 * i }}
                  className="flex items-start gap-2.5 rounded-xl p-3.5"
                  style={{ background: "color-mix(in srgb, var(--brand-creme) 55%, white)", border: "1px solid color-mix(in srgb, var(--brand-rosa) 10%, transparent)" }}
                >
                  <Minus size={12} style={{ color: "var(--brand-rosa)", flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <span style={{ fontSize: "clamp(.82rem, 1.2vw, .9rem)", color: "var(--brand-cinza)", lineHeight: 1.5 }}>
                    {s}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Rodapé */}
            <div
              className="px-5 py-3"
              style={{ borderTop: "1px solid color-mix(in srgb, var(--brand-rosa) 8%, transparent)", background: "color-mix(in srgb, var(--brand-creme) 30%, white)" }}
            >
              <p style={{ fontSize: 11, color: "color-mix(in srgb, var(--brand-cinza) 60%, transparent)", lineHeight: 1.55, fontStyle: "italic" }}>
                Esses sinais têm causas biológicas investigáveis. A nutrição funcional pode ajudar.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ══════════════════════════════════
            BLOCO 3 — HÁ UM CAMINHO (faixa full-width)
        ══════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, color-mix(in srgb, var(--brand-blue) 6%, white), color-mix(in srgb, var(--brand-blue) 3%, white))",
            border: "1px solid color-mix(in srgb, var(--brand-blue) 14%, transparent)",
            boxShadow: "0 4px 24px color-mix(in srgb, var(--brand-blue) 7%, transparent)",
          }}
        >
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 px-8 py-7">

            {/* Ícone + título */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "var(--brand-blue)", boxShadow: "0 4px 16px color-mix(in srgb, var(--brand-blue) 35%, transparent)" }}
                aria-hidden="true"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{ minWidth: 160 }}>
                <p className="font-serif font-bold" style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)", color: "var(--brand-cinza-escuro)", lineHeight: 1.2 }}>
                  Há um caminho.
                </p>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--brand-blue)", marginTop: 3 }}>
                  +500 famílias já encontraram
                </p>
              </div>
            </div>

            {/* Divisória vertical */}
            <div className="hidden lg:block self-stretch flex-shrink-0" style={{ width: 1, background: "color-mix(in srgb, var(--brand-blue) 14%, transparent)" }} aria-hidden="true" />

            {/* Texto central — flex-1 ocupa o espaço disponível */}
            <p className="flex-1" style={{ fontSize: "clamp(.88rem, 1.3vw, .98rem)", lineHeight: 1.78, color: "var(--brand-cinza)" }}>
              Com a investigação certa, é possível entender o que está por trás dos sintomas e dar ao seu filho o{" "}
              <strong style={{ color: "var(--brand-cinza-escuro)" }}>suporte biológico</strong>{" "}
              que ele precisa para evoluir de verdade — sono, fala, comportamento e foco.
            </p>

            {/* Divisória vertical */}
            <div className="hidden lg:block self-stretch flex-shrink-0" style={{ width: 1, background: "color-mix(in srgb, var(--brand-blue) 14%, transparent)" }} aria-hidden="true" />

            {/* CTA */}
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <a
                href="#qualificacao"
                className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full font-bold uppercase whitespace-nowrap text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95"
                style={{
                  fontSize: 12,
                  letterSpacing: "0.18em",
                  padding: "17px 36px",
                  minHeight: 54,
                  background: "linear-gradient(135deg, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 80%, var(--brand-dourado-escuro)))",
                  boxShadow: "0 12px 36px color-mix(in srgb, var(--brand-blue) 45%, transparent), 0 4px 12px rgba(0,0,0,0.12)",
                }}
              >
                {/* Brilho animado */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.15) 40%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 60%, transparent 100%)",
                    animation: "btnShine 2.8s ease-in-out infinite",
                  }}
                />
                <span className="relative z-10">Quero investigar a causa</span>
                <ArrowRight size={15} aria-hidden="true" className="relative z-10" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}
