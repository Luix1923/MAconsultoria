"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, Target, FileSearch, ArrowRight } from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Consultoria Empresarial",
    description:
      "Diagnóstico completo do seu negócio com plano de ação estratégico para maximizar lucros e reduzir custos operacionais.",
    color: "#0D2B6E",
  },
  {
    icon: Users,
    title: "Prospecção de Clientes",
    description:
      "Estratégias eficientes de captação e qualificação de leads para ampliar sua carteira de clientes de forma consistente.",
    color: "#1E5FA8",
  },
  {
    icon: Target,
    title: "Planejamento Estratégico",
    description:
      "Definição de metas, objetivos e KPIs alinhados com a visão do seu negócio para guiar decisões assertivas.",
    color: "#163F78",
  },
  {
    icon: FileSearch,
    title: "Análise de Mercado",
    description:
      "Pesquisa aprofundada do setor, concorrentes e tendências para posicionar sua empresa à frente da concorrência.",
    color: "#1A5296",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-navy-50 text-navy-800 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            O que oferecemos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Soluções completas e personalizadas para cada etapa do crescimento do seu negócio.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="group bg-white border border-navy-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: service.color }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-navy-800 font-bold text-lg mb-3">{service.title}</h3>
                <p className="text-navy-500 text-sm leading-relaxed flex-1">{service.description}</p>
                <a
                  href="#contato"
                  className="mt-5 inline-flex items-center gap-1 text-navy-500 text-sm font-semibold hover:text-navy-800 transition-colors group-hover:gap-2"
                >
                  Saiba mais <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
