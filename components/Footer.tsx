"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#fff", borderTop: "1px solid #dadce0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 32 }} className="grid-footer">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#003762,#002548)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M19 3H5C3.9 3 3 3.9 3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z" fill="white"/>
                </svg>
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#202124" }}>Calculadora Salário Líquido</span>
            </div>
            <p style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.6, maxWidth: 220 }}>
              Calculadoras trabalhistas gratuitas com tabelas oficiais da Receita Federal do Brasil, atualizadas para 2026.
            </p>
          </div>

          {/* Tools */}
          <div>
            <div className="g-label" style={{ marginBottom: 12 }}>Ferramentas</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { href: "/", label: "Calculadora Salário Líquido" },
                { href: "/calculadora-inss", label: "Calculadora INSS 2026" },
                { href: "/calculadora-irrf", label: "Calculadora IRRF 2026" },
                { href: "/calculadora-fgts", label: "Calculadora FGTS 2026" },
              ].map((link) => (
                <Link key={link.href} href={link.href} style={{ fontSize: 13, color: "#5f6368", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#003762")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#5f6368")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal basis */}
          <div>
            <div className="g-label" style={{ marginBottom: 12 }}>Base Legal</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                "Portaria MPS/MF Nº 13/2026",
                "Lei nº 15.270/2025",
                "Lei 8.036/90 (FGTS)",
                "LC 150/2015",
                "LGPD — Lei 13.709/2018",
              ].map((item) => (
                <span key={item} style={{ fontSize: 13, color: "#5f6368" }}>{item}</span>
              ))}
            </div>
          </div>

          {/* Data sources */}
          <div>
            <div className="g-label" style={{ marginBottom: 12 }}>Fontes Oficiais</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { label: "Receita Federal do Brasil", href: "https://www.gov.br/receitafederal/pt-br" },
                { label: "gov.br — Previdência", href: "https://www.gov.br/previdencia" },
                { label: "Caixa Econômica — FGTS", href: "https://www.caixa.gov.br" },
                { label: "Planalto — Legislação", href: "https://www.planalto.gov.br" },
              ].map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 13, color: "#003762", textDecoration: "none" }}>
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid #dadce0", marginTop: 32, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "#9aa0a6" }}>
            © 2026 Calculadora Salário Líquido · Calculadoras para fins informativos. Não substitui consultoria contábil profissional.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <span className="g-badge g-badge-green" style={{ fontSize: 11 }}>✓ Atualizado Jan 2026</span>
            <span className="g-badge g-badge-blue" style={{ fontSize: 11 }}>✓ 100% Gratuito</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-footer { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .grid-footer { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
