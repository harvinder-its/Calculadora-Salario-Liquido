import type { Metadata } from "next";
import FGTSCalculator from "@/components/FGTSCalculator";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora FGTS 2026 — Depósitos, Rescisão, Saque-Aniversário",
  description: "Use nossa calculadora e simulador FGTS gratuitos para calcular depósitos mensais, indenização por rescisão, saque-aniversário e FGTS do 13º salário. Atualizado em 2026.",
  alternates: { canonical: "https://icalculadorasalarioliquido.com.br/calculadora-fgts" },
  openGraph: {
    title: "Calculadora FGTS 2026 — Depósitos, Rescisão e Saque-Aniversário",
    description: "Calcule depósitos FGTS, multa rescisória 40%, saque-aniversário e FGTS do 13º salário. Baseado na Lei 8.036/90.",
    url: "https://icalculadorasalarioliquido.com.br/calculadora-fgts",
  },
};

const faqs = [
  { q: "Como fazer um cálculo exato do FGTS?", a: "O cálculo do FGTS baseia-se na remuneração bruta total, incluindo salário, horas extras, comissões e outros rendimentos elegíveis. A alíquota é de 8% para CLT, 2% para jovem aprendiz e 8% + 3,2% DAE para domésticos." },
  { q: "Qual é a porcentagem de contribuição do FGTS?", a: "Para funcionários CLT, os empregadores depositam 8% do salário bruto. Jovem aprendiz: 2%. Empregados domésticos: 8% FGTS + 3,2% DAE de indenização." },
  { q: "Como calcular a multa rescisória de 40%?", a: "A multa de 40% é calculada sobre o total dos depósitos do FGTS acumulados durante o período de emprego. Em caso de distrato (rescisão mútua), a multa é de 20%." },
  { q: "Quando posso retirar meu FGTS?", a: "Os saques do FGTS podem estar disponíveis para aposentadoria, doença grave, compra de casa, demissão sem justa causa, invalidez ou através da modalidade de Saque-Aniversário." },
  { q: "O FGTS aplica-se ao 13º salário?", a: "Sim. Os empregadores devem fazer depósitos no FGTS sobre o 13º salário, aumentando o saldo anual do FGTS do funcionário." },
  { q: "Qual a diferença entre Saque-Aniversário e Saque por Rescisão?", a: "No Saque-Aniversário, você retira parte do saldo anualmente, mas perde o direito ao saque total em caso de demissão sem justa causa. No Saque por Rescisão, você mantém o direito ao saldo completo + multa de 40%." },
  { q: "Existe desconto do FGTS no salário?", a: "Não. O FGTS não é descontado do salário do empregado. É uma contribuição paga integralmente pelo empregador, que deposita 8% do salário bruto na conta vinculada do trabalhador na Caixa Econômica Federal." },
  { q: "Como ver meu extrato FGTS?", a: "Você pode acessar seu extrato do FGTS pelo aplicativo FGTS Caixa. Toque em 'Extrato' para visualizar o saldo disponível e histórico de depósitos." },
];

const ANNIVERSARY_TABLE = [
  { balance: "Até R$ 500,00", rate: "50%", fixed: "R$ 0,00" },
  { balance: "R$ 500,01 – R$ 1.000,00", rate: "40%", fixed: "R$ 50,00" },
  { balance: "R$ 1.000,01 – R$ 5.000,00", rate: "30%", fixed: "R$ 150,00" },
  { balance: "R$ 5.000,01 – R$ 10.000,00", rate: "20%", fixed: "R$ 650,00" },
  { balance: "R$ 10.000,01 – R$ 15.000,00", rate: "15%", fixed: "R$ 1.150,00" },
  { balance: "R$ 15.000,01 – R$ 20.000,00", rate: "10%", fixed: "R$ 1.900,00" },
  { balance: "Acima de R$ 20.000,00", rate: "5%", fixed: "R$ 2.900,00" },
];

export default function FGTSPage() {
  return (
    <div style={{ background: "#f8f9fa" }}>
      {/* Hero */}
      <section className="g-hero" style={{ padding: "72px 24px 80px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "#fff", marginBottom: 24 }}>
            ✓ Baseado na Lei 8.036/90 · Atualizado 2026
          </div>
          <h1 style={{ fontSize: "clamp(24px, 4.5vw, 40px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.25 }}>
            Calculadora e Simulador FGTS 2026
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 28, maxWidth: 620, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Calcule depósitos mensais, estime saques, indenizações por rescisão e simule o crescimento futuro do FGTS. A ferramenta completa para todas as situações.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {["✓ Lei 8.036/90", "✓ Sem login", "✓ Sem dados pessoais", "✓ Gratuito"].map((b) => (
              <span key={b} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", fontSize: 13, color: "#fff" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section style={{ padding: "40px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <FGTSCalculator />
        </div>
      </section>

      {/* Deposit rates */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Referência</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 20 }}>Taxas de Depósito por Tipo de Emprego</h2>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Tipo de Emprego", "Taxa Mensal", "Fundamento Jurídico"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { tipo: "CLT / Geral", rate: "8% da remuneração bruta", law: "Lei 8.036/90, Art. 15" },
                  { tipo: "Jovem Aprendiz", rate: "2% da remuneração bruta", law: "Lei 8.036/90, Art. 15, §7" },
                  { tipo: "Empregada Doméstica", rate: "8% FGTS + 3,2% DAE", law: "LC 150/2015, Art. 22" },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 500, color: "#202124" }}>{row.tipo}</td>
                    <td style={{ padding: "12px 20px" }}><span className="g-badge g-badge-green">{row.rate}</span></td>
                    <td style={{ padding: "12px 20px", fontSize: 12, color: "#9aa0a6" }}>{row.law}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f8f9fa" }}>
                  <td style={{ padding: "12px 20px", fontSize: 12, color: "#5f6368" }} colSpan={3}>
                    Prazo para depósito: dia 20 do mês seguinte · FGTS Digital, 2023
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: "#5f6368", marginTop: 12, lineHeight: 1.6 }}>
            <strong>O que inclui a "remuneração bruta":</strong> salário base, horas extras, comissões, bônus, adicional noturno, adicional de periculosidade e qualquer outra remuneração monetária regular.
          </p>
        </div>
      </section>

      {/* Saque-Aniversário vs Rescisão */}
      <section style={{ background: "#f8f9fa", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Decisão importante</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
            Saque-Aniversário vs. Saque por Rescisão
          </h2>
          <p style={{ fontSize: 14, color: "#5f6368", marginBottom: 24 }}>Leia antes de mudar sua modalidade de saque.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }} className="comparison-grid">
            <div className="g-card" style={{ padding: 24, borderTop: "3px solid #7c4dff" }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#7c4dff", marginBottom: 14 }}>Saque-Aniversário</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { text: "Retire parte do saldo do FGTS anualmente", ok: true },
                  { text: "Acesse opções de empréstimo com garantia FGTS", ok: true },
                  { text: "Acesso regular a parte dos seus fundos", ok: true },
                  { text: "Perde saque total em demissão s/ justa causa", ok: false },
                  { text: "Ainda recebe multa 40%, mas não o saldo", ok: false },
                ].map((item) => (
                  <li key={item.text} style={{ display: "flex", gap: 8, fontSize: 12, color: item.ok ? "#5f6368" : "#c5221f" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={item.ok ? "#7c4dff" : "#c5221f"} style={{ flexShrink: 0, marginTop: 1 }}>
                      {item.ok ? <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/> : <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>}
                    </svg>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="g-card" style={{ padding: 24, borderTop: "3px solid #137333" }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#137333", marginBottom: 14 }}>Saque por Rescisão</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { text: "Mantém direito ao saldo total em demissão s/ justa causa", ok: true },
                  { text: "Elegível para multa de 40% sobre saldo acumulado", ok: true },
                  { text: "Maior proteção em caso de desemprego", ok: true },
                  { text: "Sem acesso antecipado ao saldo", ok: null },
                ].map((item) => (
                  <li key={item.text} style={{ display: "flex", gap: 8, fontSize: 12, color: item.ok === null ? "#9aa0a6" : "#5f6368" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={item.ok === null ? "#9aa0a6" : "#137333"} style={{ flexShrink: 0, marginTop: 1 }}>
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 12 }}>Tabela Progressiva de Saque-Aniversário (Res. CCFGTS nº 903/2019)</h3>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Saldo FGTS", "Taxa Aplicada", "Valor Fixo Adicional"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ANNIVERSARY_TABLE.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#202124" }}>{row.balance}</td>
                    <td style={{ padding: "12px 20px" }}><span className="g-badge" style={{ background: "#ede7f6", color: "#7c4dff" }}>{row.rate}</span></td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.fixed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: "10px 20px", borderTop: "1px solid #dadce0", fontSize: 12, color: "#9aa0a6" }}>
              Fonte: Resolução CCFGTS nº 903/2019 · Consulte{" "}
              <a href="https://www.caixa.gov.br" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>caixa.gov.br</a>{" "}
              antes de qualquer decisão.
            </div>
          </div>
        </div>
      </section>

      {/* FGTS Growth */}
      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div className="section-overline">Como cresce</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 20 }}>Como o seu saldo de FGTS cresce</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="growth-grid">
            {[
              { color: "#137333", bg: "#e6f4ea", title: "Depósitos do Empregador", desc: "8% da remuneração bruta mensalmente. Inclui salário base, horas extras, comissões e adicionais." },
              { color: "#1a73e8", bg: "#e8f0fe", title: "Correção Monetária", desc: "TR (Taxa Referencial) + 3% ao ano, creditado mensalmente na sua conta FGTS." },
              { color: "#7c4dff", bg: "#ede7f6", title: "Distribuição de Lucros", desc: "Desde 2022, o governo credita anualmente uma participação nos lucros (PLR do FGTS) aos titulares das contas." },
            ].map((item) => (
              <div key={item.title} className="g-card" style={{ padding: 20 }}>
                <div style={{ width: 36, height: 36, background: item.bg, borderRadius: 8, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={item.color}><path d="M4 10h3v7H4zm6.5-6h3v13h-3zm6.5 9h3v4h-3z"/></svg>
                </div>
                <h3 style={{ fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#f8f9fa", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="section-overline" style={{ textAlign: "center" }}>FAQ</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Perguntas Frequentes — FGTS 2026</h2>
          <FAQ items={faqs} />
          <div style={{ marginTop: 20, padding: "14px 18px", background: "#e6f4ea", borderRadius: 10, fontSize: 13, color: "#5f6368", display: "flex", flexDirection: "column", gap: 6 }}>
            <strong>Fontes oficiais:</strong>
            <a href="https://www.caixa.gov.br/beneficios-trabalhador/fgts/Paginas/default.aspx" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>FGTS — Caixa Econômica Federal ↗</a>
            <a href="https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>Lei 8.036/90 — Planalto.gov.br ↗</a>
            <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8" }}>LC 150/2015 — Empregado Doméstico — Planalto.gov.br ↗</a>
          </div>
        </div>
      </section>

      <RelatedTools exclude="/calculadora-fgts" />
      <JsonLd type="fgts" faqs={faqs} />

      <style>{`
        @media (max-width: 768px) {
          .comparison-grid { grid-template-columns: 1fr !important; }
          .growth-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
