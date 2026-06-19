import type { Metadata } from "next";
import Calculator from "@/components/Calculator";
import HeroTicker from "@/components/HeroTicker";
import WorkerCards from "@/components/WorkerCards";
import INSSTable from "@/components/INSSTable";
import ProfileCarousel from "@/components/ProfileCarousel";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Salário Líquido: Calculadora 2026 — Calcule seu Salário Exato",
  description:
    "Utilize nossa versão totalmente atualizada de 2026. Calculadora de Salário Líquido. Calcular o Imposto de Renda e suas deduções da previdência social sem erros, gratuitamente!",
  alternates: { canonical: "https://icalculadorasalarioliquido.com.br" },
  openGraph: {
    title: "Calculadora de Salário Líquido 2026, gratuitamente.",
    description:
      "Totalmente atualizada para 2026. Nova isenção IRRF até R$ 5.000 (Lei 15.270/2025). Tabelas oficiais da RFB.",
    url: "https://icalculadorasalarioliquido.com.br",
  },
};

export default function Home() {
  return (
    <div style={{ background: "#f5f8fc" }}>
      {/* Hero */}
      <section className="g-hero" style={{ padding: "120px 0 80px", position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
        {/* YouTube video background */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
          <iframe
            src="https://www.youtube.com/embed/VfhuszZxT90?autoplay=1&mute=1&loop=1&playlist=VfhuszZxT90&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
            allow="autoplay; encrypted-media"
            style={{ width: "177.78vh", minWidth: "100%", height: "56.25vw", minHeight: "110%", position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%) scale(1.1)", border: "none", opacity: 0.5 }}
            title="hero background"
          />
          {/* Left-to-right gradient: solid navy left, transparent right */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,55,98,0.95) 0%, rgba(0,55,98,0.85) 35%, rgba(0,55,98,0.3) 55%, transparent 65%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ maxWidth: 744, textAlign: "left" }}>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#fff", marginBottom: 20, lineHeight: 1.2 }}>
              Calculadora de Salário Líquido 2026, gratuitamente.
            </h1>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.9)", marginBottom: 20, lineHeight: 1.8 }}>
              Totalmente atualizada para as tabelas de impostos da Receita Federal do Brasil de 2026, incluindo a nova isenção do IRRF (Imposto de Renda Retido na Fonte) de até R$ 5.000/mês, nos termos da Lei 15.270/2025.
            </p>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", marginBottom: 20, lineHeight: 1.8 }}>
              Nossa Calculadora de Salário Líquido converte sua renda bruta exata em resultado líquido ao integrar as tabelas de retenção progressivas e precisas do IRRF, as contribuições progressivas para o INSS de 7,5% a 14% e o cálculo do FGTS; eliminamos as suposições sobre a folha de pagamento para que você possa planejar sua liberdade financeira.
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 28, lineHeight: 1.7, fontStyle: "italic" }}>
              A solução completa para funcionários assalariados, autônomos, freelancers ou trabalhadores de meio período.
            </p>
            <div style={{ marginBottom: 28 }}>
              <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "#ffd166", color: "#003762", fontWeight: 500, borderRadius: 50, padding: "14px 32px", fontSize: 15, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
                Calcule meu salário líquido
              </a>
            </div>
            <HeroTicker />
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" style={{ padding: "40px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div data-aos="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: "#003762", marginBottom: 12 }}>
              Calcule seu Salário Líquido Agora
            </h2>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.7, maxWidth: 580, margin: "0 auto" }}>
              Informe seu salário bruto e perfil profissional. O resultado é calculado automaticamente com base nas tabelas oficiais do IRRF e INSS 2026.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="100">
            <Calculator />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section style={{ background: "#003762", padding: "40px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div data-aos="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, color: "#fff" }}>
              Duas ferramentas, três passos, e você sabe exatamente onde está!
            </h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginTop: 12, maxWidth: 600, margin: "12px auto 0" }}>
              Nosso guia do usuário de 3 etapas mostra exatamente como fazer isso. Calcule seu salário líquido e simule descontos salariais em apenas 5 segundos, sem necessidade de conhecimento prévio.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="steps-grid">
            {[
              { step: "1", title: "Selecione seu perfil de trabalho", desc: "Empregado assalariado, freelancer, autônomo, trabalhador de meio período ou regime de Cálculo Proporcional. Ambas as ferramentas utilizam as tabelas oficiais da Receita Federal do Brasil (IRRF) e as alíquotas de contribuição do INSS para sua situação profissional específica." },
              { step: "2", title: "Insira seu salário bruto", desc: "Insira seu salário bruto para calcular deduções salariais. Ajuste as variáveis abaixo para calcular desconto salarial. Os valores são calculados com maior precisão, permitindo uma simulação salarial mais confiável." },
              { step: "3", title: "Veja seus resultados", desc: "Veja seus resultados, compare o detalhamento mensal, anual e proporcional do seu salário e tenha total clareza sobre sua remuneração." },
            ].map((item, i) => (
              <div key={item.step} data-aos="fade-up" data-aos-delay={i * 100} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, background: "#ffd166", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "#003762", fontWeight: 700, fontSize: 15 }}>{item.step}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Worker Profiles */}
      <section id="profiles" style={{ background: "#fff", padding: "64px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="profiles-grid">
          {/* Text */}
          <div data-aos="fade-right">
            <h3 style={{ fontSize: 28, fontWeight: 700, color: "#003762", marginBottom: 20, lineHeight: 1.3 }}>
              Quem pode usar o Calculadora de Salário Líquido?
            </h3>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8, marginBottom: 16 }}>
              A maioria das ferramentas de cálculo de salários é projetada para um único tipo de trabalhador. Porque cada situação profissional é única.
            </p>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8, marginBottom: 16 }}>
              Nossa Calculadora de Salário Líquido foi desenvolvida para dar suporte a todos os profissionais no Brasil, incluindo funcionários da CLT, contratados independentes (PJs), trabalhadores autônomos e trabalhadores de meio período. A ferramenta permite calcular o salário mensal padrão, salários proporcionais e o 13º salário obrigatório.
            </p>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8 }}>
              Nesta calculadora de salários, aplicam-se as taxas progressivas do INSS (7,5%, 9%, 12% e 14%); a tabela progressiva do IRRF de 2026 leva em consideração o número de dependentes, que pode afetar a retenção do IRRF, e seu status de declaração de imposto de renda, para estimar seu salário líquido real com maior precisão.
            </p>
          </div>
          {/* Image */}
          <div data-aos="fade-left" style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,55,98,0.12)" }}>
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=80"
              alt="Profissional calculando salário líquido"
              style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
            />
          </div>
        </div>
        {/* CTA */}
        <div data-aos="fade-up" style={{ textAlign: "center", marginTop: 40 }}>
          <a href="#calculator" className="g-btn-primary" style={{ fontSize: 15, height: 52, padding: "0 32px", display: "inline-flex", alignItems: "center" }}>
            Faça seus cálculos de salário líquido mais precisos em apenas 5 segundos
          </a>
        </div>
      </section>

      {/* Formula */}
      <section style={{ padding: "64px 24px", position: "relative", overflow: "hidden", background: "#003762" }}>
        {/* BG image overlay */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1400&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
          backgroundAttachment: "fixed",
          opacity: 0.12,
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
          <div data-aos="fade-up" className="section-overline" style={{ textAlign: "center", color: "rgba(255,209,102,0.9)" }}>Fórmula</div>
          <h2 data-aos="fade-up" data-aos-delay="100" style={{ fontSize: 24, fontWeight: 700, color: "#fff", textAlign: "center", marginBottom: 32 }}>
            Aqui está uma fórmula para calcular o salário líquido.
          </h2>
          <p data-aos="fade-up" data-aos-delay="200" style={{ fontSize: 16, fontWeight: 600, color: "#fff", lineHeight: 2, textAlign: "center", marginBottom: 16 }}>
            Salário Líquido = Salário Bruto + Abonos (Dedução do Vale-Transporte) − INSS (7,5%–14% progressivo) − IRRF (Imposto de Renda Retido na Fonte)
          </p>
          <p data-aos="fade-up" data-aos-delay="300" style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", textAlign: "center" }}>
            Deduções opcionais: auxílio-transporte de 6%, plano de saúde, auxílio-alimentação
          </p>
        </div>
      </section>

      {/* INSS Table */}
      <section id="inss" style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 data-aos="fade-up" style={{ fontSize: 22, fontWeight: 600, color: "#202124", marginBottom: 6 }}>Tabela INSS 2026</h2>
          <p data-aos="fade-up" data-aos-delay="100" style={{ fontSize: 14, color: "#5f6368", marginBottom: 24 }}>Alíquotas progressivas de contribuição previdenciária para 2026.</p>
          <div data-aos="fade-up" data-aos-delay="150">
            <INSSTable />
          </div>
        </div>
      </section>

      {/* Non-Residents */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 data-aos="fade-up" style={{ fontSize: 22, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
            Descubra seu salário líquido com base no seu perfil profissional e saiba o seu valor.
          </h2>
          <div data-aos="fade-up" data-aos-delay="100">
            <ProfileCarousel />
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="g-hero" style={{ padding: "48px 24px" }}>
        <div data-aos="zoom-in" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 22, fontWeight: 600, color: "#fff", marginBottom: 12 }}>
            Calcule agora. Não tome decisões financeiras sem saber seu líquido.
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", marginBottom: 28 }}>
            Com base em dados oficiais da Receita Federal. Válido para 1° jan–31 dez 2026.
          </p>
          <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "#ffd166", color: "#003762", fontWeight: 500, borderRadius: 50, padding: "14px 28px", fontSize: 14, textDecoration: "none" }}>
            Calcule seu Valor Líquido — Grátis
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div data-aos="fade-up" className="section-overline" style={{ textAlign: "center" }}>FAQ</div>
          <h2 data-aos="fade-up" data-aos-delay="100" style={{ fontSize: 22, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Perguntas Frequentes</h2>
          <div data-aos="fade-up" data-aos-delay="150">
            <FAQ />
          </div>
        </div>
      </section>

      <JsonLd type="home" />

      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .nr-grid { grid-template-columns: 1fr !important; }
          .profiles-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
