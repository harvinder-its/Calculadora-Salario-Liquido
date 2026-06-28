import type { Metadata } from "next";
import IRRFCalculator from "@/components/IRRFCalculator";
import IRRFTicker from "@/components/IRRFTicker";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora IRRF 2026, Calcule sua retenção de imposto de renda",
  description: "Use a calculadora e o simulador do IRRF 2026 gratuitos para calcular o imposto retido na fonte sobre seu salário, rendimentos de trabalho autônomo ou renda de freelancer. Atualizado para a Lei nº 15.270/2025.",
  alternates: { canonical: "https://icalculadorasalarioliquido.com.br/calculadora-irrf" },
  openGraph: {
    title: "Calculadora IRRF 2026 — Isenção R$ 5.000 · Lei 15.270/2025",
    description: "Calcule o IRRF retido na fonte. Isenção total para salários até R$ 5.000/mês conforme Lei nº 15.270/2025.",
    url: "https://icalculadorasalarioliquido.com.br/calculadora-irrf",
  },
};

const faqs = [
  { q: "Quem estará isento do Imposto de Renda em 2026?", a: "Em 2026, pessoas físicas com renda tributável mensal de até R$ 5.000,00 estão totalmente isentas do IRRF, conforme a Lei nº 15.270/2025." },
  { q: "Como funciona a nova isenção de até R$ 5.000?", a: "Aplica-se um desconto adicional de imposto de até R$ 312,89 para zerar a retenção progressiva padrão do Imposto de Renda para salários até R$ 5.000." },
  { q: "Um salário de R$ 6.000 está sujeito ao imposto de renda em 2026?", a: "Sim, mas eles pagam uma IRRF final reduzida de R$ 385,10 (CLT) ou R$ 380,02 (PJ) devido ao novo desconto progressivo introduzido pela Lei nº 15.270/2025." },
  { q: "Como calcular o IRRF 2026 passo a passo?", a: "Deduza o INSS do salário bruto, aplique as taxas progressivas da tabela e subtraia o novo Redutor Adicional de 2026." },
  { q: "Os dependentes reduzem o IRRF?", a: "Sim, cada dependente declarado reduz sua base tributável mensal do IRRF em R$ 189,59. Isso se aplica a todos os cálculos mensais, não apenas na declaração anual." },
  { q: "O 13º salário está sujeito à dedução do imposto de renda?", a: "Sim, o 13º salário está sujeito ao IRRF, e o novo Redutor Adicional de 2026 é aplicado automaticamente a ele." },
  { q: "Qual é a diferença entre IRRF e IRPF?", a: "IRRF é o imposto retido mensalmente do seu salário, enquanto IRPF é a sua declaração e ajuste fiscal anual total. O IRRF é um adiantamento do IRPF — se você pagar mais do que o devido, recebe restituição." },
  { q: "O reembolso em 2027 será maior com a nova lei?", a: "Não automaticamente; a redução anual limita-se ao imposto efetivamente devido e não gera reembolsos automáticos adicionais." },
  { q: "A nova isenção se aplica a aposentados?", a: "Sim, a isenção de R$ 5.000 aplica-se integralmente aos benefícios tributáveis de aposentadoria e pensão." },
  { q: "Como posso obter isenção se ganho mais de R$ 5.000?", a: "Aplicando deduções legais (como dependentes, pensão alimentícia e pensões) para reduzir sua base tributável abaixo do limite de isenção." },
];

const IRRF_TABLE = [
  { base: "Até R$ 2.259,20", rate: "0%", deduction: "—", exempt: true },
  { base: "R$ 2.259,21–R$ 2.826,65", rate: "7,5%", deduction: "R$ 169,44", exempt: false },
  { base: "R$ 2.826,66–R$ 3.751,05", rate: "15%", deduction: "R$ 381,44", exempt: false },
  { base: "R$ 3.751,06–R$ 4.664,68", rate: "22,5%", deduction: "R$ 662,77", exempt: false },
  { base: "Acima de R$ 4.664,68", rate: "27,5%", deduction: "R$ 896,00", exempt: false },
];

export default function IRRFPage() {
  return (
    <div style={{ background: "#f8f9fa" }}>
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
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,55,98,0.95) 0%, rgba(0,55,98,0.85) 35%, rgba(0,55,98,0.3) 55%, transparent 65%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ maxWidth: 744, textAlign: "left" }}>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#fff", marginBottom: 20, lineHeight: 1.2 }}>
              Calculadora e Simulador IRRF 2026. Calcule sua retenção de imposto de renda de acordo com a nova legislação tributária brasileira.
            </h1>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.9)", marginBottom: 16, lineHeight: 1.8 }}>
              As regras do Imposto de Renda no Brasil mudaram permanentemente em 1º de janeiro de 2026. Nossa calculadora de IRRF calcula o IRRF de acordo com as regras mais recentes introduzidas pela Lei nº 15.270/2025. Esta é uma calculadora gratuita de imposto de renda que ajuda funcionários, empresários e freelancers CLT a calcular sua retenção mensal exata e simula como as mudanças de salário, trabalho remunerado ou renda afetam seus impostos.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "#ffd166", color: "#003762", fontWeight: 600, borderRadius: 50, padding: "14px 32px", fontSize: 15, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
                Calcular minha IRRF
              </a>
              <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 500, borderRadius: 50, padding: "14px 32px", fontSize: 15, textDecoration: "none", border: "1px solid rgba(255,255,255,0.3)" }}>
                Simular minha IRRF
              </a>
            </div>
            <IRRFTicker />
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" style={{ padding: "40px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: "#003762", marginBottom: 10 }}>
              Calcule seu IRRF agora — resultado em segundos
            </h2>
            <p style={{ fontSize: 15, color: "#5f6368", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
              Selecione seu perfil, informe sua renda e veja o imposto retido na fonte com detalhamento completo por faixa.
            </p>
          </div>
          <IRRFCalculator />
        </div>
      </section>

      {/* Who */}
      <section style={{ background: "#003762", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", background: "rgba(255,209,102,0.15)", color: "#ffd166", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 16, border: "1px solid rgba(255,209,102,0.3)" }}>Para quem é esta calculadora?</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#fff", margin: 0, lineHeight: 1.2 }}>Quem deve usar esta calculadora<br/>do IRRF 2026?</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="who-grid">
            {[
              {
                num: "01",
                accent: "#ffd166",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
                  </svg>
                ),
                title: "Funcionários CLT",
                tags: ["Salário mensal", "Retenção automática"],
                desc: "Insira seu salário bruto atual. A calculadora retornará o valor exato do IRRF retido do seu salário e simula como um aumento salarial afetaria sua renda líquida de acordo com as regras de 2026.",
                cta: "Calcule seu IRRF",
              },
              {
                num: "02",
                accent: "#4fc3f7",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4fc3f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
                  </svg>
                ),
                title: "Proprietários e Sócios (PJ)",
                tags: ["Pró-labore", "Planejamento tributário"],
                desc: "Verifique o IRRF do seu salário-prêmio e compare diferentes níveis de renda para identificar decisões de remuneração mais vantajosas. Ideal para sócios e proprietários de empresas.",
                cta: "Simular remuneração ideal",
              },
              {
                num: "03",
                accent: "#a5d6a7",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a5d6a7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>
                  </svg>
                ),
                title: "Freelancers e Autônomos",
                tags: ["RPA", "Carnê-Leão"],
                desc: "Calcule a retenção na fonte sobre RPA e projete suas obrigações de Carnê-Leão ao longo do ano, identificando lacunas tributárias antes que se tornem multas ou juros.",
                cta: "Calcular retenção RPA",
              },
            ].map((card) => (
              <div key={card.title} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", gap: 20, border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", position: "relative", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ width: 52, height: 52, background: "rgba(255,255,255,0.08)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {card.icon}
                  </div>
                  <span style={{ fontSize: 40, fontWeight: 900, color: "rgba(255,255,255,0.06)", lineHeight: 1 }}>{card.num}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", margin: "0 0 10px 0" }}>{card.title}</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                    {card.tags.map((tag) => (
                      <span key={tag} style={{ fontSize: 11, fontWeight: 600, color: card.accent, background: "rgba(255,255,255,0.07)", padding: "3px 10px", borderRadius: 50, border: `1px solid ${card.accent}33` }}>{tag}</span>
                    ))}
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, margin: 0 }}>{card.desc}</p>
                </div>
                <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: card.accent, color: "#003762", fontWeight: 700, fontSize: 13, padding: "11px 22px", borderRadius: 50, textDecoration: "none", alignSelf: "flex-start", marginTop: "auto" }}>
                  {card.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IRRF vs IRPF */}
      <section style={{ background: "#fff", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span style={{ display: "inline-block", background: "rgba(0,55,98,0.08)", color: "#003762", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 16 }}>Entenda a diferença</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#003762", margin: "0 0 14px", lineHeight: 1.2 }}>Calculadora IRPF vs. Calculadora IRRF:<br/>Qual a diferença?</h2>
            <p style={{ fontSize: 15, color: "#5f6368", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>Muitos contribuintes brasileiros usam esses termos como sinônimos. Eles não são a mesma coisa.</p>
          </div>

          {/* Two columns */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 40 }} className="irrf-diff-grid">

            {/* IRRF Card */}
            <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,55,98,0.10)" }}>
              <div style={{ background: "#003762", padding: "28px 32px 24px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, background: "#ffd166", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {/* Banknote / salary icon */}
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="6" width="20" height="12" rx="2"/>
                      <circle cx="12" cy="12" r="3"/>
                      <path d="M6 12h.01M18 12h.01"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#ffd166", letterSpacing: "0.08em", textTransform: "uppercase" }}>IRRF</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>Imposto de Renda Retido na Fonte</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.75, margin: 0 }}>O imposto é deduzido do seu salário ou pagamento por trabalho autônomo todos os meses, antes que o dinheiro chegue até você. O cálculo é feito com base na sua renda tributável mensal após as deduções do INSS, dos dependentes e da tabela progressiva oficial de 2026.</p>
              </div>
              <div style={{ background: "#f8f9fa", padding: "24px 32px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#003762", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Esta calculadora responde:</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Qual o valor do imposto retido na fonte do meu salário este mês?",
                    "Eu me qualifico para a nova isenção de R$ 5.000?",
                    "Meu empregador está calculando corretamente?",
                  ].map((q) => (
                    <div key={q} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ width: 20, height: 20, background: "#003762", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.6 }}>{q}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* IRPF Card */}
            <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,55,98,0.10)" }}>
              <div style={{ background: "#004f8b", padding: "28px 32px 24px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, background: "rgba(255,209,102,0.2)", border: "1px solid rgba(255,209,102,0.4)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {/* Document / declaration icon */}
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <line x1="10" y1="9" x2="8" y2="9"/>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#ffd166", letterSpacing: "0.08em", textTransform: "uppercase" }}>IRPF</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#fff" }}>Imposto de Renda Pessoa Física</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.75, margin: 0 }}>O valor total do seu imposto de renda pessoal devido para o ano completo. Declarado anualmente, ele contabiliza toda a renda tributável, despesas dedutíveis e dependentes ao longo de 12 meses.</p>
              </div>
              <div style={{ background: "#f8f9fa", padding: "24px 32px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#004f8b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Uma calculadora IRPF responde:</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Qual é o meu imposto de renda total devido no ano?",
                    "Vou receber um reembolso ou terei um saldo a pagar em abril?",
                    "Como as minhas deduções afetam minha situação fiscal final?",
                  ].map((q) => (
                    <div key={q} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <div style={{ width: 20, height: 20, background: "#004f8b", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.6 }}>{q}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* How they work together */}
          <div style={{ background: "#003762", borderRadius: 20, padding: "40px 40px 36px", marginBottom: 40 }}>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 }}>
              <div style={{ width: 44, height: 44, background: "#ffd166", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {/* Link / connection icon */}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#ffd166", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Como funcionam juntos</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", margin: 0 }}>Como o IRRF e o IRPF funcionam juntos</h3>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.8, margin: "0 0 28px" }}>O IRRF não é um imposto separado. É um <strong style={{ color: "#ffd166" }}>pagamento antecipado</strong> da sua obrigação anual do IRPF.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }} className="together-grid">
              {[
                {
                  label: "IRRF", sub: "Retenção mensal",
                  svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                },
                {
                  label: "IRPF", sub: "Cálculo anual de impostos",
                  svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                },
                {
                  label: "Crédito", sub: "IRRF abate o IRPF devido",
                  svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                },
              ].map((item) => (
                <div key={item.label} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, padding: "20px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>{item.svg}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 4 }}>{item.sub}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.75, margin: 0 }}>Se você pagar mais IRRF do que o exigido durante o ano, poderá receber um reembolso. Se pagar menos, deverá pagar a diferença ao apresentar sua declaração anual.</p>
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
              <a href="#calculator" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4, background: "#003762", color: "#fff", fontWeight: 700, fontSize: 15, padding: "16px 36px", borderRadius: 50, textDecoration: "none", boxShadow: "0 4px 16px rgba(0,55,98,0.25)" }}>
                Calcular meu IRRF
                <span style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>↩ Voltar à calculadora</span>
              </a>
              <a href="/calculadora-irpf" style={{ display: "inline-flex", alignItems: "center", background: "#ffd166", color: "#003762", fontWeight: 700, fontSize: 15, padding: "16px 36px", borderRadius: 50, textDecoration: "none" }}>
                Calcular meu IRPF →
              </a>
            </div>
            <p style={{ fontSize: 13, color: "#9aa0a6", textAlign: "center", maxWidth: 520, lineHeight: 1.7 }}>Defina corretamente sua retenção mensal hoje mesmo e sua declaração de imposto de renda anual ficará muito mais fácil de administrar.</p>
          </div>

        </div>
      </section>

      {/* What changed 2026 */}
      <section style={{ background: "#f8f9fa", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Header — two column */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center", marginBottom: 56 }} className="changes-header-grid">
            <div>
              <span style={{ display: "inline-block", background: "#ffd166", color: "#003762", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 16 }}>Lei nº 15.270/2025</span>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#003762", margin: "0 0 16px", lineHeight: 1.2 }}>O que mudou nas regras do Imposto de Renda de 2026?</h2>
              <p style={{ fontSize: 14, color: "#5f6368", lineHeight: 1.8, margin: 0 }}>A Lei nº 15.270/2025 introduziu mudanças significativas no sistema de imposto de renda brasileiro a partir de 1º de janeiro de 2026. Essas alterações afetam a forma como o IRRF é calculado para funcionários, proprietários de empresas e profissionais autônomos.</p>
            </div>
            <div style={{ background: "#003762", borderRadius: 20, padding: "28px 32px" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>As principais alterações incluem:</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Isenção total do IR para rendimentos mensais até R$ 5.000",
                  "Redução parcial para rendimentos entre R$ 5.001 e R$ 7.350",
                  "Alíquotas progressivas de até 27,5%",
                  "Taxa mínima efetiva de 10% para renda anual acima de R$ 600.000",
                  "Cálculos de retenção na fonte atualizados para empregadores e sistemas de folha de pagamento",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 24, height: 24, background: "#ffd166", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.65 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 change cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 48 }} className="changes-cards-grid">
            {[
              {
                num: "01", title: "Isenção total até R$ 5.000/mês",
                desc: "Trabalhadores com renda mensal até R$ 5.000 não pagam IRRF em 2026.",
                svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              },
              {
                num: "02", title: "Redução parcial R$ 5.001–R$ 7.350",
                desc: "Faixa de transição com redução gradual antes das alíquotas progressivas padrão.",
                svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
              },
              {
                num: "03", title: "Alíquotas progressivas até 27,5%",
                desc: "Para rendimentos acima de R$ 4.664,68 após deduções de INSS e dependentes.",
                svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
              },
              {
                num: "04", title: "Taxa mínima de 10% acima de R$ 600k/ano",
                desc: "Contribuintes de alta renda sujeitos à alíquota mínima efetiva de 10% anual.",
                svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              },
            ].map((card) => (
              <div key={card.num} style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,55,98,0.07)", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ width: 44, height: 44, background: "#ffd166", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>{card.svg}</div>
                  <span style={{ fontSize: 32, fontWeight: 900, color: "rgba(0,55,98,0.07)", lineHeight: 1 }}>{card.num}</span>
                </div>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#003762", margin: 0, lineHeight: 1.4 }}>{card.title}</h3>
                <p style={{ fontSize: 12, color: "#5f6368", lineHeight: 1.65, margin: 0 }}>{card.desc}</p>
              </div>
            ))}
          </div>

          {/* IRRF Table */}
          <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,55,98,0.07)" }}>
            <div style={{ background: "#003762", padding: "20px 28px", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, background: "#ffd166", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Tabela oficial</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#fff" }}>Tabela Progressiva IRRF 2026</div>
              </div>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Base de Cálculo (R$/mês)", "Alíquota", "Parcela a Deduzir"].map((h) => (
                    <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#003762", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "2px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {IRRF_TABLE.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4", background: i % 2 === 0 ? "#fff" : "#fafbfc" }}>
                    <td style={{ padding: "14px 24px", fontSize: 13, color: "#202124", fontWeight: 500 }}>{row.base}</td>
                    <td style={{ padding: "14px 24px" }}>
                      <span style={{ display: "inline-block", background: row.exempt ? "rgba(0,55,98,0.08)" : "#ffd166", color: "#003762", fontWeight: 700, fontSize: 12, padding: "3px 12px", borderRadius: 50 }}>{row.rate}</span>
                    </td>
                    <td style={{ padding: "14px 24px", fontSize: 13, color: "#5f6368" }}>{row.deduction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "12px 24px", borderTop: "1px solid #dadce0", fontSize: 12, color: "#9aa0a6", display: "flex", alignItems: "center", gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#9aa0a6"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              Fonte: Receita Federal do Brasil · Lei nº 15.270/2025
            </div>
          </div>

        </div>
      </section>

      {/* Exemption */}
      <section style={{ background: "#fff", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="exemption-grid">

          {/* Left — text */}
          <div>
            <span style={{ display: "inline-block", background: "#ffd166", color: "#003762", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 20 }}>Lei nº 15.270/2025</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 800, color: "#003762", margin: "0 0 16px", lineHeight: 1.25 }}>Quem está isento de acordo com a nova lei?</h2>
            <p style={{ fontSize: 14, color: "#5f6368", lineHeight: 1.8, margin: "0 0 28px" }}>
              Nos termos da Lei nº 15.270/2025, indivíduos com rendimentos até <strong style={{ color: "#003762" }}>R$ 5.000 por mês</strong> estão isentos do Imposto de Renda federal.
            </p>

            <div style={{ fontSize: 13, fontWeight: 700, color: "#003762", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>A isenção pode aplicar-se a:</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
              {[
                { label: "Funcionários da CLT", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg> },
                { label: "Profissionais autônomos utilizando carnê-leão", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="2"/></svg> },
                { label: "Proprietários de empresas que recebem pró-labore", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg> },
                { label: "Outros contribuintes com rendimentos tributáveis elegíveis", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg> },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, background: "#f8f9fa", borderRadius: 12, padding: "12px 16px", border: "1px solid #f1f3f4" }}>
                  <div style={{ width: 36, height: 36, background: "#ffd166", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.svg}</div>
                  <span style={{ fontSize: 13, color: "#202124", fontWeight: 500 }}>{item.label}</span>
                </div>
              ))}
            </div>

            <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#003762", color: "#fff", fontWeight: 700, fontSize: 14, padding: "14px 28px", borderRadius: 50, textDecoration: "none" }}>
              Verificar minha isenção →
            </a>
          </div>

          {/* Right — callout card */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Exempt band */}
            <div style={{ background: "#003762", borderRadius: 20, padding: "32px 32px 28px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, background: "#ffd166", borderRadius: "50%", opacity: 0.07 }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Faixa de isenção total</div>
              <div style={{ fontSize: 40, fontWeight: 900, color: "#fff", lineHeight: 1, marginBottom: 6 }}>Até R$ 5.000</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 20 }}>por mês — IRRF = R$ 0,00</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 28, height: 28, background: "#ffd166", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Isenção total conforme Lei nº 15.270/2025</span>
              </div>
            </div>

            {/* Transition band */}
            <div style={{ background: "#fffbee", border: "2px solid #ffd166", borderRadius: 20, padding: "28px 32px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#003762", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Faixa de redução gradual</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#003762", lineHeight: 1, marginBottom: 6 }}>R$ 5.001 – R$ 7.350</div>
              <div style={{ fontSize: 13, color: "#5f6368", marginBottom: 16, lineHeight: 1.65 }}>Uma redução gradual de impostos é aplicada antes que as taxas progressivas padrão entrem em vigor.</div>
              <div style={{ height: 8, background: "#f1f3f4", borderRadius: 50, overflow: "hidden" }}>
                <div style={{ height: "100%", width: "60%", background: "linear-gradient(to right, #ffd166, #003762)", borderRadius: 50 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <span style={{ fontSize: 11, color: "#9aa0a6" }}>R$ 5.001 — redução parcial</span>
                <span style={{ fontSize: 11, color: "#9aa0a6" }}>R$ 7.350 — alíquota padrão</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Dependents */}
      <section style={{ background: "#003762", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="dep-grid">

          {/* Left */}
          <div>
            <span style={{ display: "inline-block", background: "rgba(255,209,102,0.15)", color: "#ffd166", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 20, border: "1px solid rgba(255,209,102,0.3)" }}>Dependentes</span>
            <h2 style={{ fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 800, color: "#fff", margin: "0 0 20px", lineHeight: 1.3 }}>Casado(a) ou com dependentes? Seu IRRF é menor — e você provavelmente está pagando a mais.</h2>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.85, margin: "0 0 36px" }}>
              Cada dependente que você declarar — seja cônjuge, filho ou pai qualificado — reduz sua base de cálculo mensal do IRRF em <strong style={{ color: "#ffd166" }}>R$ 189,59</strong>. A maioria dos trabalhadores declara esse benefício anualmente. Ele se aplica a todos os cálculos mensais.
            </p>

            <div style={{ fontSize: 12, fontWeight: 700, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Quem se qualifica como dependente:</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
              {[
                { label: "Cônjuge desempregado ou com baixa renda", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> },
                { label: "Crianças menores de 21 anos (ou 24 em curso superior integral)", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
                { label: "Pais ou avós abaixo do limite de isenção anual", svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg> },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "13px 16px", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <div style={{ width: 36, height: 36, background: "#ffd166", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.svg}</div>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>{item.label}</span>
                </div>
              ))}
            </div>

            <a href="#calculator" style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 2, background: "#ffd166", color: "#003762", fontWeight: 700, fontSize: 14, padding: "14px 28px", borderRadius: 50, textDecoration: "none" }}>
              Calcule meu IRRF com dependentes
              <span style={{ fontSize: 11, fontWeight: 400, color: "rgba(0,55,98,0.6)" }}>↩ Voltar à calculadora</span>
            </a>
          </div>

          {/* Right — table cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Redução da base de cálculo mensal</div>
            {[1, 2, 3].map((n) => {
              const reduction = n * 189.59;
              const pct = Math.min((reduction / 5000) * 100, 100);
              return (
                <div key={n} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "20px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{n} dependente{n > 1 ? "s" : ""}</span>
                    <span style={{ fontSize: 18, fontWeight: 800, color: "#ffd166" }}>−R$ {reduction.toFixed(2).replace(".", ",")}</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 50, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: "#ffd166", borderRadius: 50 }} />
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 6 }}>Redução anual: −R$ {(reduction * 12).toFixed(2).replace(".", ",")}</div>
                </div>
              );
            })}

            {/* Callout */}
            <div style={{ background: "#ffd166", borderRadius: 16, padding: "20px 24px", display: "flex", gap: 14, alignItems: "flex-start", marginTop: 4 }}>
              <div style={{ width: 36, height: 36, background: "#003762", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              </div>
              <p style={{ fontSize: 13, color: "#003762", lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
                Esse benefício se aplica mensalmente, não apenas na declaração anual. Verifique se seu empregador já está aplicando a dedução corretamente.
              </p>
            </div>
          </div>

        </div>

        {/* Disclaimer bar */}
        <div style={{ maxWidth: 1100, margin: "40px auto 0", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 28, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="disclaimer-grid">
          {[
            {
              label: "Última atualização",
              value: "1 de janeiro de 2026 — Lei nº 15.270/2025",
              svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
            },
            {
              label: "Base de cálculo",
              value: "Tabela mensal oficial da Receita Federal do IRRF + camada de redução da Lei 15.270/2025",
              svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>,
            },
            {
              label: "Isenção de responsabilidade",
              value: "Os resultados são estimativas para fins de referência e não substituem a assessoria contábil profissional em situações complexas.",
              svg: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
            },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <div style={{ marginTop: 1, flexShrink: 0 }}>{item.svg}</div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* FAQ */}
      <section style={{ background: "#f8f9fa", padding: "80px 24px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ display: "inline-block", background: "#ffd166", color: "#003762", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "6px 16px", borderRadius: 50, marginBottom: 16 }}>FAQ</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 800, color: "#003762", margin: 0 }}>Perguntas Frequentes — IRRF 2026</h2>
          </div>
          <FAQ items={faqs} />
          <div style={{ marginTop: 32, background: "#003762", borderRadius: 16, padding: "24px 28px", display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: 40, height: 40, background: "#ffd166", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Fontes oficiais</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.85)", fontSize: 13, textDecoration: "none" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Lei nº 15.270/2025 — Planalto.gov.br
                </a>
                <a href="https://www.gov.br/receitafederal/pt-br" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.85)", fontSize: 13, textDecoration: "none" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Receita Federal do Brasil — Tabela Progressiva IRRF 2026
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedTools exclude="/calculadora-irrf" />
      <JsonLd type="irrf" faqs={faqs} />

      <style>{`
        @media (max-width: 768px) {
          .who-grid { grid-template-columns: 1fr !important; }
          .changes-grid { grid-template-columns: 1fr !important; }
          .diff-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
