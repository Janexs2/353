"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"
import { BookOpen, ArrowUpRight } from "lucide-react"
import { Carousel } from "@/components/ui/carousel"

const productImages = [CONFIG.imgDecor1, CONFIG.imgDecor2, CONFIG.imgDecor3]

function ProductCard({ produto, i }: { produto: { titulo: string; descricao: string; link: string }; i: number }) {
  return (
    <div
      className="group flex flex-col rounded-2xl overflow-hidden h-full"
      style={{
        background: "white",
        border: "1px solid color-mix(in srgb, var(--brand-dourado-escuro) 10%, transparent)",
        boxShadow: "0 2px 14px rgba(148,110,61,0.06)",
        transition: "box-shadow 0.22s ease, transform 0.22s ease",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 36px rgba(148,110,61,0.12)" }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 14px rgba(148,110,61,0.06)" }}
    >
      {/* Linha acento */}
      <div style={{ height: 3, background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 30%, transparent))", flexShrink: 0 }} aria-hidden="true" />

      {/* Imagem */}
      <div className="relative overflow-hidden flex-shrink-0" style={{ aspectRatio: "4/3" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={productImages[i] || CONFIG.ebookImage}
          alt={produto.titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }} aria-hidden="true" />
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "rgba(90,148,162,0.88)", backdropFilter: "blur(6px)" }}
        >
          <BookOpen size={11} style={{ color: "white" }} aria-hidden="true" />
          <span style={{ fontSize: 9, fontWeight: 700, color: "white", letterSpacing: "0.1em" }}>E-BOOK</span>
        </div>
        <span aria-hidden="true" className="absolute top-3 right-3 font-serif font-bold"
          style={{ fontSize: 28, color: "rgba(255,255,255,0.15)", lineHeight: 1 }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col gap-3 p-5 flex-1 text-center items-center">
        <h3 className="font-serif font-bold"
          style={{ fontSize: "clamp(.95rem, 1.4vw, 1.05rem)", color: "var(--brand-cinza-escuro)", lineHeight: 1.3 }}
        >
          {produto.titulo}
        </h3>
        <p className="flex-1" style={{ fontSize: 13, lineHeight: 1.72, color: "var(--brand-cinza)" }}>
          {produto.descricao}
        </p>
        <div style={{ height: 1, background: "color-mix(in srgb, var(--brand-blue) 10%, transparent)" }} aria-hidden="true" />
        <a href={produto.link} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full font-bold uppercase text-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          style={{ fontSize: 11, letterSpacing: "0.16em", padding: "11px 20px", background: "var(--brand-blue)", boxShadow: "0 4px 14px color-mix(in srgb, var(--brand-blue) 30%, transparent)" }}
        >
          Acessar Material
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

export function HotmartSection() {
  const produtos = CONFIG.hotmartProdutos

  return (
    <section className="relative overflow-hidden section-padding" style={{ background: "var(--brand-creme)" }}>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent), transparent)" }}
      />
      <div aria-hidden="true" className="absolute pointer-events-none"
        style={{ top: -120, right: -80, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-dourado-claro) 7%, transparent) 0%, transparent 70%)", filter: "blur(50px)" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 35%, transparent)" }} aria-hidden="true" />
            <span className="font-bold uppercase tracking-[0.3em]" style={{ fontSize: 10, color: "var(--brand-dourado-escuro)" }}>
              Materiais Complementares
            </span>
            <div style={{ width: 28, height: 1, background: "color-mix(in srgb, var(--brand-dourado-escuro) 35%, transparent)" }} aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold mb-3"
            style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", color: "var(--brand-cinza-escuro)", lineHeight: 1.05 }}
          >
            Materiais <em style={{ fontStyle: "italic", color: "var(--brand-dourado-escuro)" }}>exclusivos</em>
          </h2>
          <p className="mx-auto"
            style={{ fontSize: "clamp(.9rem, 1.4vw, 1rem)", lineHeight: 1.75, color: "var(--brand-cinza)", maxWidth: 480 }}
          >
            Conteúdos desenvolvidos para apoiar famílias em cada etapa da jornada nutricional.
          </p>
        </motion.div>

        {/* Carrossel padronizado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        >
          <Carousel
            items={produtos.map((p, i) => <ProductCard key={p.titulo} produto={p} i={i} />)}
            autoPlayMs={5000}
            accentColor="var(--brand-dourado-escuro)"
            visibleDesktop={3}
          />
        </motion.div>

      </div>
    </section>
  )
}
