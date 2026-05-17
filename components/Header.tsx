"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Por que nós", href: "#diferenciais" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#inicio" aria-label="MA Assessoria e Consultoria LTDA — Início">
          <img
            src="/logo-ma.svg"
            alt="MA Assessoria e Consultoria LTDA"
            className={`h-14 w-auto transition-all duration-300 ${isScrolled ? "" : "brightness-0 invert"}`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:opacity-70 ${
                isScrolled ? "text-navy-800" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`https://wa.me/5584999870244`}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${
            isScrolled
              ? "bg-navy-800 hover:bg-navy-700 text-white"
              : "bg-white/15 hover:bg-white/25 text-white border border-white/30"
          }`}
        >
          Fale Conosco
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            isScrolled ? "text-navy-800 hover:bg-navy-50" : "text-white hover:bg-white/10"
          }`}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-navy-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-navy-800 font-medium py-2.5 px-3 rounded-lg hover:bg-navy-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`https://wa.me/5584999870244`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 bg-navy-800 text-white font-semibold py-3 px-4 rounded-full text-center hover:bg-navy-700 transition-colors"
            >
              Fale Conosco
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
