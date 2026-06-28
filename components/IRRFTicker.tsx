"use client";
import { useState, useEffect } from "react";

const points = [
  { text: "Atualizado pela Lei nº 15.270/2025, em vigor a partir de 1 de janeiro de 2026" },
  { text: "Utiliza a tabela progressiva oficial da Receita Federal de 2026" },
  { text: "Inclui as novas regras de isenção de R$ 5.000 e redução de R$ 5.001 a R$ 7.350" },
  { text: "Gratuito. Sem cadastro. Sem necessidade de inscrição." },
  { text: "Exporte seus resultados do IRRF como um relatório PDF profissional." },
  { text: "Compartilhe cálculos com segurança via Gmail ou WhatsApp." },
];

export default function IRRFTicker() {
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

  return (
    <div style={{ height: 48, display: "flex", alignItems: "flex-start" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", transition: "opacity 0.4s ease, transform 0.4s ease", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(8px)" }}>
        <span style={{ width: 20, height: 20, background: "#ffd166", borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 2 }}>
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#003762" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.9)", lineHeight: 1.7 }}>
          {points[current].text}
        </span>
      </div>
    </div>
  );
}
