"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { Youtube } from "lucide-react"

export function YouTubeSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'var(--brand-cinza-escuro)',
        paddingTop: 'clamp(48px, 6vw, 120px)',
        paddingBottom: 'clamp(48px, 6vw, 120px)',
      }}
    >
      {/* Linha topo — só ouro, sem vermelho */}
      <div className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(237,216,150,0.45) 30%, rgba(237,216,150,0.45) 70%, transparent)' }} />

      {/* Glow ouro sutil — canto inferior esquerdo */}
      <div className="absolute pointer-events-none" style={{ width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.04) 0%, transparent 70%)', bottom: -70, left: -50 }} />

      {/* Watermark */}
      <div
        className="absolute pointer-events-none select-none"
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(80px, 16vw, 148px)',
          fontWeight: 900,
          color: 'rgba(255,255,255,0.01)',
          textTransform: 'uppercase',
          bottom: -12,
          right: -4,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        YOUTUBE
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div style={{ width: 18, height: 1.5, background: 'var(--brand-dourado-claro)' }} />
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--brand-dourado-claro)' }} />
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brand-dourado-claro)', fontFamily: 'var(--font-sans)' }}>
            Conteúdo gratuito
          </span>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--brand-dourado-claro)' }} />
          <div style={{ width: 18, height: 1.5, background: 'var(--brand-dourado-claro)' }} />
        </motion.div>

        {/* Título */}
        <motion.h2
          className="font-serif uppercase text-center leading-tight mb-4"
          style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', color: 'var(--brand-creme)', letterSpacing: '-0.01em' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
        >
          APRENDA GRATUITAMENTE NO{" "}
          <span style={{ color: '#FF0000' }}>YOUTUBE</span>
        </motion.h2>

        {/* Pill canal */}
        <motion.div
          className="flex items-center justify-center mb-6"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 160,
            }}
          >
            <img src="https://i.imgur.com/c7oOkHU.jpeg" alt="Dra. Joice Mazzini" style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-sans)' }}>
              Dra. Joice Mazzini
            </span>
            <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.15)' }} />
            <svg width="16" height="11" viewBox="0 0 24 17" fill="none">
              <path d="M23.5 2.6a3 3 0 0 0-2.1-2.1C19.5 0 12 0 12 0S4.5 0 2.6.5A3 3 0 0 0 .5 2.6C0 4.5 0 8.5 0 8.5s0 4 .5 5.9a3 3 0 0 0 2.1 2.1C4.5 17 12 17 12 17s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 12.5 24 8.5 24 8.5s0-4-.5-5.9z" fill="#FF0000"/>
              <polygon points="9.5,12.5 15.8,8.5 9.5,4.5" fill="white"/>
            </svg>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#FF4444', fontFamily: 'var(--font-sans)' }}>YouTube</span>
          </div>
        </motion.div>

        {/* Vídeo YouTube embed */}
        <motion.div
          className="relative rounded-[20px] overflow-hidden"
          style={{
            aspectRatio: '16/9',
            boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
            border: '1px solid rgba(255,255,255,0.06)',
            marginBottom: 20,
            zIndex: 2,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${CONFIG.youtubeVideoId}?rel=0&modestbranding=1`}
            title="Vídeo da Dra. Joice Mazzini no YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ width: '100%', height: '100%', display: 'block', border: 'none' }}
          />
        </motion.div>

        {/* Checklist de conteúdos */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-3 mb-7"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {[
            "Vídeos sobre autismo e TDAH",
            "Dicas práticas de alimentação",
            "Receitas para crianças atípicas",
            "Depoimentos de famílias",
            "Orientações sobre suplementação",
            "Respostas para dúvidas frequentes",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2.5">
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(237,216,150,0.1)', border: '1px solid rgba(237,216,150,0.03)' }}
              >
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <polyline points="2,6 5,9 10,3" stroke="var(--brand-dourado-claro)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontSize: 13.5, color: 'rgba(244,239,236,0.78)', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
                {item}
              </span>
            </div>
          ))}
        </motion.div>

        {/* CTA botão grande */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.24 }}
        >
          <a
            href={CONFIG.youtubeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 font-bold tracking-widest uppercase w-full sm:w-auto"
            style={{
              padding: '18px 48px',
              borderRadius: 160,
              background: '#FF0000',
              color: 'white',
              fontSize: 13,
              boxShadow: '0 4px 20px rgba(255,0,0,0.25)',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.14em',
            }}
          >
            Se Inscrever no Canal
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-live {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </section>
  )
}
