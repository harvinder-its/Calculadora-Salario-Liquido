import type { Metadata } from "next";
import INSSCalculator from "@/components/INSSCalculator";
import FAQ from "@/components/FAQ";
import RelatedTools from "@/components/RelatedTools";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Calculadora e Simulador INSS 2026 Tabela Progressiva Atualizada",
  description: "Calcule o valor para 2026. Valor de desconto do INSS utilizando a tabela oficial de impostos progressivos. Atualizada pela Portaria 13/2026. Calcule seu salário líquido em apenas 5 segundos.",
  alternates: { canonical: "https://icalculadorasalarioliquido.com.br/calculadora-inss" },
  openGraph: {
    title: "Calculadora INSS 2026 — Calcule Deduções Faixa a Faixa",
    description: "Calcule o INSS progressivo de 2026 com detalhamento por faixa e taxa efetiva real. CLT, Autônomo, MEI, Doméstica.",
    url: "https://icalculadorasalarioliquido.com.br/calculadora-inss",
  },
};

const faqs = [
  { q: "Como calculo a contribuição para o INSS sobre meu salário em 2026?", a: "O INSS é calculado usando faixas progressivas (de 7,5% a 14%), e não uma porcentagem fixa. Multiplique cada faixa salarial pela sua respectiva taxa e some os resultados. Use a calculadora acima para obter resultados instantâneos." },
  { q: "Qual é a taxa de INSS efetiva real?", a: "Sua taxa efetiva real é a porcentagem do seu salário que você efetivamente paga em INSS, após considerar as faixas progressivas. Ela é menor que a faixa mais alta (14%) porque diferentes partes do seu salário são tributadas em alíquotas diferentes." },
  { q: "Qual é o teto do INSS em 2026?", a: "R$ 8.475,55. Qualquer salário acima desse valor não está sujeito a desconto adicional do INSS. Seu desconto mensal máximo é de R$ 988,09." },
  { q: "Como funciona o cálculo progressivo?", a: "Seu salário é dividido em faixas. Cada faixa é tributada a uma alíquota diferente. Exemplo: salário de R$ 4.500 = os primeiros R$ 1.621 são tributados a 7,5%, a próxima parcela a 9%, e assim por diante. A dedução total é a soma de todas as parcelas." },
  { q: "Quanto será descontado do INSS se alguém ganha R$ 3.000 por mês?", a: "Salário de R$ 3.000 = R$ 1.621 a 7,5% (R$ 121,58) + R$ 1.281 a 9% (R$ 115,31) + R$ 97,69 a 12% (R$ 11,72) = R$ 248,61 total de INSS." },
  { q: "Um(a) empregado(a) doméstico(a) tem a mesma tabela?", a: "Sim. As trabalhadoras domésticas pagam as mesmas taxas progressivas do INSS que os empregados da CLT, utilizando as mesmas faixas e teto (R$ 8.475,55)." },
  { q: "Os trabalhadores autônomos pagam INSS de forma diferente?", a: "Sim. Os trabalhadores autônomos pagam 11% (Plano Simplificado) ou 20% (Plano Normal), e não as alíquotas progressivas de 7,5% a 14%. O MEI paga uma taxa fixa de 5%. Escolha seu plano e base de contribuição." },
  { q: "O desconto do INSS reduz o imposto de renda?", a: "Sim. Primeiro é deduzido o INSS (Contribuição para a Seguridade Social), depois é calculado o imposto de renda (IRRF) sobre o valor restante. Quanto menor a dedução do INSS, maior o IRRF. Eles atuam em conjunto de forma progressiva." },
  { q: "Posso pagar o INSS em atraso?", a: "Não. O INSS deve ser pago até o prazo final (dia 20 do mês seguinte para CLT; dia 15 para autônomos). Pagamentos em atraso acarretam multas e juros. Pague em dia para evitar problemas com seu histórico de contribuições." },
  { q: "Como calculo o INSS se tenho dois empregos?", a: "Some os salários dos dois empregos. Calcule o INSS como se fosse um único salário. O valor total de desconto do INSS é limitado a R$ 988,09, considerando os dois empregadores. Cada empregador deduz a sua parte proporcional. O departamento de folha de pagamento cuida da divisão; você não paga duas vezes." },
];

const BRACKETS = [
  { range: "Até R$ 1.621,00", rate: "7,5%", max: "R$ 121,58", eff: "7,50%" },
  { range: "R$ 1.621,01–R$ 2.902,84", rate: "9%", max: "R$ 115,37", eff: "8,23%" },
  { range: "R$ 2.902,85–R$ 4.354,27", rate: "12%", max: "R$ 174,17", eff: "9,58%" },
  { range: "R$ 4.354,28–R$ 8.475,55", rate: "14%", max: "R$ 576,99", eff: "Até 11,66%" },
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
          <h1 style={{ fontSize: "clamp(24px, 4.5vw, 40px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.25 }}>
            Calculadora e simulador INSS 2026: Calcule deduções, salário líquido, compare planos de contribuição e o impacto na aposentadoria em segundos.
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 28, maxWidth: 620, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Calcule INSS. Com uma análise transparente, faixa por faixa, veja sua porcentagem real de contribuição para a Previdência Social, compare planos de contribuição, estime seu salário líquido e entenda como as contribuições de hoje afetam sua elegibilidade e benefícios futuros para a aposentadoria.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 32 }}>
            <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "#ffd166", color: "#003762", fontWeight: 600, borderRadius: 50, padding: "14px 28px", fontSize: 15, textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
              Calcule minha dedução
            </a>
            <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 500, borderRadius: 50, padding: "14px 28px", fontSize: 15, textDecoration: "none", border: "1px solid rgba(255,255,255,0.3)" }}>
              Simule meu cenário
            </a>
          </div>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 28, lineHeight: 1.7, textAlign: "center" }}>
            Grátis. Sem cadastro. Resultados em segundos.<br />
            Exporte, baixe ou compartilhe sua análise com apenas um clique.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {[
              "✓ Atualizado pelo Decreto Interministerial MPS/MF Nº 13/2026",
              "✓ Tabela Oficial de Contribuições de 2026",
              "✓ Cálculos de Taxa Efetiva e Código GPS",
            ].map((b) => (
              <span key={b} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 20, padding: "5px 14px", fontSize: 13, color: "#fff" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" style={{ padding: "40px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: "#003762", marginBottom: 10 }}>
              Calcule seu desconto do INSS agora
            </h2>
            <p style={{ fontSize: 15, color: "#5f6368", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
              Selecione seu tipo de contribuinte, informe sua remuneração e veja o detalhamento exato faixa por faixa em segundos.
            </p>
          </div>
          <INSSCalculator />
        </div>
      </section>

      {/* Who should use */}
      <section style={{ background: "#fff", borderBottom: "1px solid #dadce0", padding: "40px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 12 }}>
            Como seria sua contribuição para o INSS em diferentes planos?
          </h2>
          <p style={{ fontSize: 15, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 8 }}>
            Calcule sua dedução do INSS ou simule cenários de contribuição futuros.
          </p>
          <p style={{ fontSize: 14, color: "#5f6368", textAlign: "center", lineHeight: 1.8, marginBottom: 28, maxWidth: 720, margin: "0 auto 28px" }}>
            Se você quer saber quanto do INSS (Instituto Nacional do Seguro Social) é descontado do seu salário hoje ou comparar opções de contribuição para o futuro, o simulador e a calculadora do INSS oferecem uma visão completa dos seus números em um só lugar.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }} className="who-grid">
            {[
              {
                title: "Funcionários",
                desc: "Calcule o valor exato das deduções do INSS do seu salário, com detalhamento e alíquota efetiva real. Inclui o INSS sobre o 13º salário (calculado separadamente). Verifique se sua empresa não está deduzindo em excesso e entenda todas as deduções entre seu salário bruto e líquido.",
                cta: "Calcule agora",
                color: "#1a73e8", bg: "#e8f0fe",
              },
              {
                title: "Equipes de RH e Folha de Pagamento",
                desc: "As decisões sobre a folha de pagamento exigem mais do que estimativas. Valide os cálculos usando a tabela oficial de contribuições de 2026. Analise o detalhamento completo dos cálculos para folha de pagamento, férias, Imposto de renda sobre o salário de 13 meses, empregos simultâneos e rescisões contratuais, com cálculos respaldados por lei que você pode defender com confiança em uma auditoria.",
                cta: "Verifique a conformidade da sua folha de pagamento",
                color: "#137333", bg: "#e6f4ea",
              },
              {
                title: "Trabalhadores autônomos e freelancers",
                desc: "Simule e compare planos de contribuição de 5%, 11% e 20% lado a lado, descubra a melhor opção para a sua situação e veja como cada escolha pode impactar sua elegibilidade e benefícios de aposentadoria. Porque um plano inadequado pode significar anos de aposentadoria perdidos.",
                cta: "Simule minha contribuição",
                color: "#007b83", bg: "#e4f7f8",
              },
              {
                title: "MEIs e proprietários de empresas",
                desc: "Calcule o INSS com base no princípio Pro-Labore, entenda a composição do DAS e simule cenários de salário versus dividendos. Veja o custo real da contratação, calcule os custos de contribuição, compreenda as implicações para a aposentadoria e tome decisões mais informadas sobre seu negócio e benefícios futuros.",
                cta: "Simular cenário de negócios",
                color: "#c5221f", bg: "#fce8e6",
              },
            ].map((card) => (
              <div key={card.title} className="g-card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ width: 40, height: 40, background: card.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill={card.color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#202124", margin: 0 }}>{card.title}</h3>
                <p style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.7, flex: 1, margin: 0 }}>{card.desc}</p>
                <a href="#calculator" style={{ display: "inline-flex", alignItems: "center", background: card.bg, color: card.color, fontWeight: 600, fontSize: 13, padding: "8px 16px", borderRadius: 50, textDecoration: "none", alignSelf: "flex-start", border: `1px solid ${card.color}22` }}>
                  {card.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why INSS is Progressive */}
      <section style={{ background: "#fff", padding: "64px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="progressive-grid">
          {/* Left: Text */}
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: "#003762", marginBottom: 20, lineHeight: 1.3 }}>
              Por que o seu INSS não se trata apenas de uma porcentagem do seu salário.
            </h2>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8, marginBottom: 16 }}>
              O INSS não é calculado como 14% do seu salário total. Ele é progressivo, o que significa que diferentes partes do seu salário são tributadas a taxas diferentes.
            </p>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8, marginBottom: 24 }}>
              A maioria das pessoas pensa que todo o seu salário é tributado em uma única alíquota do INSS. Isso é um mito. Trata-se do método de cálculo progressivo, faixa por faixa, introduzido pela Emenda Constitucional nº 103/2019 (Reforma da Previdência do Brasil).
            </p>
            {/* Effective rate highlight */}
            <div style={{ background: "#003762", borderRadius: 16, padding: "24px 28px" }}>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 8 }}>Sua taxa real para R$ 4.500</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontSize: 42, fontWeight: 800, color: "#ffd166" }}>9,6%</span>
                <span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", textDecoration: "line-through" }}>não 14%</span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 8, lineHeight: 1.6 }}>
                Total descontado: <strong style={{ color: "#fff" }}>R$ 431,52</strong> sobre R$ 4.500 bruto
              </p>
            </div>
          </div>

          {/* Right: Bracket breakdown */}
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 16 }}>
              Eis como funciona na realidade. <span style={{ color: "#5f6368", fontWeight: 400 }}>Digamos que você ganhe R$ 4.500.</span>
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Primeiros R$ 1.621", range: "R$ 0 → R$ 1.621", rate: "7,5%", valor: "R$ 121,58", color: "#e6f4ea", accent: "#137333", bar: 30 },
                { label: "Próximos R$ 1.281,84", range: "R$ 1.621,01 → R$ 2.902,84", rate: "9%", valor: "R$ 115,37", color: "#e8f0fe", accent: "#1a73e8", bar: 50 },
                { label: "Próximos R$ 1.451,42", range: "R$ 2.902,85 → R$ 4.354,27", rate: "12%", valor: "R$ 174,17", color: "#fff3e0", accent: "#e37400", bar: 70 },
                { label: "Restante R$ 145,74", range: "R$ 4.354,28 → R$ 4.500", rate: "14%", valor: "R$ 20,40", color: "#fce8e6", accent: "#c5221f", bar: 90 },
              ].map((row, i) => (
                <div key={i} style={{ background: row.color, borderRadius: 12, padding: "16px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "#202124", margin: 0 }}>{row.label}</p>
                      <p style={{ fontSize: 11, color: "#5f6368", margin: "2px 0 0" }}>{row.range}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ background: row.accent, color: "#fff", fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{row.rate}</span>
                      <p style={{ fontSize: 14, fontWeight: 700, color: row.accent, margin: "4px 0 0" }}>{row.valor}</p>
                    </div>
                  </div>
                  <div style={{ height: 4, background: "rgba(0,0,0,0.08)", borderRadius: 2 }}>
                    <div style={{ height: "100%", width: `${row.bar}%`, background: row.accent, borderRadius: 2 }} />
                  </div>
                </div>
              ))}
              {/* Total */}
              <div style={{ background: "#003762", borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Total INSS descontado</span>
                <span style={{ fontSize: 18, fontWeight: 800, color: "#ffd166" }}>R$ 431,52</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contributor types */}
      <section style={{ padding: "48px 24px", background: "#f8f9fa", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 8, textAlign: "center" }}>Tabela oficial do INSS para 2026</h2>
          <p style={{ fontSize: 14, color: "#5f6368", textAlign: "center", marginBottom: 20, lineHeight: 1.7 }}>Esta é a tabela progressiva de contribuição do INSS para 2026, atualizada pela <strong style={{ color: "#202124" }}>Portaria Interministerial MPS/MF nº 13/2026.</strong></p>
          <div className="g-card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f8f9fa" }}>
                  {["Faixa salarial", "Alíquota", "Dedução máxima na faixa", "Taxa efetiva cumulativa"].map((h) => (
                    <th key={h} style={{ padding: "12px 20px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BRACKETS.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 500, color: "#202124" }}>{row.range}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 700, color: "#003762" }}>{row.rate}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, color: "#5f6368" }}>{row.max}</td>
                    <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 600, color: "#202124" }}>{row.eff}</td>
                  </tr>
                ))}
                <tr style={{ background: "#f8f9fa", borderTop: "2px solid #dadce0" }}>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 700, color: "#202124" }}>Teto/Dedução Máxima</td>
                  <td style={{ padding: "12px 20px" }}></td>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 700, color: "#202124" }}>R$ 988,09</td>
                  <td style={{ padding: "12px 20px", fontSize: 13, fontWeight: 700, color: "#003762" }}>11,66%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12, color: "#9aa0a6", marginTop: 12, textAlign: "center" }}>
            Fonte: <a href="https://www.gov.br/previdencia/pt-br/assuntos/rpps/destaques/publicada-a-portaria-interministerial-mps-mf-no-13-de-9-01-2026-que-dispoe-sobre-o-reajuste-dos-beneficios-pagos-pelo-inss-e-demais-valores" target="_blank" rel="noopener noreferrer" style={{ color: "#1a73e8", textDecoration: "none" }}>Decreto Interministerial MPS/MF Nº 13/2026 | gov.br/previdencia</a>
          </p>
          <div style={{ marginTop: 24, padding: "20px 24px", background: "#f8f9fa", borderRadius: 12, borderLeft: "none" }}>
            <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, marginBottom: 12 }}>
              Observe a última coluna: <strong style={{ color: "#202124" }}>Taxa Efetiva Acumulada.</strong> Este valor representa a porcentagem do seu salário que você efetivamente paga. Para a maioria dos trabalhadores, a taxa mais alta da tabela é também a mais mal compreendida.
            </p>
            <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, margin: 0 }}>
              A alíquota de 14% não significa que 14% do seu salário será descontado. O que importa é a sua <strong style={{ color: "#202124" }}>taxa de contribuição efetiva</strong>, ou seja, a porcentagem que você realmente paga após a aplicação do cálculo progressivo. Em 2026, essa taxa efetiva <strong style={{ color: "#003762" }}>nunca ultrapassará 11,66%.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {/* IRRF after INSS */}
      <section style={{ background: "#fff", padding: "64px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="irrf-grid">
          {/* Image left */}
          <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,55,98,0.12)" }}>
            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&q=80"
              alt="Cálculo do IRRF após INSS"
              style={{ width: "100%", height: 380, objectFit: "cover", display: "block" }}
            />
          </div>
          {/* Text right */}
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: "#003762", marginBottom: 20, lineHeight: 1.35 }}>
              Por que o Imposto de Renda (IRRF) é calculado após o INSS?
            </h2>
            <p style={{ fontSize: 15, color: "#4a6580", lineHeight: 1.8 }}>
              Quando você usa a calculadora de taxas do INSS, é importante compreender que INSS e IRRF não são calculados ao mesmo tempo. Seu INSS e o Imposto de Renda são deduzidos primeiro do seu salário bruto, e o valor restante torna-se a base para o cálculo do IRRF (Imposto sobre a Renda Retido na Fonte). Consequentemente, o imposto de renda incide sobre um valor tributável menor do que o seu salário integral.
            </p>
          </div>
        </div>
      </section>

      {/* Contributor types comparison */}
      <section style={{ background: "#f8f9fa", padding: "64px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }} className="contrib-grid">
          {/* Left: heading + table */}
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: "#003762", marginBottom: 12, lineHeight: 1.35 }}>
              Diferentes tipos de colaboradores. Diferentes regras do INSS.
            </h2>
            <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, marginBottom: 8 }}>
              Nem todos contribuem para o INSS da mesma forma. Qual o valor deduzido do INSS? E como calcular o INSS depende da sua situação profissional, seja você empregado, trabalhador autônomo, MEI (Microempreendedor Individual) ou proprietário de empresa.
            </p>
            <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, marginBottom: 24 }}>
              Aqui está uma comparação lado a lado dos principais tipos de contribuição.
            </p>
            <div className="g-card" style={{ overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#003762" }}>
                    {["Tipo", "Base de Cálculo", "Tarifas", "Dedução máxima"].map((h) => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.85)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { tipo: "CLT / Funcionário", base: "Salário bruto", rate: "7,5%–14% (progressivo)", max: "R$ 988,09" },
                    { tipo: "Trabalhadora doméstica", base: "Salário bruto", rate: "7,5%–14% (progressivo)", max: "R$ 988,09" },
                    { tipo: "Individual / Autônomo", base: "Base de contribuição (você escolhe)", rate: "20% (Normal) ou 11% (Simplificado)", max: "R$ 1.695,11" },
                    { tipo: "MEI (Microempreendedor)", base: "Salário mínimo (fixo)", rate: "5%", max: "R$ 81,05" },
                    { tipo: "Parceiro da Empresa / Pró-Trabalho", base: "Salário pró-trabalho", rate: "11% (taxa fixa)", max: "R$ 932,31" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #f1f3f4", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                      <td style={{ padding: "12px 16px", fontSize: 12, fontWeight: 600, color: "#202124" }}>{row.tipo}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12, color: "#5f6368" }}>{row.base}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12, fontWeight: 600, color: "#003762" }}>{row.rate}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12, fontWeight: 700, color: "#202124" }}>{row.max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: image + text + CTA */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,55,98,0.12)" }}>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80"
                alt="Tipos de contribuição INSS"
                style={{ width: "100%", height: 260, objectFit: "cover", display: "block" }}
              />
            </div>
            <div>
              <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, marginBottom: 16 }}>
                Cada tipo de contribuição tem regras diferentes, pois cada um possui circunstâncias distintas. A contribuição para o INSS de um empregado da CLT é descontada automaticamente pela empresa. Um trabalhador autônomo contribui voluntariamente. Um MEI paga um valor fixo. Um sócio contribui no momento da retirada do salário.
              </p>
              <p style={{ fontSize: 14, color: "#4a6580", lineHeight: 1.8, marginBottom: 24 }}>
                A tabela do INSS é atualizada anualmente. Salve esta página para o cálculo do próximo ano. Novas portarias costumam ser publicadas em janeiro. Atualizamos automaticamente.
              </p>
              <a href="#calculator" className="g-btn-primary" style={{ fontSize: 14, padding: "0 28px", height: 48, display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
                Calcular agora
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#fff", padding: "48px 24px", borderTop: "1px solid #dadce0" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="section-overline" style={{ textAlign: "center" }}>FAQ</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", textAlign: "center", marginBottom: 24 }}>Perguntas Frequentes — INSS 2026</h2>
          <FAQ items={faqs} />
        </div>
      </section>

      <JsonLd type="inss" faqs={faqs} />

      <style>{`
        @media (max-width: 900px) { .who-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .who-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px) { .progressive-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
