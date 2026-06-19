import type { Metadata } from "next";
import INSSCalculator from "@/components/INSSCalculator";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora INSS 2026 — Calcule Deduções e Salário Líquido",
  description: "Calcule o desconto do INSS usando a tabela progressiva oficial de 2026. Atualizado pelo Decreto Interministerial MPS/MF Nº 13/2026. Gratuito e instantâneo.",
  alternates: { canonical: "https://icalculadorasalarioliquido.com.br/calculadora-inss" },
  openGraph: {
    title: "Calculadora INSS 2026 — Calcule Deduções Faixa a Faixa",
    description: "Calcule o INSS progressivo de 2026 com detalhamento por faixa e taxa efetiva real. CLT, Autônomo, MEI, Doméstica.",
    url: "https://icalculadorasalarioliquido.com.br/calculadora-inss",
  },
};

const faqs = [
  { q: "Como calcular o INSS do salário em 2026?", a: "O INSS é calculado usando faixas progressivas (7,5% a 14%), não uma porcentagem fixa. Multiplique cada fatia do salário pela alíquota correspondente e some os resultados. Use a calculadora acima para resultados instantâneos." },
  { q: "Qual é a taxa efetiva real do INSS?", a: "A taxa efetiva real é a porcentagem do seu salário que você realmente paga em INSS, após considerar as faixas progressivas. É sempre menor que a alíquota máxima (14%). Em 2026, a taxa efetiva máxima nunca ultrapassa 11,66%." },
  { q: "Qual é o teto do INSS em 2026?", a: "R$ 8.475,55. Qualquer salário acima desse valor não está sujeito a desconto adicional do INSS. O desconto mensal máximo é de R$ 908,86." },
  { q: "Como funciona o cálculo progressivo por faixas?", a: "Seu salário é dividido em faixas. Cada faixa é tributada pela sua própria alíquota. Exemplo: salário de R$ 4.500 = primeiros R$ 1.621 a 7,5%, próxima porção a 9%, etc. O desconto total é a soma de todas as fatias." },
  { q: "Trabalhadores autônomos pagam INSS diferente?", a: "Sim. Autônomos pagam 11% (Plano Simplificado) ou 20% (Plano Normal), não as faixas progressivas de 7,5%–14%. MEI paga 5% fixo sobre o salário mínimo." },
  { q: "O desconto do INSS reduz o imposto de renda?", a: "Sim. O INSS é deduzido primeiro, depois o IRRF é calculado sobre o valor restante. Menor desconto INSS = maior IRRF. Eles funcionam de forma progressiva conjunta." },
];

const BRACKETS = [
  { range: "Até R$ 1.621,00", rate: "7,5%", max: "R$ 121,57", eff: "7,50%" },
  { range: "R$ 1.621,01–R$ 2.902,84", rate: "9%", max: "R$ 115,46", eff: "8,23%" },
  { range: "R$ 2.902,85–R$ 4.354,27", rate: "12%", max: "R$ 174,18", eff: "9,58%" },
  { range: "R$ 4.354,28–R$ 8.475,55", rate: "14%", max: "R$ 576,96", eff: "Até 11,66%" },
];

const WHO = [
  { color: "#1a73e8", bg: "#e8f0fe", title: "Empregados CLT", desc: "Calcule o desconto exato do INSS com detalhamento por faixa e taxa efetiva real. Verifique se sua empresa não está descontando a mais." },
  { color: "#137333", bg: "#e6f4ea", title: "RH e Folha de Pagamento", desc: "Valide cálculos usando a tabela oficial de 2026. Defenda os cálculos em auditorias com respaldo legal." },
  { color: "#007b83", bg: "#e4f7f8", title: "Autônomos e Freelancers", desc: "Simule e compare os planos de 5%, 11% e 20% lado a lado e veja o impacto na aposentadoria." },
  { color: "#c5221f", bg: "#fce8e6", title: "MEIs e Empresários", desc: "Calcule INSS sobre pró-labore, entenda o DAS e simule o custo real de contratação." },
];

export default function INSSPage() {
  return (
    <div style={{ background: "#f8f9fa" }}>
      {/* Hero */}
      <section className="g-hero" style={{ padding: "72px 24px 80px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "#fff", marginBottom: 24 }}>
            ✓ Atualizado · Decreto MPS/MF Nº 13/2026
          </div>
          <h1 style={{ fontSize: "clamp(24px, 4.5vw, 40px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.25 }}>
            Calculadora e Simulador INSS 2026
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 28, maxWidth: 620, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Calcule o INSS com detalhamento faixa a faixa, veja sua taxa efetiva real e compare planos de contribuição.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {["✓ Decreto MPS/MF Nº 13/2026", "✓ Tabela Oficial 2026", "✓ Taxa Efetiva Real", "✓ Gratuito"].map((b) => (
              <span key={b} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", fontSize: 13, color: "#fff" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Who should use */}
      <section style={{ background: "#fff", borderBottom: "1px solid #dadce0", padding: "40px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-overline" style={{ textAlign: "center" }}>Para quem é</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>
            Calcule ou Simule seu INSS de acordo com sua situação
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }} className="who-grid">
            {WHO.map((card) => (
              <div key={card.title} className="g-card" style={{ padding: 20 }}>
                <div style={{ width: 36, height: 36, background: card.bg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={card.color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </div>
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
          <INSSCalculator />
        </div>
      </section>

      {/* Example + Table */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Educacional</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 12 }}>
            Por que o desconto do INSS não é uma porcentagem única?
          </h2>
          <p style={{ fontSize: 14, color: "#5f6368", marginBottom: 24, lineHeight: 1.6 }}>
            O INSS não é 14% do salário inteiro. É progressivo: partes diferentes do seu salário são tributadas em alíquotas diferentes.
          </p>

          <div style={{ background: "#e8f0fe", borderRadius: 12, padding: "20px 24px", marginBottom: 28 }}>
            <p style={{ fontWeight: 600, color: "#202124", marginBottom: 14, fontSize: 14 }}>Exemplo: Salário de R$ 4.500</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { faixa: "Primeiros R$ 1.621", rate: "7,5%", valor: "R$ 121,57" },
                { faixa: "Próximos R$ 1.281,84", rate: "9%", valor: "R$ 115,46" },
                { faixa: "Próximos R$ 1.451,42", rate: "12%", valor: "R$ 174,17" },
                { faixa: "Restante R$ 145,74", rate: "14%", valor: "R$ 20,40" },
              ].map((row) => (
                <div key={row.faixa} style={{ display: "flex", justifyContent: "space-between", background: "#fff", borderRadius: 8, padding: "10px 16px", fontSize: 13 }}>
                  <span style={{ color: "#5f6368" }}>{row.faixa} × {row.rate}</span>
                  <span style={{ fontWeight: 600, color: "#202124" }}>{row.valor}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", background: "#1a73e8", borderRadius: 8, padding: "12px 16px", fontSize: 13 }}>
                <span style={{ color: "#fff", fontWeight: 600 }}>Total INSS</span>
                <span style={{ color: "#fff", fontWeight: 700 }}>R$ 431,60</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "#1a73e8", marginTop: 12, fontWeight: 600 }}>
              Taxa efetiva real: 9,6% — não 14%!
            </p>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 12 }}>Tabela Oficial INSS 2026</h3>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Faixa Salarial", "Alíquota", "Máx. na Faixa", "Taxa Efetiva Acumulada"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BRACKETS.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#202124" }}>{row.range}</td>
                    <td style={{ padding: "12px 20px" }}><span className="g-badge g-badge-blue">{row.rate}</span></td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.max}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.eff}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f8f9fa", borderTop: "2px solid #dadce0" }}>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 600, color: "#202124" }}>Teto máximo</td>
                  <td style={{ padding: "12px 20px" }}><span className="g-badge" style={{ background: "#fce8e6", color: "#c5221f" }}>Limite</span></td>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 600, color: "#202124" }}>R$ 908,86</td>
                  <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>11,66%</td>
                </tr>
              </tbody>
            </table>
            <div style={{ padding: "10px 20px", borderTop: "1px solid #dadce0", fontSize: 12, color: "#9aa0a6" }}>
              Fonte: Decreto Interministerial MPS/MF Nº 13/2026 ·{" "}
              <a href="https://www.gov.br/previdencia" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>gov.br/previdencia</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contributor types */}
      <section style={{ padding: "48px 24px", background: "#f8f9fa", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Comparativo</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 20 }}>Diferentes Tipos de Contribuinte — Regras Diferentes</h2>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Tipo", "Base de Cálculo", "Alíquota", "Desconto Máximo"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { tipo: "CLT / Empregado", base: "Salário bruto", rate: "7,5%–14% (progressivo)", max: "R$ 908,86" },
                  { tipo: "Empregada Doméstica", base: "Salário bruto", rate: "7,5%–14% (progressivo)", max: "R$ 908,86" },
                  { tipo: "Autônomo / Individual", base: "Base de contribuição", rate: "20% (Normal) ou 11% (Simplificado)", max: "R$ 1.695,11" },
                  { tipo: "MEI", base: "Salário mínimo (fixo)", rate: "5%", max: "R$ 81,05" },
                  { tipo: "Sócio / Pró-Labore", base: "Pró-labore", rate: "11% (taxa fixa)", max: "R$ 932,31" },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 500, color: "#202124" }}>{row.tipo}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.base}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.rate}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 600, color: "#202124" }}>{row.max}</td>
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
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Perguntas Frequentes — INSS 2026</h2>
          <FAQ items={faqs} />
          <div style={{ marginTop: 24, padding: "14px 18px", background: "#e8f0fe", borderRadius: 10, fontSize: 13, color: "#5f6368" }}>
            <strong>Fonte oficial:</strong>{" "}
            <a href="https://www.gov.br/previdencia/pt-br/assuntos/rpps/destaques/publicada-a-portaria-interministerial-mps-mf-no-13-de-9-01-2026-que-dispoe-sobre-o-reajuste-dos-beneficios-pagos-pelo-inss-e-demais-valores"
              target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>
              Decreto Interministerial MPS/MF Nº 13/2026 — gov.br/previdencia
            </a>
          </div>
        </div>
      </section>

      <RelatedTools exclude="/calculadora-inss" />
      <JsonLd type="inss" faqs={faqs} />

      <style>{`
        @media (max-width: 900px) { .who-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .who-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
