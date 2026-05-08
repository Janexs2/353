"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, ShieldCheck, Star } from "lucide-react"
import { CONFIG } from "@/lib/config"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: d },
  }),
}

/*
 * ARQUITETURA DESKTOP DEFINITIVA
 * ─────────────────────────────
 * A foto é absolute na <section> (top-0, bottom-0).
 * Largura e posição left calculadas via CSS para alinhar com
 * a coluna esquerda do max-w-7xl (1280px) centrado na tela:
 *
 *   left  = max(0px, (100vw - 1280px) / 2)
 *   width = min(50vw, (1280px / 2))
 *          = min(50vw, 640px)
 *
 * Isso garante que a foto começa no pixel 0 da seção (topo),
 * termina no pixel final (fundo), e se alinha perfeitamente
 * com a coluna esquerda do grid — sem depender de nenhum padding.
 */
export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Apresentação — Dra. Joice Mazzini"
      className="relative overflow-hidden"
      style={{ background: "var(--brand-creme)" }}
    >
      {/* ── Linha topo ── */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, var(--brand-blue) 0%, var(--brand-dourado-escuro) 45%, var(--brand-dourado-claro) 75%, transparent 100%)",
        }}
      />

      {/* ── Blobs decorativos ── */}
      <div aria-hidden="true" className="absolute pointer-events-none" style={{ right: -120, top: "10%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,148,162,0.07) 0%, transparent 70%)", filter: "blur(48px)" }} />
      <div aria-hidden="true" className="absolute pointer-events-none" style={{ left: -80, bottom: 0, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(237,216,150,0.09) 0%, transparent 70%)", filter: "blur(40px)" }} />

      {/* Peça de quebra-cabeça — canto superior direito, bem sutil */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://i.imgur.com/uNeYO16.png" alt="" aria-hidden="true"
        className="hidden lg:block absolute pointer-events-none"
        style={{ top: "5%", right: "2%", width: 160, height: 160, opacity: 0.06, objectFit: "contain", transform: "rotate(12deg)", zIndex: 1 }}
      />
      {/* Peça menor — canto inferior esquerdo da coluna de texto */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://i.imgur.com/uNeYO16.png" alt="" aria-hidden="true"
        className="hidden lg:block absolute pointer-events-none"
        style={{ bottom: "8%", right: "6%", width: 90, height: 90, opacity: 0.04, objectFit: "contain", transform: "rotate(-15deg)", zIndex: 1 }}
      />

      {/* ══════════════════════════════════════════
          FOTO DESKTOP — absolute na section
          top-0 / bottom-0 = ocupa toda a altura
          left e width calculados para alinhar com
          a coluna esquerda do max-w-7xl centrado
      ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute top-0 bottom-0 z-10"
        style={{
          /* left = metade do espaço fora do max-w-7xl (mínimo 0) */
          left: "max(0px, calc((100% - 80rem) / 2))",
          /* width = 55% do max-w-7xl — foto maior no desktop */
          width: "min(55%, calc(80rem * 0.55))",
        }}
      >
        <div className="relative w-full h-full">
          <Image
            src={CONFIG.fotoHero}
            alt="Dra. Joice Mazzini — Nutricionista especialista em TEA e TDAH"
            fill
            priority
            sizes="(min-width: 1024px) min(55vw, 704px), 0px"
            className="object-contain"
            style={{ objectPosition: "center bottom" }}
          />
        </div>

        {/* Badge inferior */}
        <div
          className="absolute bottom-8 left-6 z-20 inline-flex items-center gap-2 bg-white/85 backdrop-blur-sm px-3 py-1.5 rounded-full border shadow-sm"
          style={{ borderColor: "rgba(232,224,218,0.7)" }}
        >
          <Star size={11} fill="var(--brand-blue)" style={{ color: "var(--brand-blue)", flexShrink: 0 }} aria-hidden="true" />
          <span className="font-semibold uppercase" style={{ fontSize: 9, color: "var(--brand-cinza-escuro)", letterSpacing: "0.12em" }}>
            NUTRICIONISTA
          </span>
          <span aria-hidden="true" style={{ width: 1, height: 12, background: "rgba(86,84,85,0.25)", flexShrink: 0, display: "inline-block" }} />
          <span className="font-medium" style={{ fontSize: 9, color: "var(--brand-cinza)", letterSpacing: "0.06em" }}>
            Especialista em TEA &amp; TDAH
          </span>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          CONTEÚDO — max-w-7xl centrado
          No desktop: coluna direita via ml-[50%]
          No mobile: largura total
      ══════════════════════════════════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          className="flex flex-col gap-6 px-6 md:px-8 lg:ml-[50%] lg:pl-14 lg:pr-10"
          style={{
            paddingTop: "clamp(5rem, 10vw, 7rem)",
            paddingBottom: "clamp(3rem, 6vw, 5rem)",
          }}
        >

          {/* ── BLOCO MOBILE — foto + fade elegante ── */}
          <div
            className="block lg:hidden -mx-6 md:-mx-8"
            style={{ marginTop: "calc(-1 * clamp(5rem, 10vw, 7rem) + 2rem)" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85 }}
              className="relative w-full"
              style={{ height: "min(100vw, 460px)", zIndex: 1 }}
            >
              <Image
                src={CONFIG.fotoHero}
                alt="Dra. Joice Mazzini — Nutricionista especialista em TEA e TDAH"
                fill
                priority
                sizes="100vw"
                className="object-contain"
                style={{ objectPosition: "center top" }}
              />
              {/* Fade elegante na base — integra a foto ao fundo creme */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 pointer-events-none"
                style={{
                  height: "45%",
                  background: "linear-gradient(to top, var(--brand-creme) 0%, color-mix(in srgb, var(--brand-creme) 60%, transparent) 45%, transparent 100%)",
                  zIndex: 2,
                }}
              />
            </motion.div>
          </div>

          {/* Badge eyebrow — só desktop */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="hidden lg:block">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold tracking-[0.26em] uppercase border"
              style={{
                fontSize: 10,
                background: "color-mix(in srgb, var(--brand-blue) 18%, white)",
                borderColor: "color-mix(in srgb, var(--brand-blue) 55%, transparent)",
                color: "var(--brand-blue)",
              }}
            >
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--brand-blue)" }} />
              ESPECIALISTA EM TEA &amp; TDAH
            </span>
          </motion.div>

          {/* H1 — mobile com hierarquia de cores forte */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.1} className="flex flex-col gap-1">
            <h1
              className="font-serif"
              style={{ hyphens: "none", textWrap: "balance" }}
            >
              {/* Linha 1 — Museo 700, cinza escuro, uppercase */}
              <span
                className="block uppercase"
                style={{
                  fontSize: "clamp(2rem, 4.8vw, 3.6rem)",
                  fontWeight: 700,
                  color: "var(--brand-cinza-escuro)",
                  lineHeight: 1.05,
                  letterSpacing: "0.04em",
                }}
              >
                Seu filho pode evoluir
              </span>

              {/* Linha 2 — Museo 900, azul, uppercase, maior */}
              <span
                className="block uppercase"
                style={{
                  fontSize: "clamp(2.6rem, 6.5vw, 5rem)",
                  fontWeight: 900,
                  color: "var(--brand-blue)",
                  lineHeight: 1.0,
                  letterSpacing: "0.02em",
                }}
              >
                muito mais
              </span>
            </h1>
            <p
              className="font-serif"
              style={{
                fontSize: "clamp(1.05rem, 2.4vw, 1.65rem)",
                fontWeight: 500,
                color: "var(--brand-rosa)",
                lineHeight: 1.35,
                hyphens: "none",
              }}
            >
              Quando tratamos as possíveis implicações biológicas,{" "}
              <em style={{ fontStyle: "italic", color: "var(--brand-cinza-escuro)", opacity: 0.85 }}>
                não apenas os sintomas.
              </em>
            </p>
          </motion.div>

          {/* Divisória */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.18} aria-hidden="true"
            style={{ height: 1, background: "linear-gradient(to right, var(--brand-dourado-escuro), var(--brand-dourado-claro) 50%, transparent 100%)", maxWidth: 340 }}
          />

          {/* Subtítulo */}
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.22}
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.05rem)", color: "var(--brand-cinza-escuro)", lineHeight: 1.80, maxWidth: "52ch" }}
          >
            Sono ruim, seletividade, atraso na fala, crises, hiperatividade, alterações gastrointestinais —{" "}
            <strong style={{ color: "var(--brand-dourado-escuro)" }}>esses sinais não são apenas do autismo, eles são respostas do organismo e podem ser tratados.</strong>
          </motion.p>

          {/* Urgência */}
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0.30}
            className="flex items-center gap-2.5" style={{ fontSize: 12 }}
          >
            <span aria-hidden="true" className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "var(--brand-rosa)", boxShadow: "0 0 0 4px color-mix(in srgb, var(--brand-rosa) 18%, transparent)", animation: "pulseDot 2.2s ease-in-out infinite" }}
            />
            <strong style={{ color: "var(--brand-rosa)" }}>Agenda limitada</strong>
            <span style={{ color: "var(--brand-cinza-escuro)" }}>— vagas reduzidas por mês</span>
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.38} className="flex flex-col sm:flex-row gap-3">
            <a href="#qualificacao"
              className="cta-btn inline-flex items-center justify-center gap-2.5 rounded-full font-bold uppercase text-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              style={{ fontSize: 11, letterSpacing: "0.18em", padding: "14px 28px", minHeight: 44, background: "var(--brand-blue)", boxShadow: "0 8px 24px color-mix(in srgb, var(--brand-blue) 38%, transparent)" }}
            >
              Quero entender as causas
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a href="#sobre"
              className="inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase transition-all duration-200 border whitespace-nowrap"
              style={{ fontSize: 11, letterSpacing: "0.18em", padding: "14px 24px", minHeight: 44, color: "var(--brand-blue)", borderColor: "color-mix(in srgb, var(--brand-blue) 35%, transparent)" }}
            >
              Conhecer a Dra. Joice
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.46} className="flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {["var(--brand-rosa)", "var(--brand-blue)", "var(--brand-dourado-escuro)", "var(--brand-blue-soft)"].map((bg, i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white font-bold" style={{ background: bg, fontSize: 9, zIndex: 4 - i }}>
                  {["M", "A", "J", "L"][i]}
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: "var(--brand-cinza-escuro)" }}>
              <strong style={{ color: "var(--brand-dourado-escuro)" }}>+500 famílias</strong>{" "}
              já transformaram a saúde dos filhos
            </p>
          </motion.div>

          {/* CRN */}
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0.52} className="flex items-center gap-2 pt-1">
            <ShieldCheck size={13} aria-hidden="true" style={{ color: "var(--brand-blue)", flexShrink: 0 }} />
            <span className="font-semibold tracking-[0.12em] uppercase" style={{ fontSize: 10, color: "var(--brand-cinza)" }}>
              {CONFIG.crn} · Nutricionista Registrada · CFN
            </span>
          </motion.div>

        </div>
      </div>

    </section>
  )
}
