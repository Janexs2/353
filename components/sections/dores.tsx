"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const sintomas = [
  { texto: "Não fala ou fala pouco para a idade",       icone: "💬" },
  { texto: "Sono fragmentado e despertares noturnos",   icone: "🌙" },
  { texto: "Seletividade alimentar intensa",            icone: "🍽️" },
  { texto: "Crises de comportamento frequentes",        icone: "⚡" },
  { texto: "Dificuldade de foco e atenção",             icone: "🎯" },
  { texto: "Constipação ou diarreia recorrente",        icone: "🫁" },
  { texto: "Hiperatividade ou agitação excessiva",      icone: "🔄" },
  { texto: "Não evolui nas terapias como esperado",     icone: "📈" },
]

export function Dores() {
  return (
    <section className="relative overflow-hidden">

      {/* Faixa azul no topo */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none" style={{ height: 3, background: 'linear-gradient(to right, #5a94a2, #5a94a2, color-mix(in srgb, var(--brand-blue) 0))' }} />

      {/* Fundo */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(160deg, color-mix(in srgb, var(--brand-cinza-escuro) 110%, #3a3839) 0%, var(--brand-cinza-escuro) 100%)' }} />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: "256px" }} />

      {/* Glows */}
      <motion.div className="absolute pointer-events-none" style={{ width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,148,162,0.04) 0%, transparent 70%)', top: -120, right: -100 }} animate={{ x: [0,-12,0], y: [0,10,0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="absolute pointer-events-none" style={{ width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.03) 0%, transparent 70%)', bottom: -80, left: -60 }} animate={{ x: [0,10,0], y: [0,-8,0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />

      {/* Circles decorativos */}
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none" style={{ border: '1.5px solid rgba(237,216,150,0.05)' }} />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full pointer-events-none" style={{ border: '1.5px solid rgba(90,148,162,0.05)' }} />

      {/* Watermark */}
      <div className="absolute pointer-events-none select-none" style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 180, fontWeight: 900, color: 'rgba(255,255,255,0.012)', textTransform: 'uppercase', bottom: -20, right: -10, whiteSpace: 'nowrap', letterSpacing: '-.02em' }}>SOZINHO</div>

      {/* DESKTOP: eyebrow + título full-width FORA do container */}
      <div className="hidden md:block relative z-10 max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16" style={{ paddingTop: 'clamp(48px, 7vw, 120px)' }}>
        <motion.div className="flex items-center gap-3 mb-6" initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="w-5 h-px" style={{ background: 'var(--brand-dourado-claro)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-dourado-claro)' }} />
          <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--brand-dourado-claro)' }}>A raiz do problema</span>
        </motion.div>

        <motion.div className="mb-6" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="font-serif uppercase" style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2.2rem)', fontWeight: 500, color: 'rgba(244,239,236,0.75)', lineHeight: 1.1, letterSpacing: '0.02em' }}>Se você sente que já tentou de tudo…</div>
          <div className="font-serif uppercase" style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)', fontWeight: 700, color: 'var(--brand-dourado-claro)', lineHeight: 1, letterSpacing: '-0.01em' }}>NÃO ESTÁ SOZINHO.</div>
        </motion.div>

        <motion.div className="mb-4" style={{ height: 1, background: 'linear-gradient(to right, rgba(237,216,150,0.03), rgba(90,148,162,0.2), transparent)' }} initial={{ opacity: 0, scaleX: 0.3 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10" style={{ paddingBottom: 'clamp(48px, 6vw, 100px)' }}>
        <div className="md:hidden" style={{ paddingTop: 'clamp(48px, 7vw, 120px)' }} />

        {/* ══════════ MOBILE ══════════ */}
        <div className="md:hidden flex flex-col gap-8">

          {/* Eyebrow mobile */}
          <motion.div className="flex items-center gap-3" initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="w-5 h-px" style={{ background: 'var(--brand-dourado-claro)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--brand-dourado-claro)' }} />
            <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: '0.3em', color: 'var(--brand-dourado-claro)' }}>A raiz do problema</span>
          </motion.div>

          <motion.h2 className="font-serif uppercase leading-none tracking-tight" style={{ color: 'var(--brand-creme)', fontSize: 'clamp(2.2rem, 9vw, 3.5rem)', hyphens: 'none' }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            Se você sente que<br />já tentou de tudo…<br />
            <span style={{ color: 'var(--brand-dourado-claro)' }}>não está sozinho.</span>
          </motion.h2>

          <p style={{ fontSize: 14, lineHeight: 1.75, color: 'rgba(244,239,236,0.78)' }}>
            Seu filho não fala, não dorme, tem crises ou não evolui como esperado — e ninguém explica o porquê. O que geralmente está sendo ignorado são as causas orgânicas: intestino, inflamação, deficiências nutricionais.
          </p>

          {/* ── Card sintomas mobile premium ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-2xl overflow-hidden"
            style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(90,148,162,0.2)', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
          >
            {/* Header do card */}
            <div style={{ height: 2, background: 'linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.2))' }} />
            <div className="px-5 pt-5 pb-3 flex items-center gap-2">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-rosa)', flexShrink: 0, display: 'inline-block' }} />
              <span className="font-bold uppercase" style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--brand-rosa)' }}>
                Seu filho apresenta algum desses sinais?
              </span>
            </div>

            {/* Lista de sintomas */}
            <div className="px-4 pb-4 flex flex-col gap-2">
              {sintomas.map((s, i) => (
                <motion.div
                  key={s.texto}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.04 * i }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                    style={{ background: 'rgba(90,148,162,0.15)', border: '1px solid rgba(90,148,162,0.2)' }}
                    aria-hidden="true"
                  >
                    {s.icone}
                  </span>
                  <span style={{ fontSize: 13.5, color: 'rgba(244,239,236,0.85)', lineHeight: 1.4 }}>
                    {s.texto}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Rodapé do card */}
            <div className="px-5 py-4" style={{ borderTop: '1px solid rgba(90,148,162,0.15)', background: 'rgba(90,148,162,0.06)' }}>
              <p style={{ fontSize: 12, color: 'rgba(244,239,236,0.5)', lineHeight: 1.65, fontStyle: 'italic' }}>
                Esses sinais têm causas biológicas investigáveis. A nutrição funcional pode ajudar.
              </p>
            </div>
          </motion.div>

          {/* Quote */}
          <div className="pl-5" style={{ borderLeft: '2px solid #5a94a2' }}>
            <p className="font-serif italic leading-snug" style={{ color: 'var(--brand-dourado-claro)', fontSize: 'clamp(1rem, 2vw, 1.4rem)' }}>
              &ldquo;Eu não trato o autismo.<br />Eu trato a criança, adolescente e adulto autista.&rdquo;
            </p>
            <p className="mt-3 font-bold uppercase" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(237,216,150,0.55)' }}>— Dra. Joice Mazzini</p>
          </div>

          {/* CTA mobile */}
          <a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center w-full px-10 py-4 font-bold tracking-widest uppercase rounded-full text-white"
            style={{ fontSize: 13, background: 'var(--brand-blue)', boxShadow: '0 4px 16px rgba(90,148,162,0.25)' }}
          >
            Quero investigar a causa
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
            <span aria-hidden="true" style={{ position: 'absolute', top: 0, left: '-75%', width: '50%', height: '100%', background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)', animation: 'btnShine 2.8s ease-in-out infinite', pointerEvents: 'none' }} />
          </a>
        </div>

        {/* ══════════ DESKTOP ══════════ */}
        <div className="hidden md:block">
          <div className="grid grid-cols-2 gap-14 lg:gap-20 items-start">

            {/* Esquerda: texto + quote + CTA */}
            <div className="flex flex-col gap-7">
              <motion.p style={{ fontSize: 'clamp(14px, 1.4vw, 16px)', lineHeight: 1.8, color: 'rgba(244,239,236,0.65)' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                Seu filho não fala, não dorme, tem crises ou não evolui como esperado — e ninguém explica o porquê. Muitas famílias chegam até mim depois de anos em terapias sem o resultado esperado. O que geralmente está sendo ignorado são as causas orgânicas: intestino, inflamação, deficiências nutricionais.
              </motion.p>

              <motion.div className="pl-5" style={{ borderLeft: '2px solid #edd896' }} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <p className="font-serif italic leading-snug" style={{ color: 'var(--brand-dourado-claro)', fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}>
                  &ldquo;Eu não trato o autismo.<br />Eu trato a criança, adolescente e adulto autista.&rdquo;
                </p>
                <p className="mt-3 font-bold uppercase" style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(237,216,150,0.55)' }}>— Dra. Joice Mazzini</p>
              </motion.div>

              <motion.a href={CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center justify-center self-start px-10 py-4 font-bold tracking-widest uppercase rounded-full text-white"
                style={{ fontSize: 13, background: 'var(--brand-blue)', boxShadow: '0 4px 16px rgba(90,148,162,0.25)' }}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                Quero investigar a causa
                <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out opacity-10" />
                <span aria-hidden="true" style={{ position: 'absolute', top: 0, left: '-75%', width: '50%', height: '100%', background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)', animation: 'btnShine 2.8s ease-in-out infinite', pointerEvents: 'none' }} />
              </motion.a>
            </div>

            {/* Direita: card sintomas premium desktop */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}>
              <div className="rounded-2xl overflow-hidden relative" style={{ background: 'rgba(0,0,0,0.28)', border: '1px solid rgba(90,148,162,0.2)', boxShadow: '0 8px 40px rgba(0,0,0,0.2)' }}>
                <div style={{ height: 2.5, background: 'linear-gradient(to right, #cd7778, rgba(205,119,120,0.2))' }} />

                {/* Header */}
                <div className="px-6 pt-5 pb-4 flex items-center gap-2">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-rosa)', flexShrink: 0, display: 'inline-block' }} />
                  <span className="font-bold uppercase" style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--brand-rosa)' }}>
                    Seu filho apresenta algum desses sinais?
                  </span>
                </div>

                {/* Grid de sintomas */}
                <div className="px-5 pb-5 grid grid-cols-1 gap-2">
                  {sintomas.map((s, i) => (
                    <motion.div
                      key={s.texto}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="flex items-center gap-3 rounded-xl px-4 py-3"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        transition: 'background 0.2s ease',
                      }}
                    >
                      <span
                        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                        style={{ background: 'rgba(90,148,162,0.15)', border: '1px solid rgba(90,148,162,0.2)' }}
                        aria-hidden="true"
                      >
                        {s.icone}
                      </span>
                      <span style={{ fontSize: 'clamp(12px, 1.2vw, 13.5px)', color: 'rgba(244,239,236,0.82)', lineHeight: 1.4 }}>
                        {s.texto}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Rodapé */}
                <div className="px-6 py-4" style={{ borderTop: '1px solid rgba(90,148,162,0.15)', background: 'rgba(90,148,162,0.06)' }}>
                  <p style={{ fontSize: 12, color: 'rgba(244,239,236,0.45)', lineHeight: 1.65, fontStyle: 'italic' }}>
                    Esses sinais têm causas biológicas investigáveis. A nutrição funcional pode ajudar.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
