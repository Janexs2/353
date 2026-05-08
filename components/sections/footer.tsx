"use client"

import { motion } from "framer-motion"
import { Instagram, Youtube } from "lucide-react"
import { CONFIG } from "@/lib/config"

export function Footer() {
  return (
    <footer style={{ background: "var(--brand-cinza-escuro)" }} role="contentinfo">

      {/* CTA Final */}
      <div className="relative overflow-hidden" style={{ paddingTop: "clamp(3rem, 7vw, 6rem)", paddingBottom: "clamp(3rem, 7vw, 6rem)" }}>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px]" style={{ background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 40%, transparent) 40%, color-mix(in srgb, var(--brand-dourado-escuro) 30%, transparent) 70%, transparent)" }} />
        <div aria-hidden="true" className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "256px" }} />
        <motion.div
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{ width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 5%, transparent) 0%, transparent 70%)", top: -180, right: -160 }}
          animate={{ x: [0, -16, 0], y: [0, 14, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-6 h-px" style={{ background: "color-mix(in srgb, var(--brand-blue-soft) 50%, transparent)" }} aria-hidden="true" />
            <span className="text-[10px] font-bold tracking-[.3em] uppercase" style={{ color: "var(--brand-blue-soft)" }}>Dê o próximo passo</span>
            <div className="w-6 h-px" style={{ background: "color-mix(in srgb, var(--brand-blue-soft) 50%, transparent)" }} aria-hidden="true" />
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-serif"
            style={{ fontSize: "clamp(1.6rem, 6vw, 4.5rem)", fontWeight: 700, color: "white", lineHeight: 1.0, marginBottom: 20, hyphens: "none", textWrap: "balance" }}
          >
            SEU FILHO MERECE<br />
            UM ACOMPANHAMENTO<br />
            <em style={{ fontStyle: "normal", color: "var(--brand-dourado-claro)" }}>ESPECIALIZADO</em>
          </motion.h2>

          <div aria-hidden="true" className="h-px max-w-xs mx-auto mb-6" style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-claro) 30%, transparent), transparent)" }} />

          <p className="mx-auto mb-10" style={{ fontSize: "clamp(14px, 1.5vw, 17px)", lineHeight: 1.78, color: "rgba(255,255,255,0.80)", maxWidth: 480 }}>
            Investigar as causas biológicas pode ser o passo que faltava. Agende sua consulta online.
          </p>

          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold uppercase text-[13px] tracking-[.18em] text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ background: "var(--brand-blue)", boxShadow: "0 8px 32px color-mix(in srgb, var(--brand-blue) 40%, transparent)" }}
            aria-label="Agendar consulta via WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white"/>
            </svg>
            Agendar Minha Consulta
          </a>
        </div>
      </div>

      {/* Rodapé — estrutura visível e profissional */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          {/* ── Mobile: coluna única organizada | Desktop: linha com justify-between ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

            {/* Identidade */}
            <div>
              <p className="font-serif font-bold mb-2" style={{ fontSize: "1.1rem", color: "white" }}>{CONFIG.nome}</p>
              <p className="text-[12px] mb-1.5" style={{ color: "rgba(255,255,255,.80)" }}>{CONFIG.profissao} | {CONFIG.crn}</p>
              <p className="text-[12px]" style={{ color: "rgba(255,255,255,.85)" }}>Atendimento online — todo o Brasil</p>
            </div>

            {/* Links de navegação */}
            <nav aria-label="Links do rodapé" className="flex flex-col gap-2">
              <p className="text-[10px] font-bold tracking-[.2em] uppercase mb-2" style={{ color: "rgba(255,255,255,.75)" }}>Navegação</p>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2">
                {["#sobre", "#abordagem", "#qualificacao", "#faq"].map((href, i) => {
                  const labels = ["Sobre", "Abordagem", "Agendar", "FAQ"]
                  return (
                    <a
                      key={href}
                      href={href}
                      className="text-[13px] transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,.75)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--brand-dourado-claro)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,.75)")}
                    >
                      {labels[i]}
                    </a>
                  )
                })}
              </div>
            </nav>

            {/* Redes sociais */}
            <div className="flex flex-col gap-3">
              <p className="text-[10px] font-bold tracking-[.2em] uppercase" style={{ color: "rgba(255,255,255,.75)" }}>Redes sociais</p>
              <div className="flex gap-3">
                {[
                  { href: CONFIG.instagramLink, Icon: Instagram, label: "Instagram da Dra. Joice" },
                  { href: CONFIG.youtubeLink, Icon: Youtube, label: "YouTube da Dra. Joice" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.10)", color: "rgba(255,255,255,.85)" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.14)"; (e.currentTarget as HTMLElement).style.color = "var(--brand-dourado-claro)" }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.08)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.65)" }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-xl p-4 mb-6" style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.06)" }}>
            <p className="text-[11px] leading-relaxed" style={{ color: "rgba(255,255,255,.70)" }}>
              <strong style={{ color: "rgba(255,255,255,.85)" }}>Aviso clínico:</strong>{" "}
              As informações contidas neste site têm caráter informativo e educativo, não substituindo consulta, diagnóstico ou tratamento médico. A nutrição funcional é uma abordagem complementar. Resultados podem variar conforme cada caso.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-2 md:justify-between items-start md:items-center">
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,.35)" }}>
              &copy; {new Date().getFullYear()} {CONFIG.nome} — Todos os direitos reservados
            </p>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,.50)" }}>
              {CONFIG.crn} &bull; CFN Resolução nº 380/2005
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
