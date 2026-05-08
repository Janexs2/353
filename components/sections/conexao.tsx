"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const clinico = [
  "Histórico clínico completo",
  "Exames laboratoriais",
  "Sintomas gastrointestinais",
  "Necessidade de suplementação",
]

const comportamental = [
  "Comportamento alimentar",
  "Rotina da família",
  "Sensibilidades sensoriais",
  "Sono e comportamento",
]

const timeline = [
  { num: "1", label: "Consulta", desc: "Avaliação completa e individualizada" },
  { num: "2", label: "Plano", desc: "Protocolo personalizado para a família" },
  { num: "3", label: "Acompanhamento", desc: "Suporte contínuo via WhatsApp" },
]

export function Conexao() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'var(--brand-creme)',
        paddingTop: 'clamp(48px, 6vw, 120px)',
        paddingBottom: 'clamp(48px, 6vw, 120px)',
      }}
    >
      {/* Efeitos de fundo */}
      <motion.div className="absolute pointer-events-none" style={{ width: 440, height: 440, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,148,162,0.04) 0%, transparent 70%)', top: -160, right: -140 }} animate={{ x: [0,-12,0], y: [0,10,0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute pointer-events-none" style={{ width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.04) 0%, transparent 70%)', bottom: -100, left: -80 }} animate={{ x: [0,10,0], y: [0,-8,0] }} transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="absolute pointer-events-none select-none" style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 200, fontWeight: 700, color: 'rgba(148,110,61,0.03)', textTransform: 'uppercase', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap', letterSpacing: '-.02em' }}>CONSULTA</div>
      <div className="absolute top-0 left-0 right-0" style={{ height: 2, background: 'linear-gradient(90deg, transparent, rgba(90,148,162,0.4) 30%, rgba(148,110,61,0.3) 70%, transparent)' }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 180, height: 180, border: '1px solid rgba(90,148,162,0.04)', top: -50, left: -40 }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 100, height: 100, border: '1px solid rgba(148,110,61,0.04)', bottom: 40, right: 40 }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-10 lg:mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-5 h-px" style={{ background: 'var(--brand-dourado-escuro)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-dourado-escuro)' }} />
            <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--brand-dourado-escuro)', fontFamily: 'var(--font-sans)' }}>Como funciona</span>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-dourado-escuro)' }} />
            <div className="w-5 h-px" style={{ background: 'var(--brand-dourado-escuro)' }} />
          </div>
          <h2 className="font-serif uppercase tracking-tight mb-4" style={{ color: 'var(--brand-cinza)', fontSize: 'clamp(2rem, 5vw, 3.8rem)', lineHeight: 0.95 }}>
            CONSULTA <span style={{ color: 'var(--brand-blue)' }}>INDIVIDUALIZADA</span>
          </h2>
          <p className="max-w-md mx-auto" style={{ fontSize: 16, color: 'rgba(86,84,85,0.75)', fontFamily: 'var(--font-sans)', lineHeight: 1.75 }}>
            Cada criança é única, cada indivíduo é único. Por isso, o plano também precisa ser.
          </p>
        </motion.div>

        {/*  LINHA SUPERIOR: 3 colunas  */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          {/* Bloco Clínico */}
          <motion.div
            className="rounded-[20px] overflow-hidden relative flex flex-col"
            style={{ background: 'white', border: '1px solid rgba(90,148,162,0.06)', boxShadow: '0 4px 24px rgba(90,148,162,0.04), 0 1px 4px rgba(0,0,0,0.04)' }}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(90,148,162,0.05)' }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))' }} />
            <div className="px-5 pt-6 pb-4" style={{ borderBottom: '1px solid rgba(90,148,162,0.04)' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(90,148,162,0.55)', fontFamily: 'var(--font-sans)', marginBottom: 5 }}>Área</div>
              <div style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 'clamp(22px, 2.2vw, 28px)', fontWeight: 700, color: 'var(--brand-cinza)', fontStyle: 'italic', lineHeight: 1.1 }}>Clínico</div>
            </div>
            <div className="flex flex-col gap-3 px-5 py-4 flex-1">
              {clinico.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-blue)', flexShrink: 0, marginTop: 5 }} />
                  <span style={{ fontSize: 'clamp(14px, 1.4vw, 16px)', color: 'var(--brand-cinza)', fontFamily: 'var(--font-sans)', lineHeight: 1.55, opacity: 0.9 }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto px-5 py-4" style={{ borderTop: '1px solid rgba(90,148,162,0.04)', background: 'rgba(90,148,162,0.03)' }}>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(86,84,85,0.45)', fontFamily: 'var(--font-sans)' }}>Especialidade</div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 18, color: 'var(--brand-dourado-escuro)', fontWeight: 700 }}>13+</span>
                  <span style={{ fontSize: 10, color: 'rgba(86,84,85,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginLeft: 4, fontFamily: 'var(--font-sans)' }}>anos exp.</span>
                </div>
              </div>
              <div style={{ background: 'rgba(90,148,162,0.1)', border: '1px solid rgba(90,148,162,0.2)', color: 'var(--brand-blue)', fontSize: 12, padding: '8px 14px', borderRadius: 16, fontFamily: 'var(--font-sans)', fontWeight: 700, display: 'inline-block' }}>
                Neurosuplementação
              </div>
            </div>
          </motion.div>

          {/* Bloco Comportamental */}
          <motion.div
            className="rounded-[20px] overflow-hidden relative flex flex-col"
            style={{ background: 'white', border: '1px solid rgba(90,148,162,0.06)', boxShadow: '0 4px 24px rgba(90,148,162,0.04), 0 1px 4px rgba(0,0,0,0.04)' }}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(90,148,162,0.05)' }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))' }} />
            <div className="px-5 pt-6 pb-4" style={{ borderBottom: '1px solid rgba(90,148,162,0.04)' }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(90,148,162,0.55)', fontFamily: 'var(--font-sans)', marginBottom: 5 }}>Área</div>
              <div style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 'clamp(22px, 2.2vw, 28px)', fontWeight: 700, color: 'var(--brand-cinza)', fontStyle: 'italic', lineHeight: 1.1 }}>Comportamental</div>
            </div>
            <div className="flex flex-col gap-3 px-5 py-4 flex-1">
              {comportamental.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-blue)', flexShrink: 0, marginTop: 5 }} />
                  <span style={{ fontSize: 'clamp(14px, 1.4vw, 16px)', color: 'var(--brand-cinza)', fontFamily: 'var(--font-sans)', lineHeight: 1.55, opacity: 0.9 }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto px-5 py-4" style={{ borderTop: '1px solid rgba(90,148,162,0.04)', background: 'rgba(90,148,162,0.03)' }}>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'rgba(86,84,85,0.45)', fontFamily: 'var(--font-sans)' }}>Especialidade</div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 18, color: 'var(--brand-dourado-escuro)', fontWeight: 700 }}>500+</span>
                  <span style={{ fontSize: 10, color: 'rgba(86,84,85,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', marginLeft: 4, fontFamily: 'var(--font-sans)' }}>famílias</span>
                </div>
              </div>
              <div style={{ background: 'rgba(90,148,162,0.1)', border: '1px solid rgba(90,148,162,0.2)', color: 'var(--brand-blue)', fontSize: 12, padding: '8px 14px', borderRadius: 16, fontFamily: 'var(--font-sans)', fontWeight: 700, display: 'inline-block' }}>
                TEA & TDAH
              </div>
            </div>
          </motion.div>

          {/* Card Dra. */}
          <motion.div
            className="rounded-[20px] overflow-hidden relative flex flex-col"
            style={{ background: 'white', border: '1px solid rgba(90,148,162,0.06)', boxShadow: '0 4px 24px rgba(90,148,162,0.04), 0 1px 4px rgba(0,0,0,0.04)' }}
            whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(90,148,162,0.05)' }}
            transition={{ duration: 0.3 }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))', zIndex: 2 }} />

            {/* Foto */}
            <div className="relative overflow-hidden flex-shrink-0" style={{ height: 'clamp(140px, 16vw, 180px)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://i.imgur.com/ijoXAgF.jpeg"
                alt="Dra. Joice L. Mazzini"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.75) 100%)' }} />
              <div style={{ position: 'absolute', bottom: 10, left: 12, right: 10, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 6 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'white', letterSpacing: '0.03em', lineHeight: 1.2 }}>Dra. Joice L. Mazzini</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2, fontFamily: 'var(--font-sans)' }}>Nutricionista · CRN 10 39 12</div>
                </div>
                <div style={{ background: 'rgba(90,148,162,0.9)', border: '1px solid color-mix(in srgb, var(--brand-blue) 0.7)', color: 'var(--brand-blue-soft)', fontSize: 11, padding: '4px 10px', borderRadius: 160, whiteSpace: 'nowrap', flexShrink: 0 }}>
                  TEA & TDAH
                </div>
              </div>
            </div>

            {/* Quote */}
            <div className="flex flex-col gap-2 flex-1 px-5 py-4">
              <div style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 22, color: 'rgba(90,148,162,0.45)', lineHeight: 1 }}>&ldquo;</div>
              <p style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 'clamp(16px, 4.2vw, 18px)', color: 'var(--brand-cinza-escuro)', fontStyle: 'italic', lineHeight: 1.65, fontWeight: 500 }}>
                Atendimento além da planilha alimentar. Cada consulta considera o contexto da família.
              </p>
            </div>

            {/* CTA — visível apenas no mobile */}
            <div className="md:hidden flex items-center justify-between gap-3 px-5 py-4" style={{ background: 'rgba(90,148,162,0.04)', borderTop: '1px solid rgba(90,148,162,0.04)' }}>
              <span style={{ fontSize: 13, color: 'rgba(86,84,85,0.78)', lineHeight: 1.55, fontFamily: 'var(--font-sans)' }}>Pronto para<br />começar?</span>
              <a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center justify-center font-bold uppercase rounded-full text-white flex-shrink-0"
                style={{ background: 'var(--brand-blue)', boxShadow: '0 4px 14px rgba(90,148,162,0.25)', fontFamily: 'var(--font-sans)', fontSize: 13, letterSpacing: '0.1em', padding: '12px 22px' }}
              >
                Agendar Consulta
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
          </motion.div>

        </motion.div>

        {/*  TIMELINE ANIMADA  */}
        <motion.div
          className="rounded-[20px] overflow-hidden relative"
          style={{ background: 'white', border: '1px solid rgba(90,148,162,0.06)', boxShadow: '0 4px 24px rgba(90,148,162,0.06)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))' }} />

          <div className="flex items-center gap-3 px-6 py-4" style={{ borderBottom: '1px solid rgba(90,148,162,0.04)' }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-dourado-escuro)' }} />
            <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: '0.32em', color: 'var(--brand-dourado-escuro)', fontFamily: 'var(--font-sans)' }}>Como acontece</span>
          </div>

          <div className="grid grid-cols-3 relative px-8 py-6" style={{ gap: 0 }}>

            {/* Trilho base */}
            <div style={{ position: 'absolute', top: 'calc(1.5rem + 13px)', left: 'calc(16.66% + 14px)', right: 'calc(16.66% + 14px)', height: 2, background: 'rgba(90,148,162,0.04)', borderRadius: 2, zIndex: 0 }} />

            {/* Linha animada */}
            <motion.div
              style={{ position: 'absolute', top: 'calc(1.5rem + 13px)', left: 'calc(16.66% + 14px)', right: 'calc(16.66% + 14px)', height: 2, borderRadius: 2, background: 'linear-gradient(to right, #5a94a2, #5a94a2)', boxShadow: '0 0 10px color-mix(in srgb, var(--brand-blue) 0.5)', zIndex: 1, originX: 0, scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: 0.6, ease: 'easeInOut' }}
            />

            {timeline.map((step, i) => (
              <div key={step.num} className="flex flex-col items-center gap-3 relative z-10 px-2">
                <motion.div
                  className="flex items-center justify-center font-serif font-semibold flex-shrink-0"
                  initial={{ background: 'rgba(90,148,162,0.1)', boxShadow: 'none', scale: 1 }}
                  whileInView={{ background: 'var(--brand-blue)', boxShadow: '0 0 0 4px rgba(90,148,162,0.06), 0 0 18px rgba(90,148,162,0.35)', scale: [1, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.55 }}
                  style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid rgba(90,148,162,0.04)', color: 'white', fontSize: 11 }}
                >
                  {step.num}
                </motion.div>
                <motion.span
                  className="font-semibold text-center"
                  initial={{ opacity: 0.3 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.55 }}
                  style={{ fontSize: 'clamp(14px, 1.6vw, 16px)', color: 'var(--brand-cinza)', fontFamily: 'var(--font-sans)', lineHeight: 1.2 }}
                >
                  {step.label}
                </motion.span>
                <motion.span
                  className="text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 1.0 + i * 0.55 }}
                  style={{ fontSize: 'clamp(12px, 1.3vw, 14px)', color: 'rgba(86,84,85,0.78)', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}
                >
                  {step.desc}
                </motion.span>
              </div>
            ))}
          </div>
        </motion.div>

        {/*  CTA FULL-WIDTH — apenas desktop, abaixo da timeline  */}
        <motion.div
          className="hidden md:flex justify-center mt-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden flex items-center justify-center font-bold uppercase text-white rounded-[20px]"
            style={{
              background: 'var(--brand-blue)',
              boxShadow: '0 6px 28px rgba(90,148,162,0.32)',
              fontFamily: 'var(--font-sans)',
              fontSize: 14,
              letterSpacing: '0.18em',
              padding: '22px 0',
              width: '60%',
            }}
          >
            Agendar Minha Consulta
            <span className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-out opacity-10" />
                {/* Luz automática */}
                <span aria-hidden="true" style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
                <span style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.12) 40%, rgba(255,255,255,0.32) 50%, rgba(255,255,255,0.12) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
              </span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
