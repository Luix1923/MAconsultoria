"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo",
    role: "CEO, TechSoluções Ltda",
    content:
      "A MA Assessoria transformou completamente a nossa visão estratégica. Em 6 meses, aumentamos nossa carteira de clientes em 80% com as técnicas de prospecção ensinadas.",
    rating: 5,
    initials: "CE",
  },
  {
    name: "Ana Paula Ferreira",
    role: "Diretora Comercial, Grupo Ferreira",
    content:
      "O planejamento estratégico desenvolvido pela equipe foi fundamental para superarmos nossas metas anuais. Profissionalismo e dedicação acima da média.",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Roberto Alves",
    role: "Sócio-Fundador, Alves & Associados",
    content:
      "Excelente atendimento! A análise de mercado entregue nos deu clareza para tomar decisões assertivas e nos posicionarmos à frente da concorrência.",
    rating: 5,
    initials: "RA",
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-navy-50 text-navy-800 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Resultados reais de empresas que transformaram seus negócios com nossa assessoria.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-white border border-navy-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <Quote className="w-8 h-8 text-navy-200 mb-4" />

              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-navy-600 text-sm leading-relaxed flex-1 mb-6">{t.content}</p>

              <div className="flex items-center gap-3 border-t border-navy-50 pt-5">
                <div className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-navy-800 font-semibold text-sm">{t.name}</p>
                  <p className="text-navy-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
