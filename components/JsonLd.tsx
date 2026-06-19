interface FaqItem {
  q: string;
  a: string;
}

interface JsonLdProps {
  type: "home" | "inss" | "irrf" | "fgts";
  faqs?: FaqItem[];
}

const BASE_URL = "https://icalculadorasalarioliquido.com.br";

export default function JsonLd({ type, faqs }: JsonLdProps) {
  const toolSchemas: Record<string, object> = {
    home: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${BASE_URL}/#website`,
          url: BASE_URL,
          name: "Calculadora de Salário Líquido 2026",
          description:
            "Calcule seu salário líquido com as tabelas oficiais da Receita Federal do Brasil para 2026.",
          inLanguage: "pt-BR",
        },
        {
          "@type": "WebApplication",
          "@id": `${BASE_URL}/#calculator`,
          name: "Calculadora de Salário Líquido 2026",
          url: BASE_URL,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description:
            "Calculadora gratuita de salário líquido para 2026. Calcule INSS, IRRF e FGTS com tabelas oficiais da Receita Federal.",
          inLanguage: "pt-BR",
          featureList: [
            "Cálculo de INSS progressivo 2026",
            "Cálculo de IRRF com isenção de R$ 5.000",
            "Suporte a CLT, Autônomo, Freelancer e Tempo Parcial",
            "Resultados mensais e anuais",
            "100% anônimo, sem cadastro",
          ],
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Calculadora de Salário Líquido", item: BASE_URL },
          ],
        },
      ],
    },
    inss: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${BASE_URL}/calculadora-inss#calculator`,
          name: "Calculadora INSS 2026",
          url: `${BASE_URL}/calculadora-inss`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description:
            "Calcule o INSS com detalhamento faixa a faixa, taxa efetiva real e comparação de planos para 2026.",
          inLanguage: "pt-BR",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Calculadora INSS 2026", item: `${BASE_URL}/calculadora-inss` },
          ],
        },
      ],
    },
    irrf: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${BASE_URL}/calculadora-irrf#calculator`,
          name: "Calculadora IRRF 2026",
          url: `${BASE_URL}/calculadora-irrf`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description:
            "Calcule o IRRF retido na fonte com isenção de R$ 5.000 conforme Lei 15.270/2025.",
          inLanguage: "pt-BR",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Calculadora IRRF 2026", item: `${BASE_URL}/calculadora-irrf` },
          ],
        },
      ],
    },
    fgts: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${BASE_URL}/calculadora-fgts#calculator`,
          name: "Calculadora FGTS 2026",
          url: `${BASE_URL}/calculadora-fgts`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description:
            "Calcule depósitos FGTS, multa rescisória, saque-aniversário e FGTS do 13º salário. Baseado na Lei 8.036/90.",
          inLanguage: "pt-BR",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Calculadora FGTS 2026", item: `${BASE_URL}/calculadora-fgts` },
          ],
        },
      ],
    },
  };

  const schemas: object[] = [toolSchemas[type]];

  if (faqs && faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
