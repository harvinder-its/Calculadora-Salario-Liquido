"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tools = [
  { href: "/", label: "Salário Líquido" },
  { href: "/calculadora-inss", label: "INSS" },
  { href: "/calculadora-irrf", label: "IRRF" },
  { href: "/calculadora-fgts", label: "FGTS" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header style={{ background: "transparent", borderBottom: "1px solid transparent" }} className="absolute top-0 left-0 right-0 z-50">
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>Calculadora</div>
            <div style={{ fontSize: 11, color: "#ffd166", lineHeight: 1, fontWeight: 600 }}>Salário Líquido 2026</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden md:flex">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className={`nav-tab ${pathname === tool.href ? "active" : ""}`}
            >
              {tool.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#calculator"
          className="hidden md:inline-flex g-btn-primary"
          style={{ height: 36, padding: "0 18px", fontSize: 13 }}
        >
          Calcule meu salário líquido
        </a>
      </div>

    </header>
  );
}
