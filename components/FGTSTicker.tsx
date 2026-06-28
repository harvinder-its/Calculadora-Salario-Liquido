"use client";
import { useState, useEffect } from "react";

const points = [
  { text: "Não é necessário fazer login. Nenhum dado pessoal armazenado." },
  { text: "Com base na Lei 8.036/90 — atualizado em fevereiro de 2026." },
  { text: "Utilizado por trabalhadores da CLT, equipes de RH e advogados trabalhistas." },
  { text: "Calcule depósitos, rescisão, saque-aniversário e 13º — tudo em um só lugar." },
  { text: "Gratuito. Sem cadastro. Resultado instantâneo." },
];

export default function FGTSTicker() {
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
