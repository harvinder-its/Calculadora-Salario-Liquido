export default function INSSTable() {
  const brackets = [
    { range: "Até R$ 1.621,00", rate: "7,5%", max: "Somente na parcela de até R$ 1.621.", color: "#e6eef6", text: "#003762" },
    { range: "R$ 1.621,01 – R$ 2.902,84", rate: "9%", max: "Apenas uma porção neste parêntese.", color: "#e6f4ea", text: "#003762" },
    { range: "R$ 2.902,85 – R$ 4.354,27", rate: "12%", max: "Apenas uma porção neste parêntese.", color: "#fef7e0", text: "#f29900" },
    { range: "R$ 4.354,28 – R$ 8.475,55", rate: "14%", max: "Apenas uma porção neste parêntese.", color: "#fce8e6", text: "#c5221f" },
  ];

  return (
    <div className="g-card" style={{ overflow: "hidden" }}>
<div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8f9fa" }}>
              {["Faixa salarial (R$/mês)", "Alíquota INSS", "Apenas nesta faixa."].map((h) => (
                <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: "1px solid #dadce0" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {brackets.map((row, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f3f4" }}>
                <td style={{ padding: "14px 24px", fontSize: 13, color: "#202124" }}>{row.range}</td>
                <td style={{ padding: "14px 24px" }}>
                  <span className="g-badge" style={{ background: row.color, color: row.text }}>{row.rate}</span>
                </td>
                <td style={{ padding: "14px 24px", fontSize: 13, color: "#5f6368" }}>{row.max}</td>
              </tr>
            ))}
            <tr style={{ background: "#f8f9fa", borderTop: "2px solid #dadce0" }}>
              <td style={{ padding: "14px 24px", fontSize: 13, fontWeight: 600, color: "#202124" }}>Acima de R$ 8.475,55</td>
              <td style={{ padding: "14px 24px" }}>
                <span className="g-badge" style={{ background: "#e6eef6", color: "#003762" }}>Sem INSS adicional.</span>
              </td>
              <td style={{ padding: "14px 24px", fontSize: 13, color: "#5f6368" }}>Teto atingido — contribuição limitada a aproximadamente R$ 1.017/mês.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ padding: "12px 24px", borderTop: "1px solid #dadce0", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="#5f6368" style={{ flexShrink: 0, marginTop: 1 }}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        <span style={{ fontSize: 12, color: "#5f6368", lineHeight: 1.5 }}>
          Fonte:{" "}
          <a
            href="https://www.gov.br/previdencia/pt-br/assuntos/rpps/destaques/publicada-a-portaria-interministerial-mps-mf-no-13-de-9-01-2026-que-dispoe-sobre-o-reajuste-dos-beneficios-pagos-pelo-inss-e-demais-valores"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#003762", textDecoration: "underline" }}
            title="Portaria Interministerial MPS/MF Nº 13/2026 — Tabela INSS 2026"
          >
            Portaria N<sup>o</sup>. 13/2026
          </a>
        </span>
      </div>
    </div>
  );
}
