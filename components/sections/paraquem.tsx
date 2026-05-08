"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Check } from "lucide-react"

const publicos = [
  {
    num: "01",
    titulo: "Crianças com TEA",
    desc: "Com seletividade alimentar, alterações intestinais, sono ruim e dificuldades de comportamento que impactam o desenvolvimento.",
    accent: "var(--brand-blue)",
  },
  {
    num: "02",
    titulo: "Adolescentes atípicos",
    desc: "Que enfrentam ansiedade, foco reduzido, fadiga, alterações hormonais e desafios nutricionais próprios dessa fase.",
    accent: "var(--brand-dourado-claro)",
  },
  {
    num: "03",
    titulo: "Adultos com TEA / TDAH",
    desc: "Que buscam mais energia, clareza mental e equilíbrio emocional através de uma abordagem funcional e individualizada.",
    accent: "var(--brand-rosa)",
  },
]

const checks = [
  "Seu filho tem diagnóstico de TEA, TDAH ou suspeita",
  "Você enfrenta seletividade alimentar intensa",
  "Há alterações de sono, intestino ou comportamento",
  "Você quer ir além dos sintomas e tratar a causa",
  "Busca um olhar individualizado, com ciência e empatia",
  "Quer acompanhamento online, de qualquer lugar do Brasil",
]

export function ParaQuem() {
  return (
    <section className="relative overflow-hidden">

      {/* Linha topo */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
        style={{ height: 3, background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 0%))" }}
      />

      {/* Fundo escuro */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(160deg, var(--brand-cinza-escuro) 0%, color-mix(in srgb, var(--brand-cinza-escuro) 90%, black) 60%, var(--brand-cinza-escuro) 100%)" }}
      />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "256px" }}
      />

      {/* Peças de quebra-cabeça */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://i.imgur.com/uNeYO16.png" alt="" aria-hidden="true" className="hidden lg:block"
        style={{ position: "absolute", top: "8%", right: "3%", width: 200, height: 200, opacity: 0.07, pointerEvents: "none", objectFit: "contain", transform: "rotate(18deg)", zIndex: 1 }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://i.imgur.com/uNeYO16.png" alt="" aria-hidden="true" className="hidden lg:block"
        style={{ position: "absolute", bottom: "6%", left: "1%", width: 130, height: 130, opacity: 0.05, pointerEvents: "none", objectFit: "contain", transform: "rotate(-22deg)", zIndex: 1 }}
      />

      <div
        className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10"
        style={{ paddingTop: "clamp(56px, 8vw, 120px)", paddingBottom: "clamp(56px, 8vw, 120px)" }}
      >

        {/* ── Header centralizado ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14 lg:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div style={{ width: 28, height: 1, background: "var(--brand-dourado-claro)" }} aria-hidden="true" />
            <span className="font-bold tracking-[0.3em] uppercase" style={{ fontSize: 10, color: "var(--brand-dourado-claro)" }}>
              Para quem é
            </span>
            <div style={{ width: 28, height: 1, background: "var(--brand-dourado-claro)" }} aria-hidden="true" />
          </div>
          <h2 className="font-serif uppercase mx-auto"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.8rem)", fontWeight: 700, lineHeight: 0.95, color: "var(--brand-creme)", letterSpacing: "-0.01em" }}
          >
            Este atendimento<br />
            foi pensado<br />
            <em style={{ fontStyle: "normal", color: "var(--brand-dourado-claro)" }}>para você.</em>
          </h2>
        </motion.div>

        {/* ── 3 cards de público — grid horizontal ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {publicos.map((p, i) => (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * i }}
              className="flex flex-col gap-3 rounded-2xl px-5 py-5"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderTop: `3px solid ${p.accent}`,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-serif font-bold" style={{ fontSize: 11, color: `color-mix(in srgb, ${p.accent} 60%, transparent)`, letterSpacing: "0.14em" }}>
                  {p.num}
                </span>
                <div style={{ flex: 1, height: 1, background: `color-mix(in srgb, ${p.accent} 20%, transparent)` }} aria-hidden="true" />
              </div>
              <p className="font-semibold" style={{ fontSize: 14, color: "var(--brand-creme)", letterSpacing: "0.03em", lineHeight: 1.25 }}>
                {p.titulo}
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(244,239,236,0.62)" }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── Você se identifica? — faixa full-width ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="rounded-2xl overflow-hidden mb-8"
          style={{ border: "1px solid rgba(90,148,162,0.2)", background: "rgba(90,148,162,0.06)" }}
        >
          <div className="p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-6">
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand-blue)" }} aria-hidden="true" />
              <span className="font-bold tracking-[0.28em] uppercase" style={{ fontSize: 9.5, color: "var(--brand-blue)" }}>
                Você se identifica?
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {checks.map((c, i) => (
                <motion.div key={i}
                  className="flex items-start gap-3 rounded-xl px-4 py-3"
                  style={{ background: "rgba(90,148,162,0.08)", border: "1px solid rgba(90,148,162,0.14)" }}
                  initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.04 * i }}
                >
                  <span className="flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ width: 16, height: 16, borderRadius: "50%", background: "var(--brand-blue)", flexShrink: 0 }}
                    aria-hidden="true"
                  >
                    <Check size={8} color="white" strokeWidth={2.5} />
                  </span>
                  <span style={{ fontSize: 12.5, lineHeight: 1.5, color: "rgba(244,239,236,0.88)" }}>
                    {c}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Quote centralizada ── */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
          className="relative text-center mx-auto mb-10 px-6 py-7 rounded-2xl overflow-hidden"
          style={{ maxWidth: 620, background: "rgba(237,216,150,0.05)", border: "1px solid rgba(237,216,150,0.10)" }}
        >
<p className="font-serif italic relative z-10"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.2rem)", color: "var(--brand-dourado-claro)", lineHeight: 1.65 }}
          >
            "Cada criança é única. Cada família merece um olhar que vai além do diagnóstico."
          </p>
          <footer className="mt-4 flex items-center justify-center gap-2 relative z-10">
            <div style={{ width: 16, height: 1, background: "rgba(237,216,150,0.3)" }} aria-hidden="true" />
            <span className="font-bold uppercase" style={{ fontSize: 9, letterSpacing: "0.22em", color: "rgba(237,216,150,0.4)" }}>
              Dra. Joice Mazzini
            </span>
            <div style={{ width: 16, height: 1, background: "rgba(237,216,150,0.3)" }} aria-hidden="true" />
          </footer>
        </motion.blockquote>

        {/* ── CTA centralizado ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-3"
        >
          <motion.a
            href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 rounded-full font-bold uppercase text-white whitespace-nowrap"
            style={{ fontSize: 12, letterSpacing: "0.18em", padding: "15px 40px", minHeight: 52, background: "var(--brand-blue)", boxShadow: "0 8px 28px color-mix(in srgb, var(--brand-blue) 40%, transparent)" }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
            <span aria-hidden="true" style={{ position: "absolute", top: 0, left: "-75%", width: "50%", height: "100%", background: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)", animation: "btnShine 2.8s ease-in-out infinite", pointerEvents: "none" }} />
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0, opacity: 0.9 }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Quero Agendar Agora
          </motion.a>
          <p style={{ fontSize: 11, color: "rgba(244,239,236,0.4)" }}>
            Atendimento 100% online · Todo o Brasil
          </p>
        </motion.div>

      </div>
    </section>
  )
}
