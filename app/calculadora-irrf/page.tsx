import type { Metadata } from "next";
import IRRFCalculator from "@/components/IRRFCalculator";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora IRRF 2026 — Calcule sua Retenção de Imposto de Renda",
  description: "Use a calculadora e o simulador do IRRF 2026 gratuitos para calcular o imposto retido na fonte sobre seu salário. Atualizado para a Lei nº 15.270/2025.",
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
  { q: "Um salário de R$ 6.000 está sujeito ao imposto de renda em 2026?", a: "Sim, mas paga uma IRRF reduzida devido ao novo desconto progressivo introduzido pela Lei nº 15.270/2025." },
  { q: "Como calcular o IRRF 2026 passo a passo?", a: "1) Deduza o INSS do salário bruto. 2) Deduza R$ 189,59 por dependente. 3) Aplique as alíquotas progressivas da tabela 2026 sobre a base resultante. 4) Subtraia a parcela a deduzir correspondente à faixa." },
  { q: "Qual a diferença entre IRRF e IRPF?", a: "IRRF é o imposto retido mensalmente na fonte pelo empregador. IRPF é o imposto de renda anual declarado na Declaração Anual. O IRRF é um adiantamento do IRPF — se você pagar mais do que o devido, recebe restituição." },
  { q: "Dependentes reduzem o IRRF?", a: "Sim. Cada dependente declarado reduz a base de cálculo mensal do IRRF em R$ 189,59. Isso se aplica a todos os cálculos mensais, não apenas na declaração anual." },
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
      <section className="g-hero" style={{ padding: "72px 24px 80px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "#fff", marginBottom: 24 }}>
            ✓ Atualizado · Lei nº 15.270/2025 · Vigência: 1 jan 2026
          </div>
          <h1 style={{ fontSize: "clamp(24px, 4.5vw, 40px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.25 }}>
            Calculadora e Simulador IRRF 2026
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 28, maxWidth: 620, margin: "0 auto 28px", lineHeight: 1.7 }}>
            As regras do IR mudaram em 1° jan 2026. Isenção total para rendimentos até R$ 5.000/mês (Lei 15.270/2025) e nova redução progressiva até R$ 7.350.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {["✓ Isenção R$ 5.000 (Lei 15.270/2025)", "✓ Tabela Progressiva 2026", "✓ Gratuito · Sem cadastro"].map((b) => (
              <span key={b} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", fontSize: 13, color: "#fff" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Who */}
      <section style={{ background: "#fff", borderBottom: "1px solid #dadce0", padding: "40px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="section-overline" style={{ textAlign: "center" }}>Para quem é</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Quem deve usar esta calculadora do IRRF 2026?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="who-grid">
            {[
              { color: "#1a73e8", bg: "#e8f0fe", title: "Funcionários CLT", desc: "Calcule o IRRF exato retido do seu salário e simule como um aumento salarial afetaria sua renda líquida em 2026." },
              { color: "#137333", bg: "#e6f4ea", title: "Proprietários / PJ", desc: "Verifique o IRRF do seu pró-labore atual e compare diferentes níveis de remuneração para decisões tributárias." },
              { color: "#007b83", bg: "#e4f7f8", title: "Autônomos e Freelancers", desc: "Calcule a retenção na fonte sobre RPA e projete suas obrigações de Carnê-Leão ao longo do ano." },
            ].map((card) => (
              <div key={card.title} className="g-card" style={{ padding: 20 }}>
                <div style={{ width: 36, height: 36, background: card.bg, borderRadius: 8, marginBottom: 12 }} />
                <h3 style={{ fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 8 }}>{card.title}</h3>
                <p style={{ fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section style={{ padding: "40px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <IRRFCalculator />
        </div>
      </section>

      {/* What changed 2026 */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">O que mudou em 2026</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 12 }}>
            Mudanças nas regras do Imposto de Renda em 2026
          </h2>
          <p style={{ fontSize: 14, color: "#5f6368", marginBottom: 24, lineHeight: 1.6 }}>
            A Lei nº 15.270/2025 introduziu mudanças significativas no sistema de imposto de renda brasileiro a partir de 1° de janeiro de 2026:
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginBottom: 32 }} className="changes-grid">
            {[
              { color: "#137333", bg: "#e6f4ea", title: "Isenção total até R$ 5.000/mês", desc: "Trabalhadores com renda mensal até R$ 5.000 não pagam IRRF em 2026." },
              { color: "#1a73e8", bg: "#e8f0fe", title: "Redução parcial de R$ 5.001 a R$ 7.350", desc: "Faixa de transição com redução gradual antes das alíquotas progressivas padrão." },
              { color: "#7c4dff", bg: "#ede7f6", title: "Alíquotas progressivas até 27,5%", desc: "Para rendimentos acima de R$ 4.664,68 após deduções." },
              { color: "#f29900", bg: "#fef7e0", title: "Taxa mínima efetiva de 10%", desc: "Para renda anual acima de R$ 600.000 (contribuintes de alta renda)." },
            ].map((item) => (
              <div key={item.title} className="g-card" style={{ padding: 20, borderLeft: `3px solid ${item.color}` }}>
                <h3 style={{ fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 12 }}>Tabela Progressiva IRRF 2026</h3>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Base de Cálculo (R$/mês)", "Alíquota", "Parcela a Deduzir"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {IRRF_TABLE.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#202124" }}>{row.base}</td>
                    <td style={{ padding: "12px 20px" }}>
                      <span className="g-badge" style={{ background: row.exempt ? "#e6f4ea" : "#e8f0fe", color: row.exempt ? "#137333" : "#1a73e8" }}>{row.rate}</span>
                    </td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.deduction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "10px 20px", borderTop: "1px solid #dadce0", fontSize: 12, color: "#9aa0a6" }}>
              Fonte: Receita Federal do Brasil · Lei nº 15.270/2025
            </div>
          </div>

          {/* IRRF vs IRPF */}
          <div style={{ marginTop: 32 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>IRRF vs. IRPF: Qual a diferença?</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="diff-grid">
              {[
                { color: "#007b83", bg: "#e4f7f8", title: "IRRF — Retido na Fonte", points: ["Deduzido mensalmente do salário", "Calculado sobre renda tributável após INSS e dependentes", "Responde: quanto retém na fonte este mês?", "Responde: me qualifico para isenção de R$ 5.000?"] },
                { color: "#1a73e8", bg: "#e8f0fe", title: "IRPF — Pessoa Física", points: ["Total do imposto de renda anual", "Declarado anualmente (DIRPF)", "Responde: quanto devo de imposto no ano?", "Responde: vou receber restituição ou pagar diferença?"] },
              ].map((card) => (
                <div key={card.title} className="g-card" style={{ padding: 20 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: card.color, marginBottom: 12 }}>{card.title}</h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {card.points.map((p) => (
                      <li key={p} style={{ display: "flex", gap: 8, fontSize: 12, color: "#5f6368" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill={card.color} style={{ flexShrink: 0, marginTop: 1 }}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dependents */}
      <section style={{ background: "#f8f9fa", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Dependentes</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 8 }}>Casado(a) ou com dependentes? Seu IRRF é menor.</h2>
          <p style={{ fontSize: 14, color: "#5f6368", marginBottom: 20, lineHeight: 1.6 }}>
            Cada dependente declarado reduz sua base de cálculo mensal do IRRF em R$ 189,59.
          </p>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Dependentes", "Redução Mensal", "Redução Anual"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map((n) => (
                  <tr key={n} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#202124" }}>{n} dependente{n > 1 ? "s" : ""}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 600, color: "#c5221f" }}>−R$ {(n * 189.59).toFixed(2).replace(".", ",")}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>−R$ {(n * 189.59 * 12).toFixed(2).replace(".", ",")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="section-overline" style={{ textAlign: "center" }}>FAQ</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Perguntas Frequentes — IRRF 2026</h2>
          <FAQ items={faqs} />
          <div style={{ marginTop: 20, padding: "14px 18px", background: "#e8f0fe", borderRadius: 10, fontSize: 13, color: "#5f6368", display: "flex", flexDirection: "column", gap: 6 }}>
            <strong>Fontes oficiais:</strong>
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>
              Lei nº 15.270/2025 — Planalto.gov.br ↗
            </a>
            <a href="https://www.gov.br/receitafederal/pt-br" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>
              Receita Federal do Brasil — Tabela Progressiva IRRF 2026 ↗
            </a>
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
