"use client"

import { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Volume2, VolumeX } from "lucide-react"
import { CONFIG } from "@/lib/config"

const VIDEO_URL = "https://i.imgur.com/hts4xI8.mp4"

export function Congresso() {
  const videoRef  = useRef<HTMLVideoElement>(null)
  const [muted, setMuted]       = useState(true)
  const [playing, setPlaying]   = useState(true)
  const [showCta, setShowCta]   = useState(true) // "Toque para ouvir"

  const handleVideoClick = () => {
    const v = videoRef.current
    if (!v) return
    // Primeiro clique — ativa som
    if (muted) {
      v.muted = false
      setMuted(false)
      setShowCta(false)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    setShowCta(false)
  }

  return (
    <section
      id="congresso"
      aria-label="Palestrante ExpoTEA — maior evento de autismo do Brasil"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-cinza-escuro)" }}
    >
      {/* Noise */}
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "256px" }}
      />

      {/* Linha topo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 40%, transparent) 40%, color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent) 70%, transparent)" }}
      />

      {/* Blob */}
      <motion.div aria-hidden="true" className="absolute pointer-events-none"
        style={{ width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-dourado-claro) 4%, transparent) 0%, transparent 70%)", top: -200, right: -200 }}
        animate={{ x: [0,-16,0], y: [0,12,0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        {/* ── Header mobile — eyebrow + título ACIMA do vídeo ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col gap-3 mb-6 lg:hidden"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-px" style={{ background: "var(--brand-dourado-claro)" }} aria-hidden="true" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "var(--brand-dourado-claro)" }}>
              Reconhecimento Nacional
            </span>
          </div>
          <h2 className="font-serif" style={{ fontSize: "clamp(1.6rem, 6vw, 2.2rem)", fontWeight: 700, lineHeight: 1.1, color: "white" }}>
            Referência nacional{" "}
            <em style={{ fontStyle: "normal", color: "var(--brand-dourado-claro)" }}>
              no maior evento de autismo do Brasil
            </em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 lg:gap-12 items-center">

          {/* ── Vídeo ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div style={{ width: "100%", maxWidth: 340 }}>
              <div
                className="rounded-2xl overflow-hidden relative cursor-pointer"
                style={{
                  boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.3)",
                  /* Mobile 16:9, desktop 4:5 */
                  aspectRatio: "4/5",
                }}
                onClick={handleVideoClick}
              >
                <video
                  ref={videoRef}
                  src={VIDEO_URL}
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover object-top"
                  aria-label="Dra. Joice Mazzini palestrante na ExpoTEA"
                  onLoadedMetadata={(e) => { e.currentTarget.currentTime = 72 }}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget
                    if (v.currentTime >= 80 || v.currentTime < 72) v.currentTime = 72
                  }}
                />

                {/* Overlay gradiente base */}
                <div aria-hidden="true" className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.7) 100%)" }}
                />

                {/* Linha dourada topo */}
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: "linear-gradient(to right, var(--brand-dourado-claro), color-mix(in srgb, var(--brand-dourado-claro) 30%, transparent))" }}
                />

                {/* ── CTA "Toque para ouvir" — aparece no início, some após clique ── */}
                <AnimatePresence>
                  {showCta && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 z-20 flex flex-col items-center justify-end pb-16 pointer-events-none"
                    >
                      <div
                        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full"
                        style={{
                          background: "rgba(0,0,0,0.55)",
                          backdropFilter: "blur(12px)",
                          border: "1px solid rgba(255,255,255,0.18)",
                        }}
                      >
                        {/* Ícone de som com pulso */}
                        <motion.div
                          animate={{ scale: [1, 1.15, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="w-7 h-7 rounded-full flex items-center justify-center"
                          style={{ background: "var(--brand-blue)" }}
                          aria-hidden="true"
                        >
                          <Volume2 size={14} color="white" />
                        </motion.div>
                        <span className="font-bold uppercase tracking-widest" style={{ fontSize: 10, color: "white", letterSpacing: "0.14em" }}>
                          Toque para ouvir
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Botão mute/unmute discreto — canto superior direito */}
                <button
                  onClick={toggleMute}
                  aria-label={muted ? "Ativar som" : "Silenciar"}
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.12)", color: "white" }}
                >
                  {muted ? <VolumeX size={13} aria-hidden="true" /> : <Volume2 size={13} aria-hidden="true" />}
                </button>

                {/* Badge sobre o vídeo */}
                <div
                  className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.5)", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}
                >
                  <Star size={10} fill="var(--brand-dourado-escuro)" stroke="none" aria-hidden="true" />
                  <span className="font-bold uppercase tracking-wider" style={{ fontSize: 9, color: "var(--brand-cinza-escuro)" }}>
                    Palestrante · ExpoTEA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Texto ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, delay: .15 }}
            className="flex flex-col gap-6"
          >
            {/* Eyebrow — só desktop */}
            <div className="hidden lg:flex items-center gap-2.5">
              <div className="w-6 h-px" style={{ background: "var(--brand-dourado-claro)" }} aria-hidden="true" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "var(--brand-dourado-claro)" }}>
                Reconhecimento Nacional
              </span>
            </div>

            {/* Badge ExpoTEA — só desktop */}
            <div
              className="hidden lg:inline-flex items-center gap-2.5 self-start px-5 py-2.5 rounded-full"
              style={{ background: "color-mix(in srgb, var(--brand-dourado-claro) 12%, transparent)", border: "1px solid color-mix(in srgb, var(--brand-dourado-claro) 30%, transparent)" }}
            >
              <Star size={13} fill="var(--brand-dourado-claro)" stroke="none" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase" style={{ color: "var(--brand-dourado-claro)" }}>
                Palestrante na ExpoTEA · São Paulo
              </span>
            </div>

            {/* Título — só desktop */}
            <h2
              className="hidden lg:block font-serif"
              style={{ fontSize: "clamp(1.7rem, 3.8vw, 2.8rem)", fontWeight: 700, lineHeight: 1.1, color: "white", hyphens: "none" }}
            >
              Referência nacional{" "}
              <em style={{ fontStyle: "normal", color: "var(--brand-dourado-claro)" }}>
                no maior evento de autismo do Brasil
              </em>
            </h2>

            {/* Corpo */}
            <p style={{ fontSize: "clamp(.88rem, 1.4vw, 1rem)", lineHeight: 1.78, color: "rgba(255,255,255,0.88)" }}>
              A Dra. Joice Mazzini é palestrante na ExpoTEA — o maior evento de autismo do Brasil —
              compartilhando protocolos clínicos de nutrição funcional com profissionais e famílias
              de todo o país. Um reconhecimento que reflete 13 anos de dedicação exclusiva ao
              universo do TEA e TDAH.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { val: "13+",  lbl: "Anos em\nTEA/TDAH" },
                { val: "500+", lbl: "Famílias\natendidas" },
                { val: "10k+", lbl: "Pessoas na\nExpoTEA" },
              ].map(s => (
                <div key={s.lbl} className="text-center px-2 py-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,.08)", border: "1px solid color-mix(in srgb, var(--brand-dourado-claro) 20%, transparent)" }}
                >
                  <div className="font-serif font-bold leading-none" style={{ fontSize: "clamp(1.2rem, 4vw, 1.6rem)", color: "var(--brand-dourado-claro)" }}>
                    {s.val}
                  </div>
                  <div className="mt-1 font-semibold tracking-[0.1em] uppercase leading-tight whitespace-pre-line"
                    style={{ fontSize: "clamp(8px, 1.8vw, 9px)", color: "rgba(255,255,255,.70)" }}
                  >
                    {s.lbl}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
