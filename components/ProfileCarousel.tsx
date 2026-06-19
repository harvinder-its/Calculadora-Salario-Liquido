"use client";

const cards = [
  {
    title: "Empregado Assalariado (CLT)",
    bullets: [
      "Seu contrato com a CLT estipula um salário bruto fixo.",
      "O IRRF (Imposto de Renda Retido na Fonte) é retido mensalmente pelo seu empregador, utilizando a tabela progressiva da Receita Federal.",
      "A contribuição para o INSS (Segurança Social) é progressiva: de 7,5% a 14%, aplicada a cada faixa salarial.",
      "O cálculo integral do contracheque da CLT é processado automaticamente, incluindo o FGTS (8%), a 13ª contribuição salarial e o vale-transporte.",
    ],
  },
  {
    title: "Empregado Assalariado (CLT)",
    bullets: [
      "Seu contrato com a CLT estipula um salário bruto fixo.",
      "O IRRF (Imposto de Renda Retido na Fonte) é retido mensalmente pelo seu empregador, utilizando a tabela progressiva da Receita Federal.",
      "A contribuição para o INSS (Segurança Social) é progressiva: de 7,5% a 14%, aplicada a cada faixa salarial.",
      "O cálculo integral do contracheque da CLT é processado automaticamente, incluindo o FGTS (8%), a 13ª contribuição salarial e o vale-transporte.",
    ],
  },
  {
    title: "Freelancer",
    bullets: [
      "Cada fatura emitida por você pode estar sujeita à retenção na fonte do IRRF. Se o seu cliente for uma pessoa jurídica (PJ), a retenção será de 1,5% ou 11%, dependendo do tipo de serviço.",
      "Os rendimentos não retidos na fonte são declarados e pagos mensalmente via carnê-leão.",
      "Contribuição para o INSS: Se você for autônomo, deverá contribuir com 20% da sua renda mensal declarada, e se estiver registrado como MEI, deverá pagar o DAS (Documento de Arrecadação do Simples Nacional) mensal fixo.",
      "Insira qualquer valor de fatura para calcular seu saldo líquido exato após todas as deduções.",
      "Sem estimativas, resultados baseados em regulamentação utilizando tabelas oficiais da Receita Federal.",
    ],
  },
  {
    title: "Calculadora de Salário para Trabalho em Tempo Parcial e Proporcional",
    bullets: [
      "Calcule o salário proporcional para admissão ou demissão no meio do mês, com base no número exato de dias corridos trabalhados.",
      "Insira seu salário com base nos dias trabalhados para gerar um salário bruto proporcional preciso.",
      "O cálculo proporcional do salário é tratado automaticamente usando o método oficial de rateio salarial.",
      "Deduções do INSS e do IRRF são aplicadas aos seus ganhos proporcionais sem cálculos manuais.",
      "Receba imediatamente o valor exato do seu salário líquido proporcional, com todos os descontos aplicáveis incluídos.",
    ],
  },
];

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M17 7H7M17 7v10"/>
  </svg>
);

export default function ProfileCarousel() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
      {cards.map((card, i) => (
        <a
          key={i}
          href="#calculator"
          style={{
            background: i % 2 === 0
              ? "linear-gradient(135deg, #003762 0%, #005499 100%)"
              : "linear-gradient(135deg, #002548 0%, #003762 100%)",
            borderRadius: 16,
            padding: "32px 28px",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            cursor: "pointer",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
            (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(0,55,98,0.3)";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          {/* Decorative circle */}
          <div style={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            right: -40,
            top: -40,
            pointerEvents: "none",
          }} />

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#fff", lineHeight: 1.3, margin: 0, maxWidth: "85%" }}>
              {card.title}
            </h3>
            <span style={{ color: "#ffd166", flexShrink: 0, marginTop: 4 }}>
              <Arrow />
            </span>
          </div>

          {/* Bullet list */}
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {card.bullets.map((point, j) => (
              <li key={j} style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 8, display: "flex", gap: 8, alignItems: "flex-start" }}>
                <span style={{ color: "#ffd166", flexShrink: 0, marginTop: 2 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </a>
      ))}

      <style>{`
        @media (max-width: 600px) {
          .profile-cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
