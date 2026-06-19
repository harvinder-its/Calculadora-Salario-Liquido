"use client";
import { useState } from "react";
import { calculateINSS, formatCurrency, formatPercent } from "@/lib/salary-calculator";

type WorkerType = "clt" | "domestic" | "autonomo" | "mei" | "pro-labore";

const WORKER_TYPES: { id: WorkerType; label: string; rates: string; icon: React.ReactNode }[] = [
  { id: "clt", label: "CLT / Empregado", rates: "7,5%–14% progressivo", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 0 0-6 0c0 .14.11.56.18 1H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-7-1a1 1 0 1 1 2 0c0 .28-.59 1-.59 1h-.82S13 5.28 13 5zm4 12H11v-2h6v2zm0-4H11v-2h6v2zm0-4h-6V7h6v2z"/></svg> },
  { id: "domestic", label: "Empregada Doméstica", rates: "7,5%–14% progressivo", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg> },
  { id: "autonomo", label: "Autônomo / Individual", rates: "20% ou 11%", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg> },
  { id: "mei", label: "MEI", rates: "5% fixo — DAS", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg> },
  { id: "pro-labore", label: "Sócio / Pró-Labore", rates: "11% fixo", icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg> },
];

const MEI_FIXED = 81.05;
const MIN_WAGE = 1518;

interface Result {
  gross: number;
  inss: number;
  effectiveRate: number;
  brackets: { rate: number; base: number; contribution: number }[];
  plan?: string;
}

export default function INSSCalculator() {
  const [workerType, setWorkerType] = useState<WorkerType>("clt");
  const [gross, setGross] = useState(4500);
  const [autonomoPlan, setAutonomoPlan] = useState<"20" | "11">("20");
  const [result, setResult] = useState<Result | null>(null);

  function calculate() {
    let inss = 0;
    let brackets: { rate: number; base: number; contribution: number }[] = [];
    let plan = "";

    if (workerType === "clt" || workerType === "domestic") {
      const r = calculateINSS(gross);
      inss = r.total;
      brackets = r.brackets;
    } else if (workerType === "autonomo") {
      const rate = parseFloat(autonomoPlan) / 100;
      inss = gross * rate;
      brackets = [{ rate, base: gross, contribution: inss }];
      plan = `Plano ${autonomoPlan}%`;
    } else if (workerType === "mei") {
      inss = MEI_FIXED;
      brackets = [{ rate: 0.05, base: MIN_WAGE, contribution: MEI_FIXED }];
      plan = "DAS Fixo";
    } else if (workerType === "pro-labore") {
      inss = gross * 0.11;
      brackets = [{ rate: 0.11, base: gross, contribution: inss }];
      plan = "11% sobre pró-labore";
    }

    const effectiveRate = gross > 0 ? (inss / gross) * 100 : 0;
    setResult({ gross, inss, effectiveRate, brackets, plan });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Worker type */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 1</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Tipo de Contribuinte</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }} className="worker-type-grid">
          {WORKER_TYPES.map((t) => (
            <button key={t.id} onClick={() => { setWorkerType(t.id); setResult(null); }}
              className={`profile-btn ${workerType === t.id ? "active" : ""}`}
              style={{ gap: 8 }}>
              <span style={{ color: workerType === t.id ? "#003762" : "#5f6368" }}>{t.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#202124", lineHeight: 1.3 }}>{t.label}</span>
              <span style={{ fontSize: 11, color: "#9aa0a6" }}>{t.rates}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 2</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Remuneração</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="inputs-grid">
          <div>
            <label className="g-label">{workerType === "mei" ? "Base MEI (salário mínimo)" : "Salário / Remuneração Bruta"}</label>
            {workerType === "mei" ? (
              <div style={{ height: 48, padding: "0 16px", background: "#f8f9fa", border: "1px solid #dadce0", borderRadius: 8, display: "flex", alignItems: "center", fontSize: 14, color: "#5f6368" }}>
                R$ {MIN_WAGE.toFixed(2)} — fixo para MEI
              </div>
            ) : (
              <div className="g-input-prefix">
                <span className="prefix">R$</span>
                <input type="number" className="g-input" value={gross}
                  onChange={(e) => { setGross(parseFloat(e.target.value) || 0); setResult(null); }}
                  min="0" step="100" />
              </div>
            )}
          </div>

          {workerType === "autonomo" && (
            <div>
              <label className="g-label">Plano de Contribuição</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {(["20", "11"] as const).map((plan) => (
                  <button key={plan} onClick={() => { setAutonomoPlan(plan); setResult(null); }}
                    className={`profile-btn ${autonomoPlan === plan ? "active" : ""}`}
                    style={{ alignItems: "center", gap: 4 }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: "#202124" }}>{plan}%</span>
                    <span style={{ fontSize: 11, color: "#5f6368" }}>{plan === "20" ? "Normal" : "Simplificado"}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button onClick={calculate} className="g-btn-primary" style={{ marginTop: 20, width: "100%", height: 48 }}>
          Calcular Desconto INSS
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="g-card" style={{ padding: 24, borderTop: "3px solid #003762" }}>
          <div className="section-overline">Resultado</div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }} className="result-stats-grid">
            <div style={{ background: "#fce8e6", borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
              <div className="g-label" style={{ marginBottom: 6 }}>Desconto INSS</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#c5221f" }}>{formatCurrency(result.inss)}</div>
            </div>
            <div style={{ background: "#e6f4ea", borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
              <div className="g-label" style={{ marginBottom: 6 }}>Taxa Efetiva</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#003762" }}>{formatPercent(result.effectiveRate)}</div>
            </div>
            <div style={{ background: "#e6eef6", borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
              <div className="g-label" style={{ marginBottom: 6 }}>Após INSS</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#003762" }}>{formatCurrency(result.gross - result.inss)}</div>
            </div>
          </div>

          {result.brackets.length > 1 && (
            <div>
              <div className="g-label" style={{ marginBottom: 12 }}>Detalhamento por Faixa</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {result.brackets.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ height: 6, borderRadius: 3, background: "#003762", opacity: 0.3 + (i + 1) * 0.15, width: `${Math.max((b.contribution / result.inss) * 180, 8)}px`, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: "#5f6368" }}>
                      {formatPercent(b.rate * 100)} sobre {formatCurrency(b.base)} = <strong style={{ color: "#202124" }}>{formatCurrency(b.contribution)}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.plan && (
            <p style={{ marginTop: 16, fontSize: 12, color: "#5f6368" }}>Plano aplicado: <strong>{result.plan}</strong></p>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .worker-type-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .inputs-grid { grid-template-columns: 1fr !important; }
          .result-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
