import { Hero } from "@/components/sections/hero"
import { DorConexao } from "@/components/sections/dor-conexao"
import { Metodo } from "@/components/sections/metodo"
import { Congresso } from "@/components/sections/congresso"
import { ComoFunciona } from "@/components/sections/como-funciona"
import { ParaQuem } from "@/components/sections/paraquem"
import { Depoimentos } from "@/components/sections/depoimentos"
import { Sobre } from "@/components/sections/sobre"
import { FAQ } from "@/components/sections/faq"
import { Bonus } from "@/components/sections/bonus"
import { HotmartSection } from "@/components/sections/hotmart"
import { YouTubeSection } from "@/components/sections/youtube"
import { Footer } from "@/components/sections/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-bg">
      {/* 1. Hero */}
      <Hero />
      {/* 2. Dor / Conexão emocional */}
      <DorConexao />
      {/* 3. Método NEURODESENVOLVER TEA */}
      <Metodo />
      {/* 4. Congresso — autoridade internacional */}
      <Congresso />
      {/* 5. Como Funciona — 4 passos */}
      <ComoFunciona />
      {/* 6. Para Quem É */}
      <ParaQuem />
      {/* 8. Depoimentos */}
      <Depoimentos />
      {/* 9. Sobre */}
      <Sobre />
      {/* 10. FAQ */}
      <FAQ />
      {/* 11. Bônus */}
      <Bonus />
      {/* 12. Hotmart */}
      <HotmartSection />
      {/* 13. YouTube */}
      <YouTubeSection />
      {/* 14. Footer */}
      <Footer />
      {/* Flutuante */}
      <WhatsAppButton />
    </main>
  )
}
