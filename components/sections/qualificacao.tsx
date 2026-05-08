"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CONFIG } from "@/lib/config"

const schema = z.object({
  nome:    z.string().min(2, "Informe seu nome completo"),
  idade:   z.string().min(1, "Informe a idade do seu filho"),
  desafio: z.enum(["Sono", "Alimentação", "Fala", "Comportamento", "Intestino", "Outros"], {
    errorMap: () => ({ message: "Selecione o principal desafio" }),
  }),
  lgpd: z.boolean().refine(v => v === true, { message: "É necessário concordar para continuar" }),
})

type FormData = z.infer<typeof schema>

const desafios: FormData["desafio"][] = ["Sono", "Alimentação", "Fala", "Comportamento", "Intestino", "Outros"]

export function Qualificacao() {
  const [enviado, setEnviado] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  function onSubmit(data: FormData) {
    const msg = CONFIG.qualificationMessageTemplate
      .replace("{nome}", data.nome)
      .replace("{idade}", data.idade)
      .replace("{desafio}", data.desafio)

    const base = "https://wa.me/message/QUA5WT26P6C7H1"
    window.open(`${base}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer")
    setEnviado(true)
  }

  const inputBase: React.CSSProperties = {
    width: "100%",
    padding: ".875rem 1rem",
    borderRadius: 12,
    fontSize: 15,
    color: "var(--brand-cinza-escuro)",
    outline: "none",
    background: "white",
    boxSizing: "border-box",
    transition: "border-color .2s",
  }

  return (
    <section
      id="qualificacao"
      aria-label="Formulário de qualificação"
      className="relative overflow-hidden section-padding"
      style={{ background: "var(--brand-creme)" }}
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--brand-blue) 20%, transparent), transparent)" }} />
      <div aria-hidden="true" className="absolute pointer-events-none" style={{ width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--brand-blue) 4%, transparent) 0%, transparent 70%)", top: -200, right: -200 }} />

      <div className="max-w-xl mx-auto px-4 md:px-6">

        {/* Card principal — fundo branco, contraste correto */}
        <div
          className="card-depth-2 relative overflow-hidden"
          style={{
            background: "white",
            borderRadius: 24,
            padding: "clamp(2rem, 5vw, 3.5rem)",
            border: "1px solid color-mix(in srgb, var(--brand-blue) 15%, transparent)",
          }}
        >
          {/* Linha topo colorida */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px]" style={{ background: "linear-gradient(to right, var(--brand-blue), color-mix(in srgb, var(--brand-blue) 30%, transparent))" }} />

          {/* Header */}
          <div className="text-center mb-8">
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[9.5px] font-bold tracking-[0.3em] uppercase border mb-4"
              style={{
                background: "color-mix(in srgb, var(--brand-blue) 7%, transparent)",
                borderColor: "color-mix(in srgb, var(--brand-blue) 18%, transparent)",
                color: "var(--brand-blue)",
              }}
            >
              Próximo Passo
            </span>
            <h2
              className="font-serif"
              style={{ fontSize: "clamp(1.6rem, 3.8vw, 2.4rem)", fontWeight: 700, lineHeight: 1.1, color: "var(--brand-cinza-escuro)", hyphens: "none" }}
            >
              Entender o investimento e a agenda
            </h2>
            <p className="mt-3" style={{ fontSize: "clamp(.88rem, 1.4vw, 1rem)", lineHeight: 1.72, color: "var(--brand-cinza)" }}>
              Preencha as informações abaixo e receba detalhes diretamente no WhatsApp.
            </p>
          </div>

          {enviado ? (
            <div className="text-center py-8">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ background: "color-mix(in srgb, var(--brand-blue) 10%, transparent)" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="var(--brand-blue)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-serif mb-3" style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--brand-cinza-escuro)" }}>Mensagem enviada!</h3>
              <p style={{ fontSize: 15, color: "var(--brand-cinza)", lineHeight: 1.65 }}>
                Em breve a Dra. Joice entrará em contato com os detalhes de agenda.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              role="form"
              aria-label="Formulário de qualificação para consulta"
              className="flex flex-col gap-5"
            >
              {/* Nome */}
              <div>
                <label htmlFor="q-nome" className="block text-[12px] font-semibold tracking-[.08em] mb-2" style={{ color: "var(--brand-cinza-escuro)" }}>
                  Seu nome *
                </label>
                <input
                  id="q-nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Como prefere ser chamado(a)"
                  aria-invalid={!!errors.nome}
                  aria-describedby={errors.nome ? "err-nome" : undefined}
                  {...register("nome")}
                  style={{ ...inputBase, border: `1.5px solid ${errors.nome ? "var(--brand-rosa)" : "var(--brand-neutral)"}` }}
                  onFocus={e => { if (!errors.nome) (e.target as HTMLInputElement).style.borderColor = "var(--brand-blue)" }}
                  onBlur={e => { if (!errors.nome) (e.target as HTMLInputElement).style.borderColor = "var(--brand-neutral)" }}
                />
                {errors.nome && <p id="err-nome" role="alert" className="mt-1.5 text-[12px]" style={{ color: "var(--brand-rosa)" }}>{errors.nome.message}</p>}
              </div>

              {/* Idade filho */}
              <div>
                <label htmlFor="q-idade" className="block text-[12px] font-semibold tracking-[.08em] mb-2" style={{ color: "var(--brand-cinza-escuro)" }}>
                  Idade do seu filho(a) *
                </label>
                <input
                  id="q-idade"
                  type="text"
                  placeholder="Ex: 7 anos"
                  aria-invalid={!!errors.idade}
                  aria-describedby={errors.idade ? "err-idade" : undefined}
                  {...register("idade")}
                  style={{ ...inputBase, border: `1.5px solid ${errors.idade ? "var(--brand-rosa)" : "var(--brand-neutral)"}` }}
                  onFocus={e => { if (!errors.idade) (e.target as HTMLInputElement).style.borderColor = "var(--brand-blue)" }}
                  onBlur={e => { if (!errors.idade) (e.target as HTMLInputElement).style.borderColor = "var(--brand-neutral)" }}
                />
                {errors.idade && <p id="err-idade" role="alert" className="mt-1.5 text-[12px]" style={{ color: "var(--brand-rosa)" }}>{errors.idade.message}</p>}
              </div>

              {/* Desafio */}
              <div>
                <label htmlFor="q-desafio" className="block text-[12px] font-semibold tracking-[.08em] mb-2" style={{ color: "var(--brand-cinza-escuro)" }}>
                  Principal desafio do seu filho *
                </label>
                <select
                  id="q-desafio"
                  aria-invalid={!!errors.desafio}
                  aria-describedby={errors.desafio ? "err-desafio" : undefined}
                  defaultValue=""
                  {...register("desafio")}
                  style={{ ...inputBase, border: `1.5px solid ${errors.desafio ? "var(--brand-rosa)" : "var(--brand-neutral)"}`, appearance: "none", cursor: "pointer" }}
                >
                  <option value="" disabled>Selecione uma opção</option>
                  {desafios.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.desafio && <p id="err-desafio" role="alert" className="mt-1.5 text-[12px]" style={{ color: "var(--brand-rosa)" }}>{errors.desafio.message}</p>}
              </div>

              {/* LGPD */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("lgpd")}
                    aria-invalid={!!errors.lgpd}
                    aria-describedby={errors.lgpd ? "err-lgpd" : undefined}
                    className="mt-0.5 flex-shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ width: 16, height: 16, accentColor: "var(--brand-blue)", cursor: "pointer" }}
                  />
                  <span className="text-[12px] leading-relaxed" style={{ color: "var(--brand-cinza)" }}>
                    🔒 Concordo com o uso dos meus dados apenas para contato referente à consulta, em conformidade com a LGPD.
                  </span>
                </label>
                {errors.lgpd && <p id="err-lgpd" role="alert" className="mt-1.5 text-[12px]" style={{ color: "var(--brand-rosa)" }}>{errors.lgpd.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="cta-btn flex items-center justify-center gap-2.5 w-full px-7 py-4 rounded-full font-bold uppercase text-[12px] tracking-[.18em] text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-70"
                style={{ background: "var(--brand-blue)", boxShadow: "0 6px 24px color-mix(in srgb, var(--brand-blue) 38%, transparent)", cursor: isSubmitting ? "wait" : "pointer" }}
                aria-label="Entender investimento e agenda — enviar para WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white"/>
                </svg>
                {isSubmitting ? "Aguarde…" : "ENTENDER INVESTIMENTO + AGENDA"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
