"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { CONFIG } from "@/lib/config"

const etapas = [
  {
    id: "antes",
    titulo: "Antes",
    label: "Etapa 01",
    tag: "Preparação",
    tagColor: "rgba(148,110,61,0.09)",
    tagText: "var(--brand-dourado-escuro)",
    labelColor: "var(--brand-dourado-escuro)",
    accentColor: "var(--brand-dourado-escuro)",
    accentGradient: "linear-gradient(to right, #946e3d, rgba(148,110,61,0.15))",
    progColor: "var(--brand-dourado-escuro)",
    conteudo: "Você recebe um questionário prévio para compartilhar o histórico clínico, rotina alimentar e principais queixas. Assim, a consulta começa com foco no que realmente importa para a sua família.",
  },
  {
    id: "durante",
    titulo: "Durante",
    label: "Etapa 02",
    tag: "Consulta",
    tagColor: "rgba(90,148,162,0.04)",
    tagText: "var(--brand-blue)",
    labelColor: "var(--brand-blue)",
    accentColor: "var(--brand-blue)",
    accentGradient: "linear-gradient(to right, #5a94a2, color-mix(in srgb, var(--brand-blue) 0.15))",
    progColor: "var(--brand-blue)",
    conteudo: "Percorremos juntos as 54 perguntas do nosso questionário — cada uma pensada para entender hábitos alimentares, saúde intestinal, sono, comportamento e estilo de vida. A partir disso, traçamos as primeiras metas de intervenção individualizadas.",
  },
  {
    id: "apos",
    titulo: "Após",
    label: "Etapa 03",
    tag: "Resultados",
    tagColor: "rgba(205,119,120,0.09)",
    tagText: "var(--brand-rosa)",
    labelColor: "var(--brand-rosa)",
    accentColor: "var(--brand-rosa)",
    accentGradient: "linear-gradient(to right, #cd7778, rgba(205,119,120,0.15))",
    progColor: "var(--brand-rosa)",
    conteudo: "Você recebe o plano alimentar, as primeiras suplementações e o pedido de exames laboratoriais — para investigar alergias, deficiências nutricionais e inflamações que possam estar impactando o comportamento.",
  },
  {
    id: "proxima",
    titulo: "Próxima Consulta",
    label: "Etapa 04",
    tag: "Acompanhamento",
    tagColor: "rgba(148,110,61,0.09)",
    tagText: "var(--brand-dourado-escuro)",
    labelColor: "var(--brand-dourado-escuro)",
    accentColor: "var(--brand-dourado-escuro)",
    accentGradient: "linear-gradient(to right, #946e3d, rgba(148,110,61,0.15))",
    progColor: "var(--brand-dourado-escuro)",
    conteudo: "Avaliamos os ganhos da primeira fase e fazemos a leitura dos exames. Cada consulta tem uma etapa específica do tratamento, sempre adaptada à evolução e necessidade do seu filho.",
  },
]

const ilustracoes: Record<string, React.FC> = {
  antes: () => (
    <svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block', background: '#faf6f2' }}>
      <rect x="40" y="195" width="260" height="7" rx="2" fill="#e8ddd4"/>
      <rect x="60" y="202" width="10" height="38" rx="2" fill="#ddd0c5"/>
      <rect x="270" y="202" width="10" height="38" rx="2" fill="#ddd0c5"/>
      <rect x="95" y="115" width="150" height="100" rx="6" fill="var(--brand-cinza-escuro)"/>
      <rect x="101" y="121" width="138" height="88" rx="3" fill="#1a3a5c"/>
      <rect x="109" y="131" width="122" height="12" rx="2" fill="rgba(255,255,255,0.1)"/>
      <rect x="109" y="148" width="90" height="5" rx="1" fill="rgba(255,255,255,0.07)"/>
      <rect x="109" y="157" width="104" height="5" rx="1" fill="rgba(255,255,255,0.07)"/>
      <rect x="109" y="166" width="78" height="5" rx="1" fill="rgba(255,255,255,0.07)"/>
      <rect x="109" y="175" width="95" height="5" rx="1" fill="rgba(255,255,255,0.07)"/>
      <circle cx="213" cy="137" r="6" fill="rgba(148,110,61,0.5)"/>
      <polyline points="210,137 212,139 216,134" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="75" y="215" width="190" height="5" rx="2" fill="var(--brand-cinza-escuro)"/>
      <rect x="255" y="168" width="32" height="27" rx="3" fill="var(--brand-creme)" stroke="#e8ddd4" strokeWidth="1"/>
      <path d="M287 175 Q298 175 298 181 Q298 187 287 187" fill="none" stroke="#e8ddd4" strokeWidth="1.5"/>
      <rect x="260" y="173" width="22" height="3" rx="1" fill="rgba(148,110,61,0.2)"/>
      <rect x="38" y="172" width="9" height="23" rx="2" fill="#8b6f47"/>
      <ellipse cx="42" cy="166" rx="14" ry="16" fill="#5a8a5a"/>
      <ellipse cx="33" cy="174" rx="9" ry="11" fill="#4a7a4a"/>
      <ellipse cx="51" cy="175" rx="9" ry="11" fill="#6a9a6a"/>
      <rect x="150" y="55" width="82" height="110" rx="4" fill="white" stroke="rgba(148,110,61,0.2)" strokeWidth="1.5"/>
      <rect x="150" y="55" width="82" height="22" rx="4" fill="rgba(148,110,61,0.1)"/>
      <rect x="150" y="69" width="82" height="8" rx="0" fill="rgba(148,110,61,0.1)"/>
      <rect x="158" y="61" width="55" height="4" rx="2" fill="rgba(148,110,61,0.4)"/>
      <circle cx="158" cy="92" r="4" fill="rgba(148,110,61,0.2)"/><rect x="166" y="90" width="58" height="3" rx="1" fill="rgba(86,84,85,0.2)"/>
      <circle cx="158" cy="104" r="4" fill="rgba(148,110,61,0.5)"/><rect x="166" y="102" width="50" height="3" rx="1" fill="rgba(86,84,85,0.2)"/>
      <circle cx="158" cy="116" r="4" fill="rgba(148,110,61,0.2)"/><rect x="166" y="114" width="54" height="3" rx="1" fill="rgba(86,84,85,0.2)"/>
      <circle cx="158" cy="128" r="4" fill="rgba(148,110,61,0.2)"/><rect x="166" y="126" width="46" height="3" rx="1" fill="rgba(86,84,85,0.2)"/>
      <rect x="45" y="62" width="92" height="68" rx="5" fill="rgba(148,110,61,0.04)" stroke="rgba(148,110,61,0.2)" strokeWidth="1"/>
      <polyline points="45,62 91,105 137,62" fill="none" stroke="rgba(148,110,61,0.3)" strokeWidth="1.2"/>
    </svg>
  ),
  durante: () => (
    <svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block', background: '#f0f4f8' }}>
      <rect x="18" y="28" width="304" height="210" rx="12" fill="#1a1f2e"/>
      <rect x="28" y="40" width="137" height="112" rx="6" fill="#253451"/>
      <rect x="175" y="40" width="137" height="112" rx="6" fill="#2a3a50"/>
      <rect x="28" y="162" width="137" height="66" rx="6" fill="#1f2d45"/>
      <rect x="175" y="162" width="137" height="66" rx="6" fill="#243044"/>
      <circle cx="96" cy="85" r="24" fill="#3d5275"/><circle cx="96" cy="75" r="11" fill="#5a7a9a"/><ellipse cx="96" cy="105" rx="20" ry="11" fill="#3d5275"/>
      <rect x="34" y="140" width="68" height="16" rx="3" fill="rgba(90,148,162,0.8)"/>
      <rect x="39" y="144" width="44" height="3" rx="1" fill="white"/><rect x="39" y="149" width="32" height="2" rx="1" fill="rgba(255,255,255,0.55)"/>
      <circle cx="244" cy="82" r="22" fill="#3d4a5c"/><circle cx="235" cy="76" r="9" fill="#5a6a7a"/><circle cx="254" cy="79" r="7" fill="#4a5a6a"/><ellipse cx="244" cy="102" rx="24" ry="11" fill="#3d4a5c"/>
      <rect x="180" y="140" width="65" height="16" rx="3" fill="rgba(0,0,0,0.35)"/><rect x="185" y="144" width="40" height="3" rx="1" fill="rgba(255,255,255,0.65)"/>
      <rect x="32" y="167" width="88" height="54" rx="4" fill="#253040"/>
      <rect x="40" y="176" width="70" height="2" rx="1" fill="rgba(255,255,255,0.3)"/><rect x="40" y="183" width="55" height="2" rx="1" fill="rgba(255,255,255,0.2)"/>
      <rect x="40" y="190" width="65" height="2" rx="1" fill="rgba(255,255,255,0.2)"/><rect x="40" y="197" width="48" height="2" rx="1" fill="rgba(255,255,255,0.2)"/>
      <rect x="100" y="250" width="140" height="26" rx="13" fill="rgba(255,255,255,0.06)"/>
      <circle cx="130" cy="263" r="10" fill="#2a7a40"/><circle cx="170" cy="263" r="10" fill="#404060"/><circle cx="210" cy="263" r="10" fill="#7a2a2a"/>
      <rect x="127" y="257" width="6" height="9" rx="3" fill="white"/>
      <path d="M125 263 Q125 270 130 270 Q135 270 135 263" fill="none" stroke="white" strokeWidth="1.2"/>
      <rect x="163" y="260" width="9" height="7" rx="1.5" fill="white"/><polyline points="172,261 177,259 177,269 172,267" fill="white"/>
    </svg>
  ),
  apos: () => (
    <svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block', background: '#fdf8f6' }}>
      <rect x="55" y="18" width="145" height="200" rx="6" fill="white" stroke="rgba(205,119,120,0.2)" strokeWidth="1.5"/>
      <rect x="55" y="18" width="145" height="30" rx="6" fill="rgba(205,119,120,0.1)"/><rect x="55" y="40" width="145" height="8" rx="0" fill="rgba(205,119,120,0.1)"/>
      <rect x="66" y="26" width="85" height="5" rx="2" fill="rgba(205,119,120,0.45)"/><rect x="66" y="34" width="58" height="3" rx="1" fill="rgba(205,119,120,0.25)"/>
      <rect x="66" y="58" width="118" height="3" rx="1" fill="rgba(86,84,85,0.18)"/>
      <rect x="66" y="78" width="124" height="72" rx="3" fill="rgba(86,84,85,0.03)" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <line x1="66" y1="92" x2="190" y2="92" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <line x1="66" y1="106" x2="190" y2="106" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <line x1="66" y1="120" x2="190" y2="120" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <line x1="66" y1="134" x2="190" y2="134" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <line x1="113" y1="78" x2="113" y2="150" stroke="rgba(86,84,85,0.09)" strokeWidth="0.5"/>
      <rect x="70" y="81" width="36" height="4" rx="1" fill="rgba(205,119,120,0.3)"/><rect x="117" y="81" width="48" height="4" rx="1" fill="rgba(205,119,120,0.3)"/>
      <rect x="70" y="96" width="30" height="3" rx="1" fill="rgba(86,84,85,0.16)"/><rect x="117" y="96" width="40" height="3" rx="1" fill="rgba(86,84,85,0.16)"/>
      <rect x="70" y="110" width="34" height="3" rx="1" fill="rgba(86,84,85,0.16)"/><rect x="117" y="110" width="44" height="3" rx="1" fill="rgba(86,84,85,0.16)"/>
      <circle cx="175" cy="200" r="11" fill="rgba(205,119,120,0.12)" stroke="rgba(205,119,120,0.35)" strokeWidth="1.5"/>
      <polyline points="170,200 174,204 180,196" fill="none" stroke="var(--brand-rosa)" strokeWidth="2" strokeLinecap="round"/>
      <rect x="222" y="72" width="30" height="60" rx="6" fill="#e8d5c4" stroke="rgba(148,110,61,0.25)" strokeWidth="1"/>
      <rect x="224" y="61" width="26" height="15" rx="4" fill="#f0e8d8" stroke="rgba(148,110,61,0.18)" strokeWidth="1"/>
      <rect x="258" y="82" width="28" height="54" rx="6" fill="#d5e4d5" stroke="rgba(116,170,104,0.28)" strokeWidth="1"/>
      <rect x="260" y="71" width="24" height="14" rx="4" fill="#e5f0e5" stroke="rgba(116,170,104,0.18)" strokeWidth="1"/>
      <rect x="210" y="155" width="108" height="80" rx="7" fill="white" stroke="rgba(90,148,162,0.18)" strokeWidth="1"/>
      <rect x="210" y="155" width="108" height="22" rx="7" fill="rgba(90,148,162,0.04)"/><rect x="210" y="169" width="108" height="8" rx="0" fill="rgba(90,148,162,0.04)"/>
      <rect x="218" y="160" width="65" height="4" rx="1" fill="rgba(90,148,162,0.35)"/>
      <rect x="218" y="185" width="90" height="2" rx="1" fill="rgba(86,84,85,0.18)"/><rect x="218" y="192" width="75" height="2" rx="1" fill="rgba(86,84,85,0.13)"/>
      <rect x="218" y="199" width="82" height="2" rx="1" fill="rgba(86,84,85,0.13)"/>
    </svg>
  ),
  proxima: () => (
    <svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block', background: '#f8f5f0' }}>
      <rect x="25" y="25" width="290" height="175" rx="9" fill="white" stroke="rgba(148,110,61,0.12)" strokeWidth="1"/>
      <rect x="25" y="25" width="290" height="32" rx="9" fill="rgba(148,110,61,0.05)"/>
      <rect x="38" y="33" width="85" height="5" rx="2" fill="rgba(148,110,61,0.35)"/>
      <line x1="48" y1="85" x2="300" y2="85" stroke="rgba(86,84,85,0.07)" strokeWidth="0.5"/>
      <line x1="48" y1="105" x2="300" y2="105" stroke="rgba(86,84,85,0.07)" strokeWidth="0.5"/>
      <line x1="48" y1="125" x2="300" y2="125" stroke="rgba(86,84,85,0.07)" strokeWidth="0.5"/>
      <line x1="48" y1="145" x2="300" y2="145" stroke="rgba(86,84,85,0.07)" strokeWidth="0.5"/>
      <line x1="48" y1="165" x2="300" y2="165" stroke="rgba(86,84,85,0.07)" strokeWidth="0.5"/>
      <path d="M55 162 Q88 152 120 144 Q152 134 184 117 Q216 96 248 80 Q270 68 298 60" fill="none" stroke="var(--brand-dourado-escuro)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M55 162 Q88 152 120 144 Q152 134 184 117 Q216 96 248 80 Q270 68 298 60 L298 180 L55 180 Z" fill="rgba(148,110,61,0.03)"/>
      <path d="M55 170 Q88 165 120 162 Q152 157 184 148 Q216 137 248 123 Q270 112 298 102" fill="none" stroke="var(--brand-blue)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="5,3"/>
      <circle cx="120" cy="144" r="4" fill="white" stroke="var(--brand-dourado-escuro)" strokeWidth="2"/>
      <circle cx="184" cy="117" r="4" fill="white" stroke="var(--brand-dourado-escuro)" strokeWidth="2"/>
      <circle cx="248" cy="80" r="5" fill="var(--brand-dourado-escuro)" stroke="rgba(148,110,61,0.3)" strokeWidth="3"/>
      <circle cx="298" cy="60" r="4" fill="white" stroke="var(--brand-dourado-escuro)" strokeWidth="2"/>
      <rect x="228" y="48" width="66" height="24" rx="4" fill="var(--brand-dourado-escuro)"/>
      <polygon points="256,72 262,72 259,79" fill="var(--brand-dourado-escuro)"/>
      <rect x="234" y="53" width="32" height="3" rx="1" fill="rgba(255,255,255,0.8)"/>
      <rect x="234" y="59" width="46" height="3" rx="1" fill="rgba(255,255,255,0.5)"/>
      <rect x="38" y="210" width="88" height="58" rx="7" fill="white" stroke="rgba(148,110,61,0.12)" strokeWidth="1"/>
      <rect x="38" y="210" width="88" height="4" rx="7" fill="var(--brand-dourado-escuro)"/>
      <rect x="46" y="222" width="38" height="6" rx="2" fill="rgba(148,110,61,0.25)"/>
      <rect x="46" y="232" width="62" height="2" rx="1" fill="rgba(86,84,85,0.18)"/><rect x="46" y="238" width="50" height="2" rx="1" fill="rgba(86,84,85,0.13)"/>
      <rect x="138" y="210" width="88" height="58" rx="7" fill="white" stroke="rgba(90,148,162,0.05)" strokeWidth="1"/>
      <rect x="138" y="210" width="88" height="4" rx="7" fill="var(--brand-blue)"/>
      <rect x="146" y="222" width="38" height="6" rx="2" fill="rgba(90,148,162,0.25)"/>
      <rect x="146" y="232" width="62" height="2" rx="1" fill="rgba(86,84,85,0.18)"/>
      <rect x="238" y="210" width="80" height="58" rx="7" fill="white" stroke="rgba(116,170,104,0.12)" strokeWidth="1"/>
      <rect x="238" y="210" width="80" height="4" rx="7" fill="#74aa68"/>
      <rect x="246" y="222" width="38" height="6" rx="2" fill="rgba(116,170,104,0.25)"/>
      <rect x="246" y="232" width="56" height="2" rx="1" fill="rgba(86,84,85,0.18)"/>
    </svg>
  ),
}

export function Timeline() {
  const [cur, setCur] = useState(0)
  const [auto, setAuto] = useState(true)
  const etapa = etapas[cur]

  // Paletas completas por etapa — fundo, glow, linha topo, card
  const paletas = [
    { // Antes — ouro
      bg: '#f7f2eb',
      bgCard: '#fffdf8',
      linhaTop: 'linear-gradient(90deg, transparent, rgba(148,110,61,0.55) 40%, rgba(237,216,150,0.45) 60%, transparent)',
      glow1: 'radial-gradient(circle, rgba(148,110,61,0.13) 0%, transparent 65%)',
      glow2: 'radial-gradient(circle, rgba(237,216,150,0.09) 0%, transparent 65%)',
      cardBorder: 'rgba(148,110,61,0.18)',
      cardAccent: 'linear-gradient(to right, #946e3d, rgba(148,110,61,0.15))',
    },
    { // Durante — teal
      bg: '#eef5f7',
      bgCard: '#f8fcfd',
      linhaTop: 'linear-gradient(90deg, transparent, rgba(90,148,162,0.55) 40%, rgba(111,173,185,0.45) 60%, transparent)',
      glow1: 'radial-gradient(circle, rgba(90,148,162,0.14) 0%, transparent 65%)',
      glow2: 'radial-gradient(circle, rgba(74,122,135,0.08) 0%, transparent 65%)',
      cardBorder: 'rgba(90,148,162,0.2)',
      cardAccent: 'linear-gradient(to right, #5a94a2, rgba(90,148,162,0.15))',
    },
    { // Após — rosa
      bg: '#f7efef',
      bgCard: '#fdf9f9',
      linhaTop: 'linear-gradient(90deg, transparent, rgba(205,119,120,0.55) 40%, rgba(205,119,120,0.35) 60%, transparent)',
      glow1: 'radial-gradient(circle, rgba(205,119,120,0.13) 0%, transparent 65%)',
      glow2: 'radial-gradient(circle, rgba(205,119,120,0.07) 0%, transparent 65%)',
      cardBorder: 'rgba(205,119,120,0.2)',
      cardAccent: 'linear-gradient(to right, #cd7778, rgba(205,119,120,0.15))',
    },
    { // Próxima — ouro
      bg: '#f7f2eb',
      bgCard: '#fffdf8',
      linhaTop: 'linear-gradient(90deg, transparent, rgba(148,110,61,0.55) 40%, rgba(237,216,150,0.45) 60%, transparent)',
      glow1: 'radial-gradient(circle, rgba(148,110,61,0.13) 0%, transparent 65%)',
      glow2: 'radial-gradient(circle, rgba(237,216,150,0.09) 0%, transparent 65%)',
      cardBorder: 'rgba(148,110,61,0.18)',
      cardAccent: 'linear-gradient(to right, #946e3d, rgba(148,110,61,0.15))',
    },
  ]
  const paleta = paletas[cur]

  const nav = useCallback((d: number) => {
    setCur(c => (c + d + etapas.length) % etapas.length)
    setAuto(false)
  }, [])

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setCur(c => (c + 1) % etapas.length), 6000)
    return () => clearTimeout(t)
  }, [cur, auto])

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'var(--brand-creme)',
        paddingTop: 'clamp(48px, 7vw, 120px)',
        paddingBottom: 'clamp(64px, 8vw, 140px)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/*  Efeitos de fundo  */}
      {/* Glows animados */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(148,110,61,0.1) 0%, transparent 65%)', top: -200, right: -200 }}
        animate={{ x: [-15, 0, -15], y: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,148,162,0.04) 0%, transparent 65%)', bottom: -140, left: -120 }}
        animate={{ x: [0, 12, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Watermark */}
      <div className="absolute pointer-events-none select-none" style={{ fontFamily: 'var(--font-serif, Georgia)', fontSize: 220, fontWeight: 900, color: 'rgba(148,110,61,0.04)', textTransform: 'uppercase', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap', letterSpacing: '-.02em' }}>CONSULTA</div>

      {/* Linha topo dinâmica */}
      <motion.div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{ height: 3 }}
        animate={{ background: paleta.linhaTop }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />
      <div className="absolute left-[10%] right-[10%]" style={{ bottom: 40, height: 1, background: 'linear-gradient(90deg, transparent, rgba(148,110,61,0.15), transparent)' }} />

      {/* Glow dinâmico principal */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 500, height: 500, borderRadius: '50%', top: -200, right: -200 }}
        animate={{ background: paleta.glow1 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />
      {/* Glow dinâmico secundário */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 380, height: 380, borderRadius: '50%', bottom: -140, left: -120 }}
        animate={{ background: paleta.glow2 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />
      {/* Glow centro pulsante */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 260, height: 260, borderRadius: '50%', top: '30%', left: '30%' }}
        animate={{ background: paleta.glow2, scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ background: { duration: 0.7 }, scale: { duration: 6, repeat: Infinity }, opacity: { duration: 6, repeat: Infinity } }}
      />

      {/* Circles decorativos */}
      <div className="absolute pointer-events-none rounded-full" style={{ width: 200, height: 200, border: '1px solid rgba(148,110,61,0.14)', top: -60, left: -40 }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 120, height: 120, border: '1px solid rgba(90,148,162,0.05)', bottom: 60, right: -20 }} />
      <div className="absolute pointer-events-none rounded-full" style={{ width: 80, height: 80, border: '1px solid rgba(205,119,120,0.1)', top: '40%', right: '10%' }} />

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">

        {/* Header */}
        <motion.div
          className="mb-8 lg:mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px" style={{ background: 'var(--brand-dourado-escuro)' }} />
            <span className="font-bold uppercase" style={{ fontSize: 12, letterSpacing: '0.3em', color: 'var(--brand-dourado-escuro)', fontFamily: 'var(--font-sans)' }}>Passo a passo</span>
          </div>
          <h2 className="font-serif uppercase" style={{ fontSize: 'clamp(34px, 5.5vw, 52px)', fontWeight: 700, color: 'var(--brand-cinza)', lineHeight: 1, whiteSpace: 'nowrap' }}>
            COMO É A <span style={{ color: 'var(--brand-rosa)' }}>CONSULTA?</span>
          </h2>
        </motion.div>

        {/* Tabs — DESKTOP apenas */}
        <motion.div
          className="hidden md:flex flex-wrap gap-1 mb-6 w-fit rounded-full"
          style={{ background: 'rgba(148,110,61,0.1)', border: '1px solid rgba(148,110,61,0.15)', padding: 4 }}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {etapas.map((e, i) => (
            <button
              key={e.id}
              onClick={() => { setCur(i); setAuto(false) }}
              className="font-bold uppercase transition-all duration-300"
              style={{
                padding: '9px 20px',
                borderRadius: 160,
                fontSize: 12,
                letterSpacing: '0.08em',
                cursor: 'pointer',
                border: 'none',
                background: i === cur ? 'white' : 'transparent',
                color: i === cur ? e.accentColor : 'var(--brand-cinza)',
                boxShadow: i === cur ? '0 2px 12px rgba(148,110,61,0.15)' : 'none',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {e.titulo}
            </button>
          ))}
        </motion.div>


        {/* Card de conteúdo — exibe texto da etapa ativa */}
        <motion.div
          className="rounded-[20px] overflow-hidden relative"
          animate={{
            borderColor: paleta.cardBorder,
            boxShadow: `0 2px 4px rgba(0,0,0,0.05), 0 8px 32px ${etapa.accentColor}18`,
          }}
          style={{
            background: 'white',
            border: '1px solid rgba(148,110,61,0.16)',
            marginBottom: 20,
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ borderColor: { duration: 0.6 }, boxShadow: { duration: 0.6 }, opacity: { delay: 0.15 }, y: { delay: 0.15 } }}
        >
          {/* Linha acento topo */}
          <motion.div
            style={{ height: 3, width: '100%' }}
            animate={{ background: paleta.cardAccent }}
            transition={{ duration: 0.6 }}
          />

          <div className="p-6 md:p-8 lg:p-10">
            {/* Tag + label */}
            <div className="flex items-center gap-3 mb-4">
              <motion.span
                animate={{ background: etapa.tagColor, color: etapa.tagText }}
                transition={{ duration: 0.4 }}
                style={{
                  display: 'inline-block',
                  padding: '4px 14px',
                  borderRadius: 100,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase' as const,
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {etapa.tag}
              </motion.span>
              <span style={{ fontSize: 10, color: 'rgba(86,84,85,0.38)', fontFamily: 'var(--font-sans)', letterSpacing: '0.1em', textTransform: 'uppercase' as const }}>
                {etapa.label}
              </span>
            </div>

            {/* Título */}
            <AnimatePresence mode="wait">
              <motion.h3
                key={`titulo-${cur}`}
                className="font-serif uppercase"
                style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 700, color: 'var(--brand-cinza)', lineHeight: 1, marginBottom: 16 }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {etapa.titulo}
              </motion.h3>
            </AnimatePresence>

            {/* Linha divisória */}
            <motion.div
              className="mb-5"
              style={{ height: 1 }}
              animate={{ background: `linear-gradient(to right, ${etapa.accentColor}28, transparent)` }}
              transition={{ duration: 0.5 }}
            />

            {/* Conteúdo */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`conteudo-${cur}`}
                style={{
                  fontSize: 'clamp(14px, 1.6vw, 16px)',
                  lineHeight: 1.78,
                  color: 'var(--brand-cinza)',
                  fontFamily: 'var(--font-sans)',
                  maxWidth: 680,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                {etapa.conteudo}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Footer nav */}
        <div className="flex items-center gap-3 mt-5">
          {/* Botão prev — ghost na cor da etapa */}
          <motion.button
            onClick={() => nav(-1)}
            className="flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200"
            animate={{ borderColor: `${etapa.accentColor}40`, color: etapa.accentColor }}
            transition={{ duration: 0.5 }}
            style={{ width: 38, height: 38, borderRadius: '50%', border: `1px solid ${etapa.accentColor}40`, background: 'transparent', cursor: 'pointer', flexShrink: 0 }}
          >
            <ChevronLeft size={14} />
          </motion.button>

          {/* Barra de progresso dinâmica */}
          <div className="flex-1 relative" style={{ height: 1.5, borderRadius: 2 }}>
            <motion.div
              className="absolute inset-0"
              animate={{ background: `${etapa.accentColor}20` }}
              style={{ borderRadius: 2 }}
              transition={{ duration: 0.5 }}
            />
            <motion.div
              style={{ height: '100%', borderRadius: 2, position: 'relative' }}
              animate={{
                width: `${((cur + 1) / etapas.length) * 100}%`,
                background: etapa.accentColor,
                boxShadow: `0 0 8px ${etapa.accentColor}60`,
              }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              <motion.div
                style={{ position: 'absolute', right: -3, top: -2.5, width: 7, height: 7, borderRadius: '50%' }}
                animate={{ background: etapa.accentColor, boxShadow: `0 0 0 4px ${etapa.accentColor}30, 0 0 16px ${etapa.accentColor}60` }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </div>

          {/* Dots dinâmicos */}
          <div className="flex items-center gap-1.5">
            {etapas.map((e, i) => (
              <motion.button
                key={e.id}
                onClick={() => { setCur(i); setAuto(false) }}
                animate={{
                  width: i === cur ? 22 : 6,
                  background: i === cur ? etapa.accentColor : `${etapa.accentColor}28`,
                  boxShadow: i === cur ? `0 2px 10px ${etapa.accentColor}40` : 'none',
                }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                style={{ height: 6, borderRadius: 3, cursor: 'pointer', border: 'none', padding: 0, flexShrink: 0 }}
              />
            ))}
          </div>

          {/* Botão next — sólido na cor da etapa */}
          <motion.button
            onClick={() => nav(1)}
            className="flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200"
            animate={{ background: etapa.accentColor, boxShadow: `0 4px 18px ${etapa.accentColor}45` }}
            transition={{ duration: 0.5 }}
            style={{ width: 38, height: 38, borderRadius: '50%', border: 'none', color: 'white', cursor: 'pointer', flexShrink: 0 }}
          >
            <ChevronRight size={14} />
          </motion.button>
        </div>

        {/* CTA */}
        <motion.div
          className="flex justify-center mt-8"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a
            href={CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center font-bold uppercase text-white rounded-full w-full md:w-auto"
            style={{
              background: 'var(--brand-blue)',
              boxShadow: '0 6px 28px rgba(90,148,162,0.32)',
              fontFamily: 'var(--font-sans)',
              fontSize: 13,
              letterSpacing: '0.18em',
              padding: '18px 52px',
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
