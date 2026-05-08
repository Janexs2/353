"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Gift } from "lucide-react"

export function Bonus() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'white', paddingTop: 'clamp(48px, 6vw, 120px)', paddingBottom: 'clamp(64px, 8vw, 120px)' }}
    >
      {/*  Efeitos de fundo premium  */}
      {/* Glows animados */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(116,170,104,0.04) 0%, transparent 65%)', top: -160, right: -120 }}
        animate={{ x: [0, -14, 0], y: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.05) 0%, transparent 65%)', bottom: -100, left: -80 }}
        animate={{ x: [0, 12, 0], y: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Watermark */}
      <div className="absolute pointer-events-none select-none" style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 200, fontWeight: 900, color: 'rgba(116,170,104,0.025)', textTransform: 'uppercase', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap', letterSpacing: '-.02em' }}>BÔNUS</div>

      {/* Linha topo verde */}
      <div className="absolute top-0 left-0 right-0" style={{ height: 2, background: 'linear-gradient(to right, #74aa68, rgba(116,170,104,0.3) 50%, transparent)' }} />

      {/* Linha fundo sutil */}
      <div className="absolute left-[10%] right-[10%]" style={{ bottom: 32, height: 0.5, background: 'linear-gradient(90deg, transparent, rgba(116,170,104,0.1), transparent)' }} />

      {/* Circles decorativos */}
      <div className="absolute pointer-events-none rounded-full" style={{ width: 180, height: 180, border: '1px solid rgba(116,170,104,0.04)', top: -50, left: -40 }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 100, height: 100, border: '1px solid rgba(148,110,61,0.03)', bottom: 40, right: 40 }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 60, height: 60, border: '1px solid rgba(116,170,104,0.05)', top: '40%', left: '48%' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(116,170,104,0.3))' }} />
          <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(116,170,104,0.04)', border: '1px solid rgba(116,170,104,0.15)' }}>
            <Gift className="w-3.5 h-3.5" style={{ color: '#74aa68' }} />
            <span className="text-[11px] font-bold tracking-[0.28em] uppercase" style={{ color: '#74aa68', fontFamily: 'var(--font-sans)' }}>Bônus exclusivo</span>
          </div>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, rgba(116,170,104,0.3))' }} />
        </motion.div>

        {/* Layout principal */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">

          {/*  Livro com efeitos premium  */}
          <motion.div
            className="flex-shrink-0 mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 24, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ rotate: 0, scale: 1.04, y: -4 }}
          >
            <div className="relative" style={{ width: 'clamp(140px, 22vw, 220px)' }}>
              {/* Sombra decorativa atrás */}
              <div
                className="absolute"
                style={{
                  inset: 0,
                  transform: 'translate(8px, 12px)',
                  borderRadius: 100,
                  background: 'rgba(116,170,104,0.12)',
                  filter: 'blur(8px)',
                  zIndex: 0,
                }}
              />
              {/* Borda decorativa deslocada */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: -6, left: -6, right: 6, bottom: 6,
                  border: '1.5px solid rgba(116,170,104,0.2)',
                  borderRadius: 100,
                  zIndex: 1,
                }}
              />
              {/* Livro */}
              <div className="relative overflow-hidden z-10" style={{ aspectRatio: '3/4', borderRadius: 100, boxShadow: '0 20px 50px rgba(116,170,104,0.2), 0 8px 20px rgba(0,0,0,0.1)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CONFIG.ebookImage}
                  alt="E-book Leites Vegetais para Crianças Atípicas"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                {/* Brilho diagonal sobre o livro */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 40%, rgba(255,255,255,0.04) 100%)', pointerEvents: 'none' }} />
              </div>
              {/* Badge GRÁTIS */}
              <motion.div
                className="absolute -top-4 -right-4 flex items-center justify-center text-xs font-bold z-20"
                style={{ width: 52, height: 52, borderRadius: '50%', background: '#74aa68', color: 'white', fontFamily: 'var(--font-sans)', boxShadow: '0 4px 18px rgba(116,170,104,0.4), 0 0 0 3px rgba(116,170,104,0.15)' }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                GRÁTIS
              </motion.div>
            </div>
          </motion.div>

          {/*  Conteúdo de texto  */}
          <motion.div
            className="flex-1 text-center lg:text-left flex flex-col gap-5"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Título */}
            <h2 className="font-serif uppercase leading-tight tracking-tight hyphens-none" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', color: '#1e3d2a' }}>
              LEITES VEGETAIS<br />
              PARA CRIANÇAS<br />
              <span style={{ color: '#74aa68' }}>ATÍPICAS</span>
            </h2>

            {/* Divider decorativo */}
            <div className="hidden lg:block" style={{ height: 1, background: 'linear-gradient(to right, rgba(116,170,104,0.2), rgba(148,110,61,0.1), transparent)', maxWidth: 280 }} />

            {/* Texto */}
            <p style={{ fontSize: 'clamp(14px, 1.4vw, 16px)', lineHeight: 1.8, color: 'var(--brand-cinza)', opacity: 0.82, fontFamily: 'var(--font-sans)' }}>
              Um e-book especialmente desenvolvido para crianças com alergias alimentares ou intolerância à lactose. Receitas práticas, nutritivas e adaptadas para a realidade de famílias atípicas.
            </p>

            {/* Tags premium — grid 2x2 mobile, flex desktop */}
            <div className="grid grid-cols-2 lg:flex lg:flex-wrap gap-2">
              {[
                { label: 'Receitas práticas', icon: '' },
                { label: 'Sem lactose', icon: '' },
                { label: 'Para crianças atípicas', icon: '' },
                { label: 'Download grátis', icon: '' },
              ].map((tag) => (
                <div
                  key={tag.label}
                  className="flex items-center gap-2"
                  style={{ padding: '8px 12px', borderRadius: 12, fontSize: 11, fontWeight: 500, background: 'rgba(116,170,104,0.06)', border: '1px solid rgba(116,170,104,0.18)', color: '#3d8a4e', fontFamily: 'var(--font-sans)' }}
                >
                  <span style={{ fontSize: 13, flexShrink: 0 }}>{tag.icon}</span>
                  <span>{tag.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col items-center lg:items-start gap-2">
              <a
                href={CONFIG.bonusLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center justify-center font-bold uppercase rounded-full text-white transition-all duration-300"
                style={{ padding: '14px 32px', fontSize: 13, letterSpacing: '0.16em', background: '#74aa68', boxShadow: '0 6px 24px rgba(116,170,104,0.35)', fontFamily: 'var(--font-sans)' }}
              >
                Quero o E-book Grátis
                <span className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" style={{ background: 'rgba(255,255,255,0.12)' }} />
                {/* Luz automática */}
                <span aria-hidden="true" style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
              </a>
              <p style={{ fontSize: 11, color: 'rgba(86,84,85,0.45)', fontFamily: 'var(--font-sans)' }}>
                Acesso imediato · Sem cadastro
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
