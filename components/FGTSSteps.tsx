"use client";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    label: "Passo 1",
    title: "Seu tipo de emprego",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="3"/>
        <circle cx="8" cy="12" r="2"/>
        <path d="M13 10h4M13 14h3"/>
      </svg>
    ),
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { label: "CLT / Geral", badge: "8%", desc: "Empregado com carteira assinada" },
          { label: "Jovem Aprendiz", badge: "2%", desc: "Contrato de aprendizagem" },
          { label: "Empregado Doméstico", badge: "8% + 3,2% DAE", desc: "FGTS + indenização DAE pelo empregador" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "16px 20px" }}>
            <span style={{ background: "#ffd166", color: "#003762", fontWeight: 800, fontSize: 12, padding: "4px 14px", borderRadius: 50, flexShrink: 0, whiteSpace: "nowrap" }}>{item.badge}</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>{item.label}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 3 }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "02",
    label: "Passo 2",
    title: "Detalhes do seu salário",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="9" y1="13" x2="15" y2="13"/>
        <line x1="9" y1="17" x2="12" y2="17"/>
      </svg>
    ),
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Salário bruto mensal", tag: "Obrigatório", svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
            { label: "Horas extras, comissões, adicionais", tag: "Opcional", svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
            { label: "Meses trabalhados no emprego atual", tag: "Para estimativas", svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
          ].map((f) => (
            <div key={f.label} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "16px 18px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 34, height: 34, background: "#ffd166", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{f.svg}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", lineHeight: 1.4 }}>{f.label}</div>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#ffd166", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>{f.tag}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "rgba(255,209,102,0.08)", border: "1px solid rgba(255,209,102,0.2)", borderRadius: 14, padding: "14px 18px", display: "flex", gap: 12 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, margin: 0 }}>O FGTS incide sobre a <strong style={{ color: "#ffd166" }}>remuneração bruta total</strong>, não apenas o salário-base. Horas extras contam — seu empregador pode estar depositando menos do que o devido.</p>
        </div>
      </div>
    ),
  },
  {
    num: "03",
    label: "Passo 3",
    title: "Sua situação",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/>
        <path d="M6 8v2a2 2 0 0 0 2 2h4a2 2 0 0 1 2 2v2"/>
        <path d="M18 8v2a2 2 0 0 1-2 2h-2"/>
      </svg>
    ),
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          "Quero confirmar meu depósito mensal",
          "Fui demitido sem justa causa",
          "Me demiti voluntariamente",
          "Acordo de rescisão mútua",
          "Rescisão indireta",
          "Calcular FGTS sobre o 13º salário",
          "Calcular FGTS sobre indenização por aviso prévio",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "12px 18px" }}>
            <span style={{ fontSize: 14, color: "rgba(255,255,255,0.82)" }}>{item}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "04",
    label: "Passo 4",
    title: "Saldo atual",
    subtitle: "(opcional, mas recomendado)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#003762" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="3"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    content: (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", margin: 0, lineHeight: 1.7 }}>Saldo atual do FGTS — do app FGTS Caixa ou extrato</p>
        <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "20px 22px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#ffd166", marginBottom: 16 }}>Não sabe seu saldo? Veja como encontrar:</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {['Abra o app FGTS Caixa', 'Toque em "Extrato"', 'Insira o valor exibido como "Saldo disponível"'].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 28, height: 28, background: "#ffd166", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 13, fontWeight: 800, color: "#003762" }}>{i + 1}</div>
                <span style={{ fontSize: 14, color: "rgba(255,255,255,0.78)" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>Usar seu saldo real fornece cálculos exatos em vez de estimativas.</span>
        </div>
      </div>
    ),
  },
];

export default function FGTSSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      const newStep = Math.min(steps.length - 1, Math.floor(progress * steps.length));

      setActiveStep((prev) => {
        if (prev !== newStep) {
          setVisible(false);
          setTimeout(() => setVisible(true), 220);
        }
        return newStep;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const step = steps[activeStep];

  return (
    <div ref={containerRef} style={{ height: `${steps.length * 75}vh`, position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "75vh", minHeight: 560, background: "#003762", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden" }}>

        {/* Top bar: title + progress + counter */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <h2 style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: "0.01em", lineHeight: 1.4 }}>
            Como usar a calculadora FGTS e o simulador FGTS: guia passo a passo.
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {steps.map((_, i) => (
                <div key={i} style={{
                  width: i === activeStep ? 24 : 7,
                  height: 7,
                  borderRadius: 50,
                  background: i === activeStep ? "#ffd166" : i < activeStep ? "rgba(255,209,102,0.4)" : "rgba(255,255,255,0.15)",
                  transition: "all 0.4s ease",
                }} />
              ))}
            </div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 600 }}>{activeStep + 1} / {steps.length}</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 32px", width: "100%",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}>
          {/* Step icon + label */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div style={{ width: 56, height: 56, background: "#ffd166", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 6px 20px rgba(255,209,102,0.35)" }}>
              {step.icon}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#ffd166", textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 2 }}>{step.label} — {step.num}</div>
              <h3 style={{ fontSize: "clamp(20px, 2.5vw, 26px)", fontWeight: 800, color: "#fff", margin: 0, lineHeight: 1.2 }}>
                {step.title}
                {"subtitle" in step && <span style={{ fontSize: 14, fontWeight: 400, color: "rgba(255,255,255,0.4)", marginLeft: 8 }}>{step.subtitle}</span>}
              </h3>
            </div>
          </div>

          {step.content}
        </div>

        {/* Scroll hint (only on last step show CTA, else show arrow) */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          {activeStep === steps.length - 1 ? (
            <a href="#calculator" style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 3, background: "#ffd166", color: "#003762", fontWeight: 800, fontSize: 14, padding: "14px 40px", borderRadius: 50, textDecoration: "none", boxShadow: "0 6px 20px rgba(0,0,0,0.3)" }}>
              CALCULE MEU FGTS
              <span style={{ fontSize: 11, fontWeight: 400, color: "rgba(0,55,98,0.6)" }}>↩ Voltar à calculadora</span>
            </a>
          ) : (
            <>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>Role para continuar</span>
              <div style={{ animation: "fgts-bounce 1.6s infinite" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,209,102,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </div>
            </>
          )}
        </div>

      </div>

      <style>{`
        @keyframes fgts-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </div>
  );
}
