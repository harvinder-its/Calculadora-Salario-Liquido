"use client";
import Link from "next/link";

const ALL_TOOLS = [
  {
    href: "/",
    title: "Calculadora de Salário Líquido",
    desc: "INSS + IRRF + FGTS em uma só calculadora. Todos os perfis de trabalhador.",
    badgeText: "Principal",
    color: "#003762",
    bg: "#e6eef6",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#003762">
        <path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    ),
  },
  {
    href: "/calculadora-inss",
    title: "Calculadora INSS 2026",
    desc: "Cálculo faixa a faixa com alíquota efetiva real. CLT, MEI, Autônomo, Pró-Labore.",
    badgeText: "Portaria 13/2026",
    color: "#003762",
    bg: "#ede7f6",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#003762">
        <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
      </svg>
    ),
  },
  {
    href: "/calculadora-irrf",
    title: "Calculadora IRRF 2026",
    desc: "Retenção na fonte, isenção até R$ 5.000 (Lei 15.270/2025) e dependentes.",
    badgeText: "Lei 15.270/2025",
    color: "#007b83",
    bg: "#e4f7f8",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#007b83">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    ),
  },
  {
    href: "/calculadora-fgts",
    title: "Calculadora FGTS 2026",
    desc: "Depósitos mensais, rescisão (multa 40%), saque-aniversário e 13º salário.",
    badgeText: "Lei 8.036/90",
    color: "#003762",
    bg: "#e6f4ea",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#003762">
        <path d="M4 10h3v7H4zm6.5-6h3v13h-3zm6.5 9h3v4h-3z"/>
      </svg>
    ),
  },
];

interface Props {
  exclude: string;
}

export default function RelatedTools({ exclude }: Props) {
  const tools = ALL_TOOLS.filter((t) => t.href !== exclude);

  return (
    <section style={{ background: "#f8f9fa", borderTop: "1px solid #dadce0", padding: "48px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="section-overline">Ferramentas relacionadas</div>
        <h2 style={{ fontSize: 20, fontWeight: 600, color: "#202124", marginBottom: 6 }}>
          Outras Calculadoras Trabalhistas 2026
        </h2>
        <p style={{ fontSize: 13, color: "#5f6368", marginBottom: 24 }}>
          Todas atualizadas com as tabelas oficiais da Receita Federal do Brasil.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="related-tools-grid">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} style={{ textDecoration: "none" }}>
              <div className="g-card" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: 12, height: "100%", transition: "box-shadow 0.2s, transform 0.2s", cursor: "pointer" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(60,64,67,.15)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div style={{ width: 40, height: 40, background: tool.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {tool.icon}
                  </div>
                  <span className="g-badge" style={{ background: tool.bg, color: tool.color, fontSize: 11 }}>{tool.badgeText}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 600, color: "#202124", marginBottom: 6 }}>{tool.title}</h3>
                  <p style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.5 }}>{tool.desc}</p>
                </div>
                <span style={{ fontSize: 13, color: tool.color, fontWeight: 500, marginTop: "auto" }}>Calcular agora →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .related-tools-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 480px) and (max-width: 768px) { .related-tools-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}
