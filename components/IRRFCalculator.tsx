"use client";
import { useState } from "react";
import { calculateINSS, calculateIRRF, formatCurrency, formatPercent } from "@/lib/salary-calculator";

type Mode = "clt" | "pj" | "freelancer";

const MODES: { id: Mode; label: string; desc: string; icon: React.ReactNode }[] = [
  { id: "clt", label: "Funcionário CLT", desc: "Retenção pelo empregador", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 0 0-6 0c0 .14.11.56.18 1H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"/></svg> },
  { id: "pj", label: "Proprietário / PJ", desc: "Pró-labore ou distribuição", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg> },
  { id: "freelancer", label: "Freelancer / Autônomo", desc: "RPA ou carnê-leão", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3z"/></svg> },
];

interface Result {
  gross: number;
  inss: number;
  irrfBase: number;
  irrf: number;
  dependentDeduction: number;
  effectiveRate: number;
  netSalary: number;
  isExempt: boolean;
  aliquot: number;
}

export default function IRRFCalculator() {
  const [mode, setMode] = useState<Mode>("clt");
  const [gross, setGross] = useState(6000);
  const [dependents, setDependents] = useState(0);
  const [includeINSS, setIncludeINSS] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  function calculate() {
    const inss = includeINSS ? calculateINSS(gross).total : 0;
    const { tax: irrf, aliquot, base: irrfBase } = calculateIRRF(gross, inss, dependents, 0);
    const dependentDeduction = dependents * 189.59;
    const effectiveRate = gross > 0 ? (irrf / gross) * 100 : 0;
    const netSalary = gross - inss - irrf;
    const isExempt = gross <= 5000;
    setResult({ gross, inss, irrfBase, irrf, dependentDeduction, effectiveRate, netSalary, isExempt, aliquot });
  }

  const rows = result ? [
    { label: "Renda Bruta", value: formatCurrency(result.gross), color: "#202124" },
    ...(result.inss > 0 ? [{ label: "(-) INSS", value: `−${formatCurrency(result.inss)}`, color: "#c5221f" }] : []),
    ...(result.dependentDeduction > 0 ? [{ label: `(-) Dependentes (${dependents}× R$ 189,59)`, value: `−${formatCurrency(result.dependentDeduction)}`, color: "#c5221f" }] : []),
    { label: "Base de Cálculo IRRF", value: formatCurrency(result.irrfBase), color: "#003762" },
    { label: "Alíquota aplicada", value: result.isExempt ? "Isento (Lei 15.270/2025)" : formatPercent(result.aliquot * 100), color: result.isExempt ? "#003762" : "#5f6368" },
    { label: "IRRF Retido", value: result.isExempt ? "R$ 0,00" : `−${formatCurrency(result.irrf)}`, color: result.isExempt ? "#003762" : "#c5221f" },
  ] : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Mode */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 1</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Modo de Cálculo</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }} className="mode-grid">
          {MODES.map((m) => (
            <button key={m.id} onClick={() => { setMode(m.id); setResult(null); }}
              className={`profile-btn ${mode === m.id ? "active" : ""}`}
              style={{ gap: 8 }}>
              <span style={{ color: mode === m.id ? "#003762" : "#5f6368" }}>{m.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#202124" }}>{m.label}</span>
              <span style={{ fontSize: 11, color: "#9aa0a6" }}>{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 2</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Dados</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="inputs-grid">
          <div>
            <label className="g-label">{mode === "freelancer" ? "Valor do RPA / Nota Fiscal" : "Renda Bruta"}</label>
            <div className="g-input-prefix">
              <span className="prefix">R$</span>
              <input type="number" className="g-input" value={gross}
                onChange={(e) => { setGross(parseFloat(e.target.value) || 0); setResult(null); }}
                min="0" step="100" />
            </div>
          </div>
          <div>
            <label className="g-label">Dependentes</label>
            <select className="g-select" value={dependents}
              onChange={(e) => { setDependents(parseInt(e.target.value)); setResult(null); }}>
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n} dependente{n !== 1 ? "s" : ""} (−{formatCurrency(n * 189.59)}/mês)</option>
              ))}
            </select>
          </div>
        </div>

        {mode === "clt" && (
          <label style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16, cursor: "pointer", fontSize: 13, color: "#5f6368" }}>
            <input type="checkbox" className="g-checkbox" checked={includeINSS}
              onChange={(e) => { setIncludeINSS(e.target.checked); setResult(null); }} />
            Deduzir INSS antes do IRRF (recomendado para CLT)
          </label>
        )}

        <button onClick={calculate} className="g-btn-primary" style={{ marginTop: 20, width: "100%", height: 48 }}>
          Calcular IRRF
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="g-card" style={{ padding: 24, borderTop: `3px solid ${result.isExempt ? "#003762" : "#003762"}` }}>
          <div className="section-overline">Resultado</div>

          {result.isExempt && (
            <div style={{ background: "#e6f4ea", border: "1px solid #003762", borderRadius: 10, padding: "14px 18px", display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 20 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#003762" style={{ flexShrink: 0 }}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              <div>
                <p style={{ fontWeight: 600, color: "#003762", fontSize: 14 }}>Isento do Imposto de Renda em 2026</p>
                <p style={{ fontSize: 12, color: "#003762", opacity: 0.8, marginTop: 4 }}>
                  Salários até R$ 5.000/mês são totalmente isentos do IRRF conforme Lei nº 15.270/2025.
                </p>
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }} className="result-stats-grid">
            {[
              { label: "Renda Bruta", value: formatCurrency(result.gross), bg: "#f8f9fa", color: "#202124" },
              ...(result.inss > 0 ? [{ label: "(-) INSS", value: `−${formatCurrency(result.inss)}`, bg: "#fce8e6", color: "#c5221f" }] : []),
              { label: "IRRF Retido", value: result.isExempt ? "R$ 0,00" : `−${formatCurrency(result.irrf)}`, bg: result.isExempt ? "#e6f4ea" : "#fce8e6", color: result.isExempt ? "#003762" : "#c5221f" },
              { label: "Salário Líquido", value: formatCurrency(result.netSalary), bg: "#e6eef6", color: "#003762" },
            ].map((s, i) => (
              <div key={i} style={{ background: s.bg, borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid #dadce0", borderRadius: 10, overflow: "hidden" }}>
            <div style={{ background: "#f8f9fa", padding: "10px 16px", fontSize: 12, fontWeight: 600, color: "#5f6368", textTransform: "uppercase", letterSpacing: "0.06em" }}>Memória de Cálculo</div>
            {rows.map((row, i) => (
              <div key={i} className="result-row" style={{ padding: "10px 16px" }}>
                <span style={{ color: "#5f6368", fontSize: 13 }}>{row.label}</span>
                <span style={{ fontWeight: 600, color: row.color, fontSize: 13 }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .mode-grid { grid-template-columns: 1fr !important; }
          .inputs-grid { grid-template-columns: 1fr !important; }
          .result-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
