"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const pilares = [
  { num: "01", label: "Cognição", desc: "Melhora da função cognitiva e aprendizado" },
  { num: "02", label: "Foco", desc: "Atenção e concentração sustentadas" },
  { num: "03", label: "Comportamento", desc: "Redução de crises e regulação emocional" },
  { num: "04", label: "Intestino", desc: "Eixo intestino-cérebro equilibrado" },
]

const tags = ['neurológico', 'foco', 'nutrição', 'intestino', 'TEA', 'TDAH']

export function Neurosuplementacao() {
  return (
    <section className="relative overflow-hidden" style={{ background: 'white', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(48px, 6vw, 120px)' }}>
      {/* Linha lateral ouro */}
      <div className="absolute top-0 left-0 w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(148,110,61,0.3), transparent)' }} />

      {/* Glows de fundo */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,148,162,0.04) 0%, transparent 70%)', top: -120, right: -100 }}
        animate={{ x: [0, -12, 0], y: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.04) 0%, transparent 70%)', bottom: -80, left: -80 }}
        animate={{ x: [0, 10, 0], y: [0, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/*  HEADER: Opção A — eyebrow inline com linha azul  */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-5 h-px" style={{ background: 'var(--brand-blue)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-blue)' }} />
            <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: '0.32em', color: 'var(--brand-blue)', fontFamily: 'var(--font-sans)' }}>
              Metodologia exclusiva
            </span>
          </div>

          {/* Título — largura total */}
          <motion.h2
            className="font-serif uppercase leading-tight tracking-tight hyphens-none mb-6"
            style={{ fontSize: 'clamp(1.6rem, 5.5vw, 4rem)', color: 'var(--brand-cinza)', wordBreak: 'break-word', overflowWrap: 'break-word' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            COM A{' '}
            <span style={{ color: 'var(--brand-blue)', display: 'inline-block', maxWidth: '100%' }}>NEURO&shy;SUPLE&shy;MENTAÇÃO</span>
          </motion.h2>

          {/* Parágrafo abaixo com linha azul à esquerda */}
          <motion.p
            className="text-base leading-relaxed max-w-2xl"
            style={{ color: 'var(--brand-cinza)', fontFamily: 'var(--font-sans)', borderLeft: '2px solid rgba(90,148,162,0.25)', paddingLeft: 16 }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Uma estratégia nutricional voltada para o equilíbrio e desempenho neurológico. Utilizamos vitaminas, minerais, ácidos graxos essenciais, aminoácidos e outros nutrientes fundamentais para favorecer o funcionamento saudável do cérebro.
          </motion.p>
        </motion.div>

        {/*  PILARES  */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          {pilares.map((p, i) => (
            <motion.div
              key={p.num}
              className="relative flex flex-col gap-3 p-5 md:p-6 rounded-[20px] overflow-hidden"
              style={{
                background: 'white',
                border: '1px solid rgba(90,148,162,0.14)',
                boxShadow: '0 4px 20px rgba(90,148,162,0.04), 0 1px 4px rgba(0,0,0,0.04)',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: '0 12px 36px rgba(148,110,61,0.16)' }}
            >
              {/* Barra azul no topo — conecta com o eyebrow */}
              <div className="absolute top-0 left-0 right-0" style={{ height: 2.5, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))' }} />
              <span className="font-serif font-bold leading-none select-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'rgba(90,148,162,0.06)', lineHeight: 1, marginBottom: -8 }}>
                {p.num}
              </span>
              <h3 className="font-bold uppercase tracking-widest" style={{ color: 'var(--brand-blue)', fontFamily: 'var(--font-sans)', fontSize: 'clamp(12px, 1.5vw, 14px)', letterSpacing: '0.1em', fontWeight: 700 }}>
                {p.label}
              </h3>
              <div style={{ height: 1, background: 'linear-gradient(to right, rgba(90,148,162,0.2), transparent)' }} />
              <p style={{ fontSize: 13, lineHeight: 1.65, color: 'var(--brand-cinza)', fontFamily: 'var(--font-sans)', opacity: 0.85 }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/*  BLOCO PREMIUM — redesenhado  */}
        <motion.div
          className="rounded-[20px] overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #2e2c2d 0%, #3a3839 100%)', border: '1px solid rgba(255,255,255,0.04)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Faixa azul no topo — consistência com os pilares */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2.5, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))', zIndex: 2 }} />

          {/* Glow azul de fundo */}
          <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,148,162,0.04) 0%, transparent 70%)', top: -100, right: -100, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.03) 0%, transparent 70%)', bottom: -60, left: -60, pointerEvents: 'none' }} />

          {/*  MOBILE  */}
          <div className="md:hidden flex flex-col relative overflow-hidden">
            <div style={{ position: 'absolute', width: 160, height: 160, borderRadius: '50%', border: '1px solid rgba(237,216,150,0.04)', top: -40, left: -40, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', width: 90, height: 90, borderRadius: '50%', border: '1px solid rgba(90,148,162,0.1)', bottom: 20, right: -20, pointerEvents: 'none' }} />

            {/* Logo centralizada + eyebrow centralizado abaixo */}
            <div className="flex flex-col items-center" style={{ padding: '28px 24px 20px', gap: 12 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.imgur.com/oY7WyGt.png" alt="Neurosuplementação" style={{ height: 130, width: 'auto', objectFit: 'contain', display: 'block' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 18, height: 1, background: 'rgba(90,148,162,0.4)' }} />
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--brand-dourado-claro)', flexShrink: 0 }} />
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brand-blue)', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}>
                  Metodologia exclusiva
                </span>
                <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--brand-dourado-claro)', flexShrink: 0 }} />
                <div style={{ width: 18, height: 1, background: 'rgba(90,148,162,0.4)' }} />
              </div>
            </div>

            {/* Divisor degradê */}
            <div style={{ height: 1, background: 'linear-gradient(to right, transparent, rgba(90,148,162,0.35) 30%, rgba(148,110,61,0.3) 70%, transparent)', margin: '0 24px' }} />

            <div className="flex flex-col" style={{ padding: '22px 24px 28px' }}>

              {/* Título */}
              <p style={{ fontFamily: 'var(--font-serif, Georgia, serif)', fontSize: 22, color: 'white', lineHeight: 1.3, marginBottom: 14 }}>
                Cada suplemento com uma{' '}
                <span style={{ color: 'var(--brand-dourado-claro)' }}>razão clínica.</span>
              </p>

              {/* Descrição com borda azul lateral */}
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontFamily: 'var(--font-sans)', borderLeft: '2px solid color-mix(in srgb, var(--brand-blue) 0.4)', paddingLeft: 14, marginBottom: 22 }}>
                Uma estratégia nutricional individualizada, baseada em evidências, para crianças e adultos com TEA e TDAH.
              </p>

              {/* Divisor */}
              <div style={{ height: 1, background: 'linear-gradient(to right, rgba(90,148,162,0.25), rgba(148,110,61,0.2), transparent)', marginBottom: 22 }} />

              {/* CTA */}
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center justify-center w-full font-bold uppercase rounded-full text-white"
                style={{ fontSize: 12, letterSpacing: '0.16em', padding: '16px 24px', background: 'var(--brand-blue)', boxShadow: '0 6px 20px rgba(90,148,162,0.4)', fontFamily: 'var(--font-sans)' }}
              >
                Quero Saber Mais
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
                {/* Luz automática */}
                <span aria-hidden="true" style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
              </a>
            </div>
          </div>

          {/*  DESKTOP  */}
          <div className="hidden md:grid md:grid-cols-2">

            {/* Coluna esq — logo */}
            <div
              className="flex items-center justify-center relative overflow-hidden"
              style={{ padding: 'clamp(32px, 6vw, 52px)', minHeight: 'clamp(200px, 28vw, 280px)', background: 'linear-gradient(135deg, rgba(148,110,61,0.05) 0%, transparent 60%)', borderRight: '1px solid rgba(255,255,255,0.04)' }}
            >
              {/* Linha ouro esquerda */}
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, transparent, rgba(148,110,61,0.35), transparent)', pointerEvents: 'none' }} />
              {/* Circles */}
              <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(237,216,150,0.04)', top: -60, left: -60, pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', width: 110, height: 110, borderRadius: '50%', border: '1px solid rgba(90,148,162,0.04)', bottom: -20, right: -20, pointerEvents: 'none' }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.imgur.com/oY7WyGt.png" alt="Neurosuplementação" style={{ position: 'relative', zIndex: 1, height: 'clamp(240px, 30vw, 340px)', width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }} />
            </div>

            {/* Coluna dir — conteúdo redesenhado */}
            <div className="flex flex-col" style={{ padding: 'clamp(28px, 4vw, 44px)', gap: 0 }}>

              {/* Topo: eyebrow + título + corpo */}
              <div className="flex flex-col gap-3 flex-1 justify-center">
                <div className="flex items-center gap-2">
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--brand-blue-soft)', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brand-dourado-claro)', fontFamily: 'var(--font-sans)' }}>Metodologia exclusiva</span>
                </div>

                <p style={{ fontFamily: 'var(--font-serif, Georgia, serif)', fontSize: 'clamp(17px, 2.2vw, 23px)', color: 'white', lineHeight: 1.35 }}>
                  Cada suplemento com uma <span style={{ color: 'var(--brand-dourado-claro)' }}>razão clínica.</span>
                </p>

                <p style={{ fontSize: 'clamp(12px, 1.3vw, 14px)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, fontFamily: 'var(--font-sans)' }}>
                  Uma estratégia nutricional individualizada, baseada em evidências, para crianças e adultos com TEA e TDAH.
                </p>

                {/* Tags em grid 3 cols */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
                  {tags.map((label) => (
                    <span key={label} style={{ background: 'rgba(90,148,162,0.2)', border: '1px solid color-mix(in srgb, var(--brand-blue) 0.32)', color: 'var(--brand-blue-soft)', fontSize: 11, padding: '5px 4px', borderRadius: 160, fontFamily: 'var(--font-sans)', textAlign: 'center', letterSpacing: '0.02em' }}>{label}</span>
                  ))}
                </div>
              </div>

              {/* Divisória azul */}
              <div style={{ height: 1, background: 'rgba(90,148,162,0.2)', margin: '20px 0' }} />

              {/* Rodapé CTA — layout horizontal premium */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontFamily: 'var(--font-sans)', letterSpacing: '0.1em', marginBottom: 2 }}>PRÓXIMO PASSO</div>
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-sans)' }}>Agende sua consulta</div>
                </div>
                <a
                  href={CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center justify-center font-bold uppercase rounded-full text-white flex-shrink-0 transition-all duration-300"
                  style={{ fontSize: 11, letterSpacing: '0.16em', padding: '12px 24px', background: 'var(--brand-blue)', boxShadow: '0 4px 18px rgba(90,148,162,0.45)', fontFamily: 'var(--font-sans)' }}
                >
                  Quero Saber Mais
                  <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
                {/* Luz automática */}
                <span aria-hidden="true" style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
                </a>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
