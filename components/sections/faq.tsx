"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { CONFIG } from "@/lib/config"

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i))

  return (
    <section
      id="faq"
      aria-label="Perguntas frequentes"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-creme)" }}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-dourado-escuro) 15%, transparent), transparent)" }}
      />

      <div className="max-w-3xl mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[9.5px] font-bold tracking-[0.3em] uppercase border mb-5"
            style={{ background: "color-mix(in srgb, var(--brand-dourado-escuro) 7%, transparent)", borderColor: "color-mix(in srgb, var(--brand-dourado-escuro) 18%, transparent)", color: "var(--brand-dourado-escuro)" }}
          >
            Dúvidas Frequentes
          </span>
          <h2 className="font-serif"
            style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", fontWeight: 700, lineHeight: 1.05, color: "var(--brand-cinza-escuro)" }}
          >
            Perguntas e respostas
          </h2>
          <p className="mt-4 mx-auto"
            style={{ fontSize: "clamp(.9rem, 1.4vw, 1rem)", lineHeight: 1.75, color: "var(--brand-cinza)", maxWidth: 440 }}
          >
            Tire suas dúvidas sobre o atendimento e a abordagem da Dra. Joice antes de dar o próximo passo.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {CONFIG.faq.map((item, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
              >
                <div
                  className="rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "white",
                    border: `1px solid ${isOpen
                      ? "color-mix(in srgb, var(--brand-blue) 22%, transparent)"
                      : "color-mix(in srgb, var(--brand-dourado-escuro) 10%, transparent)"}`,
                    boxShadow: isOpen ? "0 4px 24px rgba(90,148,162,0.10)" : "none",
                  }}
                >
                  {/* Trigger */}
                  <button
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full text-left flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ padding: "clamp(16px, 2vw, 22px)", background: "transparent", border: "none", cursor: "pointer" }}
                  >
                    {/* Número */}
                    <span
                      className="font-serif font-bold flex-shrink-0 transition-colors duration-300"
                      style={{ fontSize: 13, minWidth: 26, color: isOpen ? "var(--brand-blue)" : "color-mix(in srgb, var(--brand-dourado-escuro) 40%, transparent)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Pergunta */}
                    <span
                      className="flex-1 font-semibold transition-colors duration-300"
                      style={{ fontSize: "clamp(14px, 1.4vw, 15px)", color: isOpen ? "var(--brand-cinza-escuro)" : "var(--brand-cinza)", lineHeight: 1.45 }}
                    >
                      {item.pergunta}
                    </span>

                    {/* Ícone */}
                    <span
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isOpen
                          ? "color-mix(in srgb, var(--brand-blue) 12%, transparent)"
                          : "color-mix(in srgb, var(--brand-cinza) 6%, transparent)",
                        border: `1px solid ${isOpen
                          ? "color-mix(in srgb, var(--brand-blue) 20%, transparent)"
                          : "color-mix(in srgb, var(--brand-cinza) 12%, transparent)"}`,
                      }}
                      aria-hidden="true"
                    >
                      {isOpen
                        ? <Minus size={13} style={{ color: "var(--brand-blue)" }} />
                        : <Plus  size={13} style={{ color: "var(--brand-cinza)" }} />
                      }
                    </span>
                  </button>

                  {/* Resposta animada */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${i}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="h-[2px]"
                          aria-hidden="true"
                          style={{ background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 0%, transparent) 80%)" }}
                        />
                        <p style={{
                          padding: "clamp(14px,1.8vw,20px) clamp(16px,2vw,22px) clamp(16px,2vw,22px) 66px",
                          fontSize: "clamp(13px, 1.25vw, 14.5px)",
                          lineHeight: 1.80,
                          color: "var(--brand-cinza)",
                        }}>
                          {item.resposta}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
