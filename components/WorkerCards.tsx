"use client";

const cards = [
  {
    color: "#003762",
    bg: "#e6eef6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#003762">
        <path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 0 0-6 0c0 .14.11.56.18 1H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-7-1a1 1 0 1 1 2 0c0 .28-.59 1-.59 1h-.82S13 5.28 13 5zm4 12H11v-2h6v2zm0-4H11v-2h6v2zm0-4h-6V7h6v2z"/>
      </svg>
    ),
    badge: "CLT",
    title: "Empregado Assalariado (CLT)",
    points: [
      "Contrato CLT com salário bruto fixo",
      "IRRF retido na fonte pelo empregador",
      "INSS progressivo: 7,5% a 14%",
      "Cálculo automático de FGTS (8%) e 13º",
    ],
  },
  {
    color: "#003762",
    bg: "#e6f4ea",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#003762">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    ),
    badge: "PJ / Autônomo",
    title: "Trabalhador por Conta Própria",
    points: [
      "IRPF progressivo (0%–27,5%) via carnê-leão",
      "INSS contribuinte individual: 20% ou 11%",
      "MEI: DAS fixo R$ 81,05–R$ 87,05/mês",
      "Simples Nacional ou regime normal",
    ],
  },
  {
    color: "#007b83",
    bg: "#e4f7f8",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#007b83">
        <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4v-2z"/>
      </svg>
    ),
    badge: "Freelancer",
    title: "Freelancer",
    points: [
      "Cliente PJ retém 1,5% ou 11% na fonte",
      "Renda não retida declarada via carnê-leão",
      "INSS: 20% (autônomo) ou DAS fixo (MEI)",
      "Cálculo exato por valor de nota fiscal",
    ],
  },
  {
    color: "#c5221f",
    bg: "#fce8e6",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#c5221f">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
      </svg>
    ),
    badge: "Proporcional",
    title: "Salário Proporcional / Tempo Parcial",
    points: [
      "Admissão ou demissão no meio do mês",
      "Baseado nos dias exatos trabalhados",
      "INSS e IRRF aplicados proporcionalmente",
      "Inclui horas extras e adicional noturno",
    ],
  },
];

export default function WorkerCards() {
  function scrollToCalculator() {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="worker-cards-grid">
      {cards.map((card) => (
        <div key={card.badge} className="g-card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ width: 44, height: 44, background: card.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {card.icon}
            </div>
            <span className="g-badge" style={{ background: card.bg, color: card.color, fontSize: 11 }}>{card.badge}</span>
          </div>

          <h3 style={{ fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 14, lineHeight: 1.4 }}>{card.title}</h3>

          <ul style={{ listStyle: "none", padding: 0, margin: 0, flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            {card.points.map((point) => (
              <li key={point} style={{ display: "flex", gap: 8, fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill={card.color} style={{ flexShrink: 0, marginTop: 1 }}>
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                {point}
              </li>
            ))}
          </ul>

          <button onClick={scrollToCalculator}
            style={{ marginTop: 20, height: 36, width: "100%", background: card.bg, color: card.color, border: `1px solid ${card.color}20`, borderRadius: 50, fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "background 0.15s" }}>
            Calcular agora →
          </button>
        </div>
      ))}

      <style>{`
        @media (max-width: 900px) { .worker-cards-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .worker-cards-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
