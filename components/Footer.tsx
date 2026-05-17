import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";
import LogoMA from "./LogoMA";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Por que nós", href: "#diferenciais" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const services = [
  "Consultoria Empresarial",
  "Prospecção de Clientes",
  "Planejamento Estratégico",
  "Análise de Mercado",
];

const socials = [
  {
    Icon: Instagram,
    href: "https://instagram.com/maconsultoriafinanceira",
    label: "Instagram",
  },
  { Icon: Linkedin, href: "#", label: "LinkedIn" },
  { Icon: Facebook, href: "#", label: "Facebook" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <a href="#inicio" className="inline-block mb-5" aria-label="MA Assessoria — Início">
              <LogoMA variant="white" />
            </a>
            <p className="text-navy-300 text-sm leading-relaxed mb-6">
              Transformamos empresas por meio de assessoria estratégica, planejamento e prospecção de clientes de alta performance.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-navy-500 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Navegação</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-navy-300 text-sm hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Serviços</h4>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#servicos" className="text-navy-300 text-sm hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Contato</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <a
                  href="https://wa.me/5584999870244"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy-300 text-sm hover:text-white transition-colors"
                >
                  (84) 99987-0244
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <span className="text-navy-300 text-sm">contato@maassessoria.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-navy-400 mt-0.5 shrink-0" />
                <span className="text-navy-300 text-sm">Rio Grande do Norte — Atendimento em todo o Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-navy-400 text-sm text-center sm:text-left">
            © {currentYear} MA Assessoria e Consultoria LTDA. Todos os direitos reservados.
          </p>
          <p className="text-navy-500 text-xs">CNPJ: 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
