import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AOSInit from "@/components/AOSInit";

const BASE_URL = "https://icalculadorasalarioliquido.com.br";

export const metadata: Metadata = {
  title: "Salário Líquido: Calculadora 2026 — Calcule seu Salário Exato",
  description:
    "Utilize nossa versão totalmente atualizada de 2026. Calculadora de Salário Líquido. Calcular o Imposto de Renda e suas deduções da previdência social sem erros, gratuitamente!",
  keywords: ["calculadora salario liquido", "salário líquido 2026", "INSS 2026", "IRRF 2026", "FGTS 2026"],
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: BASE_URL },
  openGraph: {
    siteName: "Calculadora Salário Líquido — Calculadoras Trabalhistas 2026",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-gray-50">
        <AOSInit />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
