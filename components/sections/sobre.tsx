"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Award, Heart, Globe } from "lucide-react"
import { CONFIG } from "@/lib/config"

const credenciais = [
  { icon: Award,  texto: "Pós-graduada em TEA, TDAH e Seletividade Alimentar" },
  { icon: Award,  texto: "Formada na 1ª turma da 1ª pós do Brasil na área" },
  { icon: Award,  texto: "Academia Nutrição e Autismo" },
]

const stats = [
  { valor: "13+",  label: "anos de\nexperiência" },
  { valor: "500+", label: "famílias\natendidas" },
  { valor: "100%", label: "atendimento\nonline" },
]

export function Sobre() {
  return (
    <section
      id="sobre"
      aria-label="Sobre a Dra. Joice Mazzini"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-creme)" }}
    >
      {/* Linha topo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(to right, var(--brand-blue) 0%, var(--brand-dourado-escuro) 42%, transparent 100%)" }}
      />

      {/* Blob decorativo direita */}
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ right: -80, top: "20%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,148,162,0.07) 0%, transparent 70%)", filter: "blur(52px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* ── Header mobile — acima da foto em telas pequenas ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col gap-4 mb-8 lg:hidden"
        >
          <div className="flex items-center gap-3">
            <div className="w-7 h-px" style={{ background: "var(--brand-dourado-escuro)" }} aria-hidden="true" />
            <span className="font-bold tracking-[0.28em] uppercase" style={{ fontSize: 10, color: "var(--brand-dourado-escuro)" }}>
              Quem é a Dra. Joice
            </span>
          </div>
          <h2 className="font-serif" style={{ fontSize: "clamp(1.6rem, 6vw, 2.2rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--brand-cinza-escuro)" }}>
            Especialista em TEA &amp; TDAH porque{" "}
            <em style={{ fontStyle: "italic", color: "var(--brand-dourado-escuro)" }}>viveu por dentro</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">

          {/* ══════════════════════════════════
              COLUNA ESQUERDA — foto editorial
          ══════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .75 }}
            className="relative flex flex-col items-center lg:items-start gap-6"
          >
            {/* Container foto */}
            <div className="relative w-full" style={{ maxWidth: 440 }}>

              {/* Moldura decorativa deslocada */}
              <div
                aria-hidden="true"
                className="absolute rounded-3xl"
                style={{
                  inset: 0,
                  transform: "translate(12px, 12px)",
                  background: "color-mix(in srgb, var(--brand-dourado-claro) 25%, transparent)",
                  border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 15%, transparent)",
                  borderRadius: 28,
                  zIndex: 0,
                }}
              />

              {/* Foto */}
              <div
                className="relative overflow-hidden z-10"
                style={{
                  borderRadius: 24,
                  border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 12%, transparent)",
                  boxShadow: "0 20px 60px rgba(148,110,61,0.14), 0 4px 16px rgba(0,0,0,0.08)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.fotoPessoal}
                  alt="Dra. Joice Mazzini — Nutricionista especialista em TEA e TDAH"
                  loading="lazy"
                  decoding="async"
                  className="w-full block object-cover object-top"
                  style={{ aspectRatio: "4/5" }}
                />

                {/* Overlay gradiente base */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 100%)" }}
                />

                {/* Badge flutuante — mãe TEA */}
                <div
                  className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.6)", boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }}
                >
                  <Heart size={11} fill="var(--brand-rosa)" style={{ color: "var(--brand-rosa)", flexShrink: 0 }} aria-hidden="true" />
                  <span className="font-semibold" style={{ fontSize: 10, color: "var(--brand-cinza-escuro)", letterSpacing: "0.06em" }}>
                    Mãe do Frederico · TEA
                  </span>
                </div>
              </div>

              {/* Card CRN — fora da foto, canto inferior direito */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute z-20 rounded-2xl px-4 py-3"
                style={{
                  bottom: -16,
                  right: -8,
                  background: "white",
                  border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 14%, transparent)",
                  boxShadow: "0 8px 28px rgba(148,110,61,0.14)",
                }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} style={{ color: "var(--brand-blue)", flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--brand-dourado-escuro)" }}>Registro CFN</p>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "var(--brand-cinza-escuro)", marginTop: 1 }}>{CONFIG.crn}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Stats em linha */}
            <div
              className="flex items-center gap-0 w-full rounded-2xl overflow-hidden mt-6"
              style={{
                maxWidth: 440,
                border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 10%, transparent)",
                background: "white",
                boxShadow: "0 2px 12px rgba(148,110,61,0.06)",
              }}
            >
              {stats.map((s, i) => (
                <div
                  key={s.valor}
                  className="flex-1 flex flex-col items-center justify-center py-4 px-2"
                  style={{
                    borderRight: i < stats.length - 1 ? "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 8%, transparent)" : "none",
                  }}
                >
                  <span className="font-serif font-bold" style={{ fontSize: "clamp(1.3rem, 3vw, 1.7rem)", color: "var(--brand-dourado-escuro)", lineHeight: 1 }}>
                    {s.valor}
                  </span>
                  <span className="text-center mt-1 whitespace-pre-line" style={{ fontSize: 10, color: "var(--brand-cinza)", lineHeight: 1.4, letterSpacing: "0.04em" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ══════════════════════════════════
              COLUNA DIREITA — texto + credenciais
          ══════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65, delay: .15 }}
            className="flex flex-col gap-7 lg:pt-4"
          >
            {/* Eyebrow — oculto no mobile */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-7 h-px" style={{ background: "var(--brand-dourado-escuro)" }} aria-hidden="true" />
              <span className="font-bold tracking-[0.28em] uppercase" style={{ fontSize: 10, color: "var(--brand-dourado-escuro)" }}>
                Quem é a Dra. Joice
              </span>
            </div>

            {/* Título — oculto no mobile */}
            <h2 className="hidden lg:block font-serif" style={{ fontSize: "clamp(2.2rem, 4.8vw, 3.8rem)", fontWeight: 700, lineHeight: 1.05, color: "var(--brand-cinza-escuro)", hyphens: "none" }}>
              Especialista em TEA &amp; TDAH porque{" "}
              <em style={{ fontStyle: "italic", color: "var(--brand-dourado-escuro)" }}>viveu por dentro</em>
            </h2>

            {/* Divider */}
            <div style={{ height: 1, background: "linear-gradient(to right, var(--brand-dourado-escuro), color-mix(in srgb, var(--brand-dourado-claro) 50%, transparent) 60%, transparent)", maxWidth: 300 }} aria-hidden="true" />

            {/* Parágrafos */}
            <div className="flex flex-col gap-4">
              <p style={{ fontSize: "clamp(.9rem, 1.4vw, 1rem)", lineHeight: 1.82, color: "var(--brand-cinza)" }}>
                A Dra. Joice Mazzini é nutricionista clínica funcional com mais de 13 anos de experiência exclusiva no universo do neurodesenvolvimento. Ela entende as famílias que atende porque ela mesma é{" "}
                <strong style={{ color: "var(--brand-cinza-escuro)", fontWeight: 600 }}>mãe do Frederico, uma criança com TEA.</strong>
              </p>
              <p style={{ fontSize: "clamp(.9rem, 1.4vw, 1rem)", lineHeight: 1.82, color: "var(--brand-cinza)" }}>
                Essa vivência pessoal somada à formação técnica de ponta criou um olhar único: técnico, empático e verdadeiramente comprometido com a evolução de cada criança.
              </p>
            </div>

            {/* Credenciais em cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {credenciais.map(({ icon: Icon, texto }, i) => (
                <motion.div
                  key={texto}
                  initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * i }}
                  className="flex items-start gap-3 rounded-2xl p-4"
                  style={{
                    background: "white",
                    border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 9%, transparent)",
                    boxShadow: "0 2px 10px rgba(148,110,61,0.05)",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "color-mix(in srgb, var(--brand-blue) 9%, transparent)", border: "1px solid color-mix(in srgb, var(--brand-blue) 15%, transparent)" }}
                    aria-hidden="true"
                  >
                    <Icon size={14} style={{ color: "var(--brand-blue)" }} />
                  </div>
                  <span style={{ fontSize: "clamp(.8rem, 1.2vw, .88rem)", color: "var(--brand-cinza)", lineHeight: 1.55 }}>
                    {texto}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mt-1">
              <a
                href="#qualificacao"
                className="inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase whitespace-nowrap text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  fontSize: 11, letterSpacing: "0.18em", padding: "13px 28px", minHeight: 44,
                  background: "var(--brand-blue)",
                  boxShadow: "0 8px 24px color-mix(in srgb, var(--brand-blue) 35%, transparent)",
                }}
              >
                Agendar consulta
              </a>
              <a
                href={`https://wa.me/${CONFIG.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase whitespace-nowrap transition-all duration-200 border"
                style={{
                  fontSize: 11, letterSpacing: "0.18em", padding: "13px 24px", minHeight: 44,
                  color: "var(--brand-cinza-escuro)",
                  borderColor: "color-mix(in srgb, var(--brand-cinza) 25%, transparent)",
                }}
              >
                Falar no WhatsApp
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
