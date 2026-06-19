"use client";
import { useState, useEffect } from "react";

const points = [
  { bold: "Cálculo 100% anônimo.", text: "" },
  { bold: "", text: "Processamento rápido e imediato em total conformidade com a LGPD (Lei Geral de Proteção de Dados, Lei 13.709/2018), sem a necessidade de você inserir suas informações pessoais." },
  { bold: "Com base em dados oficiais do Brasil, da Receita Federal do Brasil (RFB).", text: "" },
  { bold: "", text: "Taxas de imposto de renda (IRRF), faixas do INSS, e regras de dedução da folha de pagamento foram atualizadas para o ano fiscal corrente (1 de janeiro a 31 de dezembro de 2026)." },
];

export default function HeroTicker() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % points.length);
        setVisible(true);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const point = points[current];

  return (
    <div style={{ height: 120, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      {/* Animated point */}
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", transition: "opacity 0.4s ease, transform 0.4s ease", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(8px)", overflow: "hidden" }}>
        <span style={{ width: 20, height: 20, background: "#ffd166", borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", lineHeight: 1.7 }}>
          {point.bold}{point.text}
        </span>
      </div>

    </div>
  );
}
