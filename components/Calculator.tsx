"use client";

import { useState } from "react";
import {
  calculate,
  formatCurrency,
  formatPercent,
  type CalculatorInput,
  type CalculatorResult,
} from "@/lib/salary-calculator";

const WORKER_TYPES = [
  {
    id: "clt" as const,
    label: "Empregado CLT",
    sub: "Salário fixo, FGTS, 13º",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 6h-2.18c.07-.44.18-.86.18-1a3 3 0 0 0-6 0c0 .14.11.56.18 1H10a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-7-1a1 1 0 1 1 2 0c0 .28-.59 1-.59 1h-.82S13 5.28 13 5zm4 12H11v-2h6v2zm0-4H11v-2h6v2zm0-4h-6V7h6v2z"/>
      </svg>
    ),
  },
  {
    id: "self-employed" as const,
    label: "Autônomo / PJ",
    sub: "Carnê-leão, INSS 20%",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    ),
  },
  {
    id: "freelancer" as const,
    label: "Freelancer",
    sub: "Por nota fiscal, retenção",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.89 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4v-2z"/>
      </svg>
    ),
  },
  {
    id: "part-time" as const,
    label: "Tempo Parcial",
    sub: "Proporcional por dias",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
      </svg>
    ),
  },
];

export default function Calculator() {
  const [input, setInput] = useState<CalculatorInput>({
    grossSalary: 5000,
    workerType: "clt",
    dependents: 0,
    hasTransportVoucher: false,
    hasHealthPlan: false,
    healthPlanValue: 0,
    hasMealAllowance: false,
    mealAllowanceValue: 0,
    daysWorked: 30,
    totalDaysInMonth: 30,
  });
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [activeTab, setActiveTab] = useState<"monthly" | "annual">("monthly");

  function handleCalculate() {
    setResult(calculate(input));
  }

  function update(field: keyof CalculatorInput, value: unknown) {
    setInput((prev) => ({ ...prev, [field]: value }));
    setResult(null);
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0 }}>
      <div className="g-card" style={{ overflow: "hidden" }}>
        {/* Step 1 — Profile */}
        <div style={{ padding: "24px 28px", borderBottom: "1px solid #dadce0" }}>
          <div className="section-overline">Passo 1 — Perfil profissional</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }} className="profile-grid">
            {WORKER_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => update("workerType", type.id)}
                className={`profile-btn ${input.workerType === type.id ? "active" : ""}`}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: "#202124", marginBottom: 2 }}>{type.label}</div>
                <div style={{ fontSize: 11, color: "#5f6368" }}>{type.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 — Inputs */}
        <div style={{ padding: "24px 28px", borderBottom: "1px solid #dadce0" }}>
          <div className="section-overline">Passo 2 — Dados salariais</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="inputs-grid">
            {/* Gross salary */}
            <div>
              <label className="g-label">
                {input.workerType === "part-time" ? "Salário base (R$/mês)" : "Salário bruto (R$/mês)"}
              </label>
              {input.workerType === "part-time" ? (
                <>
                  <div className="g-input-prefix">
                    <span className="prefix">R$</span>
                    <input type="number" value={input.grossSalary} min={0} step={100}
                      onChange={(e) => update("grossSalary", parseFloat(e.target.value) || 0)}
                      className="g-input" />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                    <div>
                      <label className="g-label">Dias trabalhados</label>
                      <input type="number" value={input.daysWorked} min={1} max={31}
                        onChange={(e) => update("daysWorked", parseInt(e.target.value) || 0)}
                        className="g-input" style={{ width: "100%" }} />
                    </div>
                    <div>
                      <label className="g-label">Dias no mês</label>
                      <input type="number" value={input.totalDaysInMonth} min={28} max={31}
                        onChange={(e) => update("totalDaysInMonth", parseInt(e.target.value) || 30)}
                        className="g-input" style={{ width: "100%" }} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="g-input-prefix">
                  <span className="prefix">R$</span>
                  <input type="number" value={input.grossSalary} min={0} step={100}
                    onChange={(e) => update("grossSalary", parseFloat(e.target.value) || 0)}
                    className="g-input" />
                </div>
              )}
            </div>

            {/* Dependents */}
            <div>
              <label className="g-label">Dependentes (reduz IRRF)</label>
              <select value={input.dependents}
                onChange={(e) => update("dependents", parseInt(e.target.value))}
                className="g-select">
                {[0,1,2,3,4,5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "dependente" : "dependentes"}{n > 0 ? ` (−R$ ${(n * 189.59).toFixed(2)})` : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional deductions */}
          <div style={{ marginTop: 20 }}>
            <div className="g-label" style={{ marginBottom: 12 }}>Deduções opcionais</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <input type="checkbox" checked={input.hasTransportVoucher}
                  onChange={(e) => update("hasTransportVoucher", e.target.checked)}
                  className="g-checkbox" />
                <span style={{ fontSize: 13, color: "#202124" }}>Vale-Transporte <span style={{ color: "#5f6368" }}>(6% do salário bruto)</span></span>
              </label>

              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                  <input type="checkbox" checked={input.hasHealthPlan}
                    onChange={(e) => update("hasHealthPlan", e.target.checked)}
                    className="g-checkbox" />
                  <span style={{ fontSize: 13, color: "#202124" }}>Plano de Saúde</span>
                </label>
                {input.hasHealthPlan && (
                  <div className="g-input-prefix" style={{ width: 150 }}>
                    <span className="prefix" style={{ fontSize: 13 }}>R$</span>
                    <input type="number" value={input.healthPlanValue} min={0}
                      onChange={(e) => update("healthPlanValue", parseFloat(e.target.value) || 0)}
                      className="g-input" style={{ height: 38 }} />
                  </div>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                  <input type="checkbox" checked={input.hasMealAllowance}
                    onChange={(e) => update("hasMealAllowance", e.target.checked)}
                    className="g-checkbox" />
                  <span style={{ fontSize: 13, color: "#202124" }}>Vale-Alimentação</span>
                </label>
                {input.hasMealAllowance && (
                  <div className="g-input-prefix" style={{ width: 150 }}>
                    <span className="prefix" style={{ fontSize: 13 }}>R$</span>
                    <input type="number" value={input.mealAllowanceValue} min={0}
                      onChange={(e) => update("mealAllowanceValue", parseFloat(e.target.value) || 0)}
                      className="g-input" style={{ height: 38 }} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: "20px 28px", background: "#f8f9fa", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <p style={{ fontSize: 12, color: "#5f6368", margin: 0 }}>
            Cálculo 100% anônimo · Nenhum dado pessoal armazenado · Conformidade LGPD
          </p>
          <button onClick={handleCalculate} className="g-btn-primary" style={{ width: "auto", minWidth: 220 }}>
            Calcule meu Salário Líquido
          </button>
        </div>

        {/* Results */}
        {result && <Results result={result} workerType={input.workerType} activeTab={activeTab} onTabChange={setActiveTab} />}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .profile-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .inputs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Results({ result, workerType, activeTab, onTabChange }: {
  result: CalculatorResult;
  workerType: string;
  activeTab: "monthly" | "annual";
  onTabChange: (t: "monthly" | "annual") => void;
}) {
  return (
    <div style={{ borderTop: "1px solid #dadce0" }}>
      {/* Tab bar */}
      <div style={{ padding: "0 28px", background: "#f8f9fa", borderBottom: "1px solid #dadce0", display: "flex", alignItems: "center", gap: 4 }}>
        {[
          { id: "monthly" as const, label: "Mensal" },
          { id: "annual" as const, label: "Anual" },
        ].map((tab) => (
          <button key={tab.id} onClick={() => onTabChange(tab.id)}
            style={{
              padding: "12px 16px",
              fontSize: 13,
              fontWeight: 500,
              color: activeTab === tab.id ? "#003762" : "#5f6368",
              background: "transparent",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid #003762" : "2px solid transparent",
              cursor: "pointer",
              transition: "all 0.15s",
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 28px" }}>
        {activeTab === "monthly" ? (
          <MonthlyResult result={result} workerType={workerType} />
        ) : (
          <AnnualResult result={result} />
        )}
      </div>
    </div>
  );
}

function MonthlyResult({ result, workerType }: { result: CalculatorResult; workerType: string }) {
  const rows = [
    { label: "Salário Bruto", value: formatCurrency(result.grossSalary), type: "neutral" },
    ...(result.proportionalGross ? [{ label: "Salário Proporcional", value: formatCurrency(result.proportionalGross), type: "info" }] : []),
    { label: "INSS", sublabel: `${result.inssBrackets.map(b => `${(b.rate*100).toFixed(1)}%`).join(" + ")} progressivo`, value: `−${formatCurrency(result.inssContribution)}`, type: "deduction" },
    { label: "IRRF", sublabel: result.irrfContribution === 0 ? "Isento (Lei 15.270/2025)" : `Base: ${formatCurrency(result.irrfBase)} · ${formatPercent(result.irrfAliquot * 100)}`, value: result.irrfContribution === 0 ? "Isento" : `−${formatCurrency(result.irrfContribution)}`, type: result.irrfContribution === 0 ? "exempt" : "deduction" },
    ...(result.transportVoucherDeduction > 0 ? [{ label: "Vale-Transporte (6%)", value: `−${formatCurrency(result.transportVoucherDeduction)}`, type: "deduction" }] : []),
    ...(result.healthPlanDeduction > 0 ? [{ label: "Plano de Saúde", value: `−${formatCurrency(result.healthPlanDeduction)}`, type: "deduction" }] : []),
    ...(result.mealAllowanceDeduction > 0 ? [{ label: "Vale-Alimentação", value: `−${formatCurrency(result.mealAllowanceDeduction)}`, type: "deduction" }] : []),
    ...(workerType === "clt" ? [{ label: "FGTS", sublabel: "8% — depositado pelo empregador", value: `+${formatCurrency(result.fgtsProvision)}`, type: "positive" }] : []),
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }} className="result-layout">
      {/* Breakdown table */}
      <div>
        <div className="g-label" style={{ marginBottom: 16 }}>Detalhamento do contracheque</div>
        {rows.map((row, i) => (
          <div key={i} className="result-row">
            <div>
              <div style={{ fontSize: 13, color: "#202124" }}>{row.label}</div>
              {row.sublabel && <div style={{ fontSize: 11, color: "#5f6368", marginTop: 1 }}>{row.sublabel}</div>}
            </div>
            <div style={{
              fontSize: 13,
              fontWeight: 600,
              color: row.type === "deduction" ? "#c5221f"
                : row.type === "positive" ? "#003762"
                : row.type === "exempt" ? "#003762"
                : row.type === "info" ? "#f29900"
                : "#202124",
            }}>
              {row.value}
            </div>
          </div>
        ))}
      </div>

      {/* Net salary card */}
      <div>
        <div style={{ background: "#003762", borderRadius: 12, padding: "28px 24px", color: "#fff", marginBottom: 16 }}>
          <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 8, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Salário Líquido</div>
          <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>{formatCurrency(result.netSalary)}</div>
          <div style={{ fontSize: 12, opacity: 0.75 }}>por mês</div>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.25)", fontSize: 12 }}>
            Taxa efetiva: <strong>{formatPercent(result.effectiveTaxRate)}</strong>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Total Deduções", value: formatCurrency(result.totalDeductions), color: "#c5221f", bg: "#fce8e6" },
            { label: "INSS", value: formatCurrency(result.inssContribution), color: "#f29900", bg: "#fef7e0" },
            { label: "IRRF", value: result.irrfContribution === 0 ? "Isento" : formatCurrency(result.irrfContribution), color: "#003762", bg: "#e6f4ea" },
            ...(workerType === "clt" ? [{ label: "FGTS (empregador)", value: formatCurrency(result.fgtsProvision), color: "#003762", bg: "#e6eef6" }] : [{ label: "Após INSS", value: formatCurrency(result.grossSalary - result.inssContribution), color: "#003762", bg: "#e6eef6" }]),
          ].map((stat) => (
            <div key={stat.label} className="g-stat" style={{ padding: "14px 16px", background: stat.bg, border: "none" }}>
              <div style={{ fontSize: 11, color: "#5f6368", marginBottom: 4 }}>{stat.label}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: stat.color }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .result-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function AnnualResult({ result }: { result: CalculatorResult }) {
  return (
    <div>
      <div style={{ background: "#003762", borderRadius: 12, padding: "28px 24px", color: "#fff", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 8, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Rendimento Anual Líquido</div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.02em" }}>{formatCurrency(result.annualNet)}</div>
          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>Inclui 13º salário · 13 meses</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, minWidth: 260 }}>
          {[
            { label: "Bruto Anual", value: formatCurrency(result.annualGross), color: "#fff" },
            { label: "Líquido/Mês", value: formatCurrency(result.netSalary), color: "#fff" },
          ].map((stat) => (
            <div key={stat.label} style={{ padding: "14px 16px", background: "rgba(255,255,255,0.15)", borderRadius: 8 }}>
              <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4 }}>{stat.label}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: stat.color }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }} className="annual-grid">
        {[
          { label: "INSS Anual", value: formatCurrency(result.inssContribution * 12), color: "#f29900", bg: "#fef7e0" },
          { label: "IRRF Anual", value: result.irrfContribution === 0 ? "Isento" : formatCurrency(result.irrfContribution * 12), color: "#003762", bg: "#e6f4ea" },
          { label: "13º Salário Líquido", value: formatCurrency(result.thirteenthSalary), color: "#003762", bg: "#e6eef6" },
          { label: "Total Descontos/Ano", value: formatCurrency(result.totalDeductions * 12), color: "#c5221f", bg: "#fce8e6" },
        ].map((stat) => (
          <div key={stat.label} className="g-stat" style={{ background: stat.bg, border: "none", textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "#5f6368", marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .annual-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
