"use client"

import { motion } from "framer-motion"
import { CONFIG } from "@/lib/config"

const pillars = [
  { icon: "", label: "Ciência funcional", desc: "Investigamos causas orgânicas reais" },
  { icon: "", label: "Empatia real", desc: "Mãe atípica que viveu na pele" },
  { icon: "", label: "Online & acessível", desc: "Para famílias de todo o Brasil" },
]

export function Apoio() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #3a3839 0%, #2e2c2d 60%, #3a3839 100%)",
        paddingTop: "clamp(56px, 8vw, 130px)",
        paddingBottom: "clamp(56px, 8vw, 130px)",
        position: "relative",
      }}
    >

      {/* Peça de quebra-cabeça */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://i.imgur.com/uNeYO16.png" alt="" aria-hidden="true" className="hidden lg:block" style={{ position: "absolute", top: "4%", right: "2%", width: 150, height: 150, opacity: 0.09, pointerEvents: "none", objectFit: "contain", transform: "rotate(14deg)", zIndex: 1 }} />

      {/* Linha topo degradê azul → transparente */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: "2px",
          background: "linear-gradient(to right, #5a94a2, #5a94a2, color-mix(in srgb, var(--brand-blue) 0))",
          zIndex: 20,
          pointerEvents: "none",
        }}
      />

      {/* Glow azul topo esquerdo animado */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -120, left: -120,
          width: 420, height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(90,148,162,0.06) 0%, transparent 68%)",
          pointerEvents: "none", zIndex: 0,
        }}
        animate={{ y: [0, -24, 0], x: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Glow ouro fundo direito animado */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: -100, right: -80,
          width: 440, height: 440,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(148,110,61,0.04) 0%, transparent 68%)",
          pointerEvents: "none", zIndex: 0,
        }}
        animate={{ y: [0, 28, 0], x: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Noise texture sutil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px",
          zIndex: 0,
        }}
      />

      {/* Aro decorativo 1 — topo direito */}
      <svg aria-hidden="true"
        style={{ position: "absolute", top: 20, right: 24, width: 100, height: 100, opacity: 0.12, pointerEvents: "none", zIndex: 1 }}
        viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--brand-blue)" strokeWidth="1.2" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="var(--brand-dourado-claro)" strokeWidth="0.7" />
      </svg>

      {/* Aro decorativo 2 — fundo esquerdo */}
      <svg aria-hidden="true"
        style={{ position: "absolute", bottom: 24, left: 20, width: 76, height: 76, opacity: 0.1, pointerEvents: "none", zIndex: 1 }}
        viewBox="0 0 76 76">
        <circle cx="38" cy="38" r="34" fill="none" stroke="var(--brand-blue)" strokeWidth="1.1" />
        <circle cx="38" cy="38" r="22" fill="none" stroke="var(--brand-dourado-claro)" strokeWidth="0.6" />
      </svg>

      {/* Aro decorativo 3 — centro direito desktop */}
      <svg aria-hidden="true"
        className="hidden lg:block"
        style={{ position: "absolute", top: "48%", right: "4%", width: 58, height: 58, opacity: 0.09, pointerEvents: "none", zIndex: 1 }}
        viewBox="0 0 58 58">
        <circle cx="29" cy="29" r="26" fill="none" stroke="var(--brand-dourado-claro)" strokeWidth="1" />
        <circle cx="29" cy="29" r="16" fill="none" stroke="var(--brand-blue)" strokeWidth="0.6" />
      </svg>

      {/* Watermark APOIO */}
      <div aria-hidden="true"
        style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          pointerEvents: "none", overflow: "hidden", zIndex: 0,
        }}
      >
        <span
          className="hidden sm:block font-serif font-bold select-none"
          style={{
            fontSize: "180px",
            color: "rgba(90,148,162,0.03)",
            lineHeight: 1,
            letterSpacing: "0.12em",
            transform: "rotate(-6deg)",
            whiteSpace: "nowrap",
          }}
        >
          APOIO
        </span>
      </div>

      {/* Grid decorativo de pontos */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none hidden lg:block"
        style={{
          top: "15%", right: "8%",
          width: 120, height: 120,
          backgroundImage: "radial-gradient(circle, rgba(237,216,150,0.03) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          opacity: 0.5,
          zIndex: 1,
        }}
      />

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative" style={{ zIndex: 10 }}>

        {/* Section label — destaque premium */}
        <motion.div
          className="mb-8 sm:mb-12"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px" style={{ background: "white" }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "white" }} />
            <span className="font-bold uppercase" style={{ fontSize: 11, letterSpacing: "0.3em", color: "white", fontFamily: "var(--font-sans)", textShadow: "none" }}>
              Uma história real
            </span>
          </div>
          {/* Título — visível apenas mobile, grande e impactante */}
          <h2
            className="lg:hidden font-serif uppercase tracking-tight"
            style={{ fontSize: "clamp(2rem, 10vw, 3rem)", color: "var(--brand-creme)", lineHeight: 0.95 }}
          >
            VOCÊ NÃO PRECISA LIDAR{" "}
            <span style={{ color: "var(--brand-blue)" }}>SOZINHO</span>
          </h2>
        </motion.div>

        {/* 
            MOBILE LAYOUT (< lg)
         */}
        <div className="lg:hidden flex flex-col gap-10">

          {/* Foto — mobile: full width com overlay premium */}
          <motion.div
            className="relative overflow-hidden"
            style={{
              borderRadius: "1.5rem",
              aspectRatio: "4/5",
              border: "1px solid rgba(90,148,162,0.2)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
      {/* Linha topo azul */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.3))", zIndex: 3 }} />

            {/* Foto */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CONFIG.fotoApoio}
              alt={`${CONFIG.nome} e ${CONFIG.filhoNome}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
            />

            {/* Overlay gradiente */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.72) 100%)" }} />

            {/* Info no rodapé da foto */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 18px", zIndex: 4 }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: "white", fontFamily: "var(--font-serif, Georgia)", lineHeight: 1.1, marginBottom: 4 }}>
                Dra. Joice L. <span style={{ color: "var(--brand-dourado-claro)" }}>Mazzini</span>
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "var(--font-sans)", marginBottom: 10 }}>
                Nutricionista · CRN 10 39 12
              </div>
              <div className="flex gap-2 flex-wrap">
                <span style={{ padding: "4px 10px", borderRadius: 160, background: "rgba(90,148,162,0.8)", border: "1px solid color-mix(in srgb, var(--brand-blue) 0.5)", color: "var(--brand-blue-soft)", fontSize: 10, fontWeight: 700, fontFamily: "var(--font-sans)" }}>TEA & TDAH</span>
                <span style={{ padding: "4px 10px", borderRadius: 160, background: "rgba(148,110,61,0.7)", border: "1px solid rgba(237,216,150,0.3)", color: "var(--brand-dourado-claro)", fontSize: 10, fontWeight: 700, fontFamily: "var(--font-sans)" }}>13+ anos</span>
              </div>
            </div>

            {/* Glow azul canto */}
            <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,148,162,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
          </motion.div>

          {/* Texto — mobile */}
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* Quote card premium borda azul */}
            <div
              className="rounded-[20px] p-5 mb-5 w-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderLeft: "4px solid #5a94a2",
                boxShadow: "0 4px 24px rgba(90,148,162,0.05)",
                textAlign: "left",
              }}
            >
              <div className="w-8 h-0.5 rounded-full mb-4" style={{ background: "linear-gradient(to right, #5a94a2, #edd896)" }} />
              <p className="text-[15px] leading-relaxed mb-3" style={{ color: "rgba(244,239,236,0.75)", fontFamily: "var(--font-sans)" }}>
                Meu filho {CONFIG.filhoNome} tem TEA. Vivi na pele o que você enfrenta: as noites sem dormir, a busca incessante por respostas.
              </p>
              <p className="text-[15px] leading-relaxed" style={{ color: "rgba(244,239,236,0.75)", fontFamily: "var(--font-sans)" }}>
                Foi essa experiência que transformou minha prática como nutricionista. Hoje, atendo famílias com o mesmo cuidado que gostaria de ter recebido — com empatia, ciência e olhar individualizado.
              </p>
            </div>

            {/* Divider degradê */}
            <motion.div
              className="my-4 w-full"
              style={{
                height: "1px",
                background: "linear-gradient(to right, transparent, rgba(90,148,162,0.4) 28%, rgba(237,216,150,0.4) 72%, transparent)",
              }}
              initial={{ opacity: 0, scaleX: 0.4 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />

            {/* Pillars */}
            <div className="flex flex-col gap-2.5 mb-8 w-full">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    backdropFilter: "blur(4px)",
                  }}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{p.icon}</span>
                  <div>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "var(--brand-creme)", fontFamily: "var(--font-sans)", letterSpacing: "0.04em" }}>{p.label}</p>
                    <p style={{ fontSize: 11, color: "rgba(244,239,236,0.45)", fontFamily: "var(--font-sans)" }}>{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm uppercase transition-all duration-300 overflow-hidden"
              style={{
                background: "var(--brand-blue)",
                boxShadow: "0 6px 28px rgba(90,148,162,0.38)",
                color: "white",
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.12em",
              }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)" }} />
{/* Luz automática */}
                <span aria-hidden="true" style={{
                  position: 'absolute', top: 0, left: '-75%',
                  width: '50%', height: '100%',
                  background: 'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.1) 60%, transparent 100%)',
                  animation: 'btnShine 2.8s ease-in-out infinite',
                  pointerEvents: 'none',
                }} />
              Quero esse apoio
            </motion.a>
            <p className="mt-4 text-xs" style={{ color: "rgba(244,239,236,0.35)", fontFamily: "var(--font-sans)" }}>
              Resposta em até 24h · Atendimento online
            </p>
          </motion.div>
        </div>

        {/* 
            DESKTOP LAYOUT (≥ lg)
         */}
        {/* Título full width acima do grid — desktop */}
        <motion.h2
          className="hidden lg:block font-serif uppercase tracking-tight mb-10"
          style={{ fontSize: "clamp(2rem, 3.8vw, 3.6rem)", color: "var(--brand-creme)", lineHeight: 1, whiteSpace: "nowrap" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          VOCÊ NÃO PRECISA LIDAR{" "}
          <span style={{ color: "var(--brand-blue)" }}>SOZINHO</span>
        </motion.h2>

        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-14 xl:gap-20 items-start">

          {/* Coluna de fotos — 5/12 */}
          <motion.div
            className="lg:col-span-5 relative flex flex-col items-start"
            style={{ minHeight: 520 }}
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            {/* Placa de fundo com border tech */}
            <div style={{
              position: "absolute", inset: 0, left: -24,
              background: "rgba(90,148,162,0.05)",
              borderRadius: "2.5rem",
              border: "1px solid rgba(90,148,162,0.05)",
              zIndex: 0, pointerEvents: "none",
            }} />

            {/* Linha azul lateral esquerda — detalhe refinado */}
            <div aria-hidden="true" style={{
              position: "absolute",
              top: "10%", bottom: "10%", left: "-1px",
              width: "3px", borderRadius: "2px",
              background: "linear-gradient(to bottom, transparent, #5a94a2 30%, #5a94a2 70%, transparent)",
              opacity: 0.7, zIndex: 5, pointerEvents: "none",
            }} />

            {/* Grid de pontos decorativo */}
            <div aria-hidden="true" style={{
              position: "absolute", bottom: "8%", left: "-36px",
              width: 80, height: 80,
              backgroundImage: "radial-gradient(circle, rgba(90,148,162,0.04) 1px, transparent 1px)",
              backgroundSize: "12px 12px",
              opacity: 0.6, zIndex: 0, pointerEvents: "none",
            }} />

            {/* Foto principal */}
            <div
              className="relative z-10"
              style={{
                width: "100%", maxWidth: 380,
                aspectRatio: "4/5",
                borderRadius: "1.5rem", overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(90,148,162,0.06), 0 8px 24px rgba(90,148,162,0.2)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoApoio}
                alt={`${CONFIG.nome} e ${CONFIG.filhoNome}`}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(17,24,39,0.55) 0%, transparent 50%)" }} />
            </div>

            {/* Badge flutuante Dra. Joice & filho */}
            <motion.div
              style={{
                position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)",
                display: "flex", alignItems: "center", gap: 8,
                padding: "7px 16px", borderRadius: "999px",
                background: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
                boxShadow: "0 6px 24px rgba(90,148,162,0.04), 0 1px 4px rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,255,255,0.12)",
                whiteSpace: "nowrap", zIndex: 30,
              }}
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              <span style={{
                width: 9, height: 9, borderRadius: "50%",
                background: "var(--brand-blue)",
                boxShadow: "0 0 0 2px rgba(34,197,94,0.28), 0 0 10px rgba(34,197,94,0.65)",
                flexShrink: 0, display: "inline-block",
              }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.9)", fontFamily: "var(--font-sans)", letterSpacing: "0.02em" }}>
                Dra. Joice &amp; {CONFIG.filhoNome}
              </span>
            </motion.div>

            {/* Foto secundária sobreposta */}
            <motion.div
              style={{
                position: "absolute", bottom: -28, right: -32, zIndex: 20,
                width: 160, height: 160,
                borderRadius: "1rem", overflow: "hidden",
                border: "2px solid rgba(255,255,255,0.08)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(90,148,162,0.2)",
                transform: "rotate(-3deg)",
              }}
              initial={{ opacity: 0, scale: 0.82, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.65, ease: "easeOut" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CONFIG.fotoFilho}
                alt={CONFIG.filhoNome}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
              />
            </motion.div>

            {/* Corner accent azul */}
            <div style={{
              position: "absolute", bottom: -8, left: -8,
              width: 56, height: 56, pointerEvents: "none",
              border: "2px solid rgba(90,148,162,0.25)",
              borderRadius: "0 0 0 14px",
              borderTop: "none", borderRight: "none",
              zIndex: 0,
            }} />
          </motion.div>

          {/* Coluna de texto — 7/12 */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.18 }}
          >
            {/* Quote card premium borda azul */}
            <div
              className="rounded-[20px] p-6 mb-5"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderLeft: "4px solid #5a94a2",
                boxShadow: "0 6px 32px rgba(90,148,162,0.05)",
              }}
            >
              <div className="w-8 h-0.5 rounded-full mb-4" style={{ background: "linear-gradient(to right, #5a94a2, #edd896)" }} />
              <div className="space-y-3">
                <p className="text-[15px] leading-relaxed" style={{ color: "rgba(244,239,236,0.72)", fontFamily: "var(--font-sans)" }}>
                  Meu filho {CONFIG.filhoNome} tem TEA. Vivi na pele o que você enfrenta: as noites sem dormir, a busca incessante por respostas.
                </p>
                <p className="text-[15px] leading-relaxed" style={{ color: "rgba(244,239,236,0.72)", fontFamily: "var(--font-sans)" }}>
                  Foi essa experiência que transformou minha prática como nutricionista. Hoje, atendo famílias com o mesmo cuidado que gostaria de ter recebido — com empatia, ciência e olhar individualizado.
                </p>
              </div>
            </div>

            {/* Divider degradê */}
            <motion.div
              className="mb-5"
              style={{
                height: "1px",
                background: "linear-gradient(to right, transparent, rgba(90,148,162,0.4) 25%, rgba(237,216,150,0.4) 75%, transparent)",
              }}
              initial={{ opacity: 0, scaleX: 0.3 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
            />

            {/* Pillars cards */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-start gap-2 p-4 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    backdropFilter: "blur(6px)",
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i }}
                >
                  <span style={{ fontSize: 20 }}>{p.icon}</span>
                  <p style={{ fontSize: 11.5, fontWeight: 700, color: "var(--brand-creme)", fontFamily: "var(--font-sans)", lineHeight: 1.3, letterSpacing: "0.03em" }}>{p.label}</p>
                  <p style={{ fontSize: 10.5, color: "rgba(244,239,236,0.4)", fontFamily: "var(--font-sans)", lineHeight: 1.4 }}>{p.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.42 }}
            >
              <motion.a
                href={CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-full font-bold text-sm uppercase overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #5a94a2 0%, #4a7a87 100%)",
                  boxShadow: "0 6px 32px rgba(90,148,162,0.45), 0 0 0 1px rgba(255,255,255,0.08)",
                  color: "white",
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.12em",
                }}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 40px rgba(90,148,162,0.55), 0 0 0 1px rgba(255,255,255,0.12)" }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)" }} />
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0, opacity: 0.9 }}>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Quero esse apoio
              </motion.a>
              <p className="mt-4 text-xs" style={{ color: "rgba(244,239,236,0.28)", fontFamily: "var(--font-sans)" }}>
                Resposta em até 24h · Atendimento online
              </p>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
