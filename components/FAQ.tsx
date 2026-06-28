"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Como calcular o salário líquido em 2026?",
    a: "O salário líquido no Brasil é calculado deduzindo-se duas contribuições obrigatórias do salário bruto: (1) INSS, aplicado em taxas progressivas de 7,5% a 14%, dependendo da sua faixa salarial; (2) IRRF, retido mensalmente pelo seu empregador usando a tabela progressiva da Receita Federal. Em 2026, trabalhadores que ganham até R$ 5.000/mês não pagam IRRF. O valor restante após os dois descontos é o seu salário líquido.",
  },
  {
    q: "Quem estará isento do Imposto de Renda em 2026?",
    a: "Nos termos do Decreto Legislativo 15.270/2025, todos os trabalhadores que ganham até R$ 5.000/mês têm os rendimentos totalmente isentos do IRRF (retenção de imposto de renda) em 2026.",
  },
  {
    q: "O que é a contribuição para a Previdência Social sobre o salário no Brasil?",
    a: "No Brasil, a contribuição do empregado para o INSS é calculada progressivamente em 4 faixas: 7,5% até R$ 1.621/mês; 9% de R$ 1.621,01 para R$ 2.902,84; 12% de R$ 2.902,85 para R$ 4.354,27; 14% de R$ 4.354,28 até o teto de R$ 8.475,55/mês. A contribuição mensal máxima para o INSS é de aproximadamente R$ 1.017. Renda acima do teto de R$ 8.475,55 não está sujeita a contribuições adicionais para o INSS. A contribuição é deduzida diretamente pelo empregador antes do pagamento do seu salário.",
  },
  {
    q: "Como calcular o salário a partir do salário líquido, ou seja, o cálculo inverso?",
    a: "O cálculo inverso parte do salário líquido desejado e reconstrói o salário bruto necessário para atingi-lo. Ele leva em consideração tanto a contribuição progressiva para o INSS (7,5% a 14%) quanto a alíquota de retenção do IRRF aplicável à sua faixa de renda, estado civil e número de dependentes.",
  },
  {
    q: "Como calcular o salário proporcional para um mês incompleto?",
    a: "O salário proporcional é calculado com base no número de dias trabalhados durante o mês. Se o seu contrato começar ou terminar no meio do mês, apenas os dias trabalhados serão pagos.",
  },
  {
    q: "Qual é a diferença entre salário bruto e salário líquido?",
    a: "O salário bruto é o valor acordado no contrato de trabalho, antes de quaisquer deduções. O salário líquido é o valor que você efetivamente recebe após as deduções do imposto de renda retido na fonte e das contribuições para a previdência social.",
  },
  {
    q: "Que alterações salariais ocorrem após o retorno das férias?",
    a: "Seu salário mensal não sofre alterações permanentes após o retorno das férias. De acordo com o regime da CLT, o seu pagamento de férias (proporcional aos dias gozados) mais o adicional obrigatório de férias (1/3) devem ser pagos com pelo menos 2 dias úteis de antecedência ao início do período de férias. Após o seu regresso, o seu salário mensal volta ao valor líquido normal. Tanto o pagamento de férias como o adicional de férias (1/3) estão sujeitos a descontos do INSS e do IRRF no mês do pagamento.",
  },
  {
    q: "Dependentes reduzem as deduções do Imposto de Renda?",
    a: "Sim. No Brasil, cada dependente reduz a base tributável do IRRF em R$ 189,59/mês (R$ 2.275,08/ano em 2026). Isso significa que sua renda tributável pelo IRRF é reduzida em R$ 189,59 para cada dependente registrado antes da aplicação da tabela progressiva, aumentando diretamente seu salário líquido mensal. Não há crédito tributário anual separado por filho, como ocorre em alguns outros países; o benefício é aplicado mensalmente por meio do IRRF reduzido retido pelo seu empregador.",
  },
  {
    q: "A pensão alimentícia é descontada do salário bruto ou líquido?",
    a: "No Brasil, a pensão alimentícia determinada judicialmente é deduzida da sua renda bruta tributável antes do cálculo do IRRF. Isso reduz o seu imposto de renda anual devido. É uma das deduções mais significativas disponíveis para os contribuintes brasileiros, sem limite monetário; o valor total determinado pelo tribunal é dedutível. Isso se aplica tanto à retenção mensal do IRRF quanto à declaração anual do DIRPF.",
  },
  {
    q: "O auxílio-transporte é descontado do salário?",
    a: "O auxílio-transporte é um benefício obrigatório sob a legislação trabalhista brasileira. O empregado contribui com 6% do seu salário bruto como sua parte; esse valor é descontado mensalmente do seu contracheque. O empregador cobre o restante do custo do deslocamento. Mas se a sua quota de 6% exceder o custo real do seu trajeto, a dedução será limitada ao custo real do transporte.",
  },
  {
    q: "Posso confiar nos resultados da Calculadora de Salário Líquido?",
    a: "Sim. A Calculadora de Salário Líquido utiliza as tabelas oficiais de retenção na fonte do IRRF e as alíquotas progressivas de contribuição do INSS, as mesmas regras seguidas pelo departamento de folha de pagamento da sua empresa.",
  },
];

export default function FAQ({ items }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = items ?? faqs;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {list.map((faq, i) => (
        <div key={i} className="g-card" style={{ overflow: "hidden" }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 12 }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: "#202124", lineHeight: 1.4 }}>{faq.q}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#5f6368" style={{ flexShrink: 0, transform: open === i ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
              <path d="M7 10l5 5 5-5z"/>
            </svg>
          </button>
          <div style={{
            display: "grid",
            gridTemplateRows: open === i ? "1fr" : "0fr",
            transition: "grid-template-rows 0.3s ease",
            borderTop: "1px solid #f1f3f4",
          }}>
            <div style={{ overflow: "hidden" }}>
              <div style={{ padding: "12px 20px 16px", fontSize: 13, color: "#5f6368", lineHeight: 1.6 }}>{faq.a}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
