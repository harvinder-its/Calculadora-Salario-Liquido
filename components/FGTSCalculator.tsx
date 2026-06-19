"use client";
import { useState } from "react";
import { formatCurrency } from "@/lib/salary-calculator";

type EmploymentType = "clt" | "apprentice" | "domestic";
type Situation = "monthly" | "termination" | "voluntary" | "mutual" | "thirteenth" | "anniversary";

const EMPLOYMENT_TYPES: { id: EmploymentType; label: string; rate: number; icon: React.ReactNode }[] = [
  { id: "clt", label: "CLT / Geral", rate: 0.08, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 0 0-6 0c0 .14.11.56.18 1H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"/></svg> },
  { id: "apprentice", label: "Jovem Aprendiz", rate: 0.02, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9z"/></svg> },
  { id: "domestic", label: "Empregada Doméstica", rate: 0.08, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg> },
];

const ANNIVERSARY_TABLE = [
  { limit: 500, rate: 0.5, fixed: 0 },
  { limit: 1000, rate: 0.4, fixed: 50 },
  { limit: 5000, rate: 0.3, fixed: 150 },
  { limit: 10000, rate: 0.2, fixed: 650 },
  { limit: 15000, rate: 0.15, fixed: 1150 },
  { limit: 20000, rate: 0.1, fixed: 1900 },
  { limit: Infinity, rate: 0.05, fixed: 2900 },
];

function calcAnniversary(balance: number): number {
  for (const tier of ANNIVERSARY_TABLE) {
    if (balance <= tier.limit) return balance * tier.rate + tier.fixed;
  }
  return 0;
}

const SITUATIONS: { id: Situation; label: string }[] = [
  { id: "monthly", label: "Depósito Mensal" },
  { id: "termination", label: "Demissão s/ Justa Causa" },
  { id: "voluntary", label: "Pedido de Demissão" },
  { id: "mutual", label: "Distrato / Rescisão Mútua" },
  { id: "thirteenth", label: "FGTS sobre 13º Salário" },
  { id: "anniversary", label: "Saque-Aniversário" },
];

interface Result {
  monthlyDeposit: number;
  daeContribution?: number;
  terminationPenalty?: number;
  mutualPenalty?: number;
  thirteenthFGTS?: number;
  accumulatedBalance?: number;
  anniversaryWithdrawal?: number;
  situation: Situation;
}

export default function FGTSCalculator() {
  const [employmentType, setEmploymentType] = useState<EmploymentType>("clt");
  const [gross, setGross] = useState(4000);
  const [additionalEarnings, setAdditionalEarnings] = useState(0);
  const [monthsWorked, setMonthsWorked] = useState(12);
  const [currentBalance, setCurrentBalance] = useState(0);
  const [situation, setSituation] = useState<Situation>("monthly");
  const [result, setResult] = useState<Result | null>(null);

  function calculate() {
    const typeData = EMPLOYMENT_TYPES.find((t) => t.id === employmentType)!;
    const totalRemuneration = gross + additionalEarnings;
    const monthlyDeposit = totalRemuneration * typeData.rate;
    const accumulated = currentBalance > 0 ? currentBalance : monthlyDeposit * monthsWorked;
    const res: Result = { monthlyDeposit, situation };

    if (employmentType === "domestic") res.daeContribution = totalRemuneration * 0.032;
    if (situation === "termination") { res.terminationPenalty = accumulated * 0.4; res.accumulatedBalance = accumulated; }
    else if (situation === "mutual") { res.mutualPenalty = accumulated * 0.2; res.accumulatedBalance = accumulated; }
    else if (situation === "thirteenth") res.thirteenthFGTS = gross * typeData.rate;
    else if (situation === "anniversary") { res.anniversaryWithdrawal = calcAnniversary(accumulated); res.accumulatedBalance = accumulated; }

    setResult(res);
  }

  const needsBalance = situation === "termination" || situation === "mutual" || situation === "anniversary";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Employment type */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 1</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Tipo de Emprego</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {EMPLOYMENT_TYPES.map((t) => (
            <button key={t.id} onClick={() => { setEmploymentType(t.id); setResult(null); }}
              className={`profile-btn ${employmentType === t.id ? "active" : ""}`}
              style={{ gap: 8 }}>
              <span style={{ color: employmentType === t.id ? "#003762" : "#5f6368" }}>{t.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#202124" }}>{t.label}</span>
              <span style={{ fontSize: 11, color: "#9aa0a6" }}>{(t.rate * 100).toFixed(0)}% FGTS</span>
            </button>
          ))}
        </div>
      </div>

      {/* Situation */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 2</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Situação</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }} className="situation-grid">
          {SITUATIONS.map((s) => (
            <button key={s.id} onClick={() => { setSituation(s.id); setResult(null); }}
              className={`g-chip ${situation === s.id ? "active" : ""}`}
              style={{ height: "auto", padding: "10px 14px", borderRadius: 50, justifyContent: "center", fontSize: 12 }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="g-card" style={{ padding: 24 }}>
        <div className="section-overline">Passo 3</div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#202124", marginBottom: 16 }}>Dados Salariais</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="inputs-grid">
          <div>
            <label className="g-label">Salário Bruto Base</label>
            <div className="g-input-prefix">
              <span className="prefix">R$</span>
              <input type="number" className="g-input" value={gross}
                onChange={(e) => { setGross(parseFloat(e.target.value) || 0); setResult(null); }}
                min="0" step="100" />
            </div>
          </div>
          <div>
            <label className="g-label">Ganhos Adicionais (horas extras, comissões)</label>
            <div className="g-input-prefix">
              <span className="prefix">R$</span>
              <input type="number" className="g-input" value={additionalEarnings}
                onChange={(e) => { setAdditionalEarnings(parseFloat(e.target.value) || 0); setResult(null); }}
                min="0" step="100" />
            </div>
          </div>
          <div>
            <label className="g-label">Meses Trabalhados</label>
            <input type="number" className="g-input" value={monthsWorked}
              onChange={(e) => { setMonthsWorked(parseInt(e.target.value) || 0); setResult(null); }}
              min="0" />
          </div>
          {needsBalance && (
            <div>
              <label className="g-label">Saldo FGTS atual <span style={{ fontWeight: 400, color: "#9aa0a6" }}>(opcional)</span></label>
              <div className="g-input-prefix">
                <span className="prefix">R$</span>
                <input type="number" className="g-input" value={currentBalance}
                  onChange={(e) => { setCurrentBalance(parseFloat(e.target.value) || 0); setResult(null); }}
                  min="0" step="100" />
              </div>
              <p style={{ fontSize: 12, color: "#5f6368", marginTop: 6 }}>
                Consulte no{" "}
                <a href="https://www.caixa.gov.br/beneficios-trabalhador/fgts/Paginas/default.aspx"
                  target="_blank" rel="noopener noreferrer" style={{ color: "#003762" }}>
                  app FGTS Caixa
                </a>{" "}→ toque em &ldquo;Extrato&rdquo;.
              </p>
            </div>
          )}
        </div>

        <button onClick={calculate} className="g-btn-primary" style={{ marginTop: 20, width: "100%", height: 48 }}>
          Calcular FGTS
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="g-card" style={{ padding: 24, borderTop: "3px solid #003762" }}>
          <div className="section-overline">Resultado</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }} className="result-stats-grid">
            <div style={{ background: "#e6f4ea", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
              <div className="g-label" style={{ marginBottom: 6 }}>Depósito Mensal FGTS</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#003762" }}>{formatCurrency(result.monthlyDeposit)}</div>
              <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>depositado pelo empregador</div>
            </div>

            {result.daeContribution !== undefined && (
              <div style={{ background: "#e6eef6", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>Contribuição DAE (3,2%)</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#003762" }}>{formatCurrency(result.daeContribution)}</div>
                <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>indenização doméstica</div>
              </div>
            )}

            {result.terminationPenalty !== undefined && (
              <div style={{ background: "#fce8e6", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>Multa Rescisória (40%)</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#c5221f" }}>{formatCurrency(result.terminationPenalty)}</div>
                <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>sobre saldo de {formatCurrency(result.accumulatedBalance!)}</div>
              </div>
            )}

            {result.mutualPenalty !== undefined && (
              <div style={{ background: "#fef7e0", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>Multa por Distrato (20%)</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#f29900" }}>{formatCurrency(result.mutualPenalty)}</div>
                <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>rescisão mútua (Art. 18, §1)</div>
              </div>
            )}

            {result.thirteenthFGTS !== undefined && (
              <div style={{ background: "#e6f4ea", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>FGTS sobre 13º Salário</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#003762" }}>{formatCurrency(result.thirteenthFGTS)}</div>
                <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>depositado pelo empregador</div>
              </div>
            )}

            {result.anniversaryWithdrawal !== undefined && (
              <div style={{ background: "#ede7f6", borderRadius: 10, padding: "16px 20px", textAlign: "center" }}>
                <div className="g-label" style={{ marginBottom: 6 }}>Saque-Aniversário</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "#003762" }}>{formatCurrency(result.anniversaryWithdrawal)}</div>
                <div style={{ fontSize: 12, color: "#5f6368", marginTop: 4 }}>tabela progressiva Res. 903/2019</div>
              </div>
            )}

            {situation === "voluntary" && (
              <div style={{ gridColumn: "1 / -1", background: "#f8f9fa", borderRadius: 10, padding: "16px 20px" }}>
                <p style={{ fontWeight: 600, color: "#202124", fontSize: 14, marginBottom: 6 }}>Pedido de Demissão</p>
                <p style={{ fontSize: 13, color: "#5f6368", lineHeight: 1.5 }}>
                  Em caso de demissão voluntária, o trabalhador <strong>não tem direito</strong> à multa de 40% nem ao saque do saldo do FGTS — exceto na modalidade Saque-Aniversário, se optante.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .situation-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .inputs-grid { grid-template-columns: 1fr !important; }
          .result-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
