"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Award, Clock, Handshake, TrendingUp } from "lucide-react";

const WA = "5584999870244";

const stats = [
  { target: 500, suffix: "+", label: "Clientes Atendidos" },
  { target: 12, suffix: "+", label: "Anos de Experiência" },
  { target: 98, suffix: "%", label: "Satisfação dos Clientes" },
  { target: 137, suffix: "%", label: "Crescimento Médio" },
];

const differentials = [
  {
    icon: Award,
    title: "Expertise Comprovada",
    description: "Time de especialistas com mais de 12 anos de atuação no mercado de assessoria e consultoria empresarial.",
  },
  {
    icon: Handshake,
    title: "Atendimento Personalizado",
    description: "Cada cliente recebe um plano de ação exclusivo, desenvolvido de acordo com suas necessidades e objetivos.",
  },
  {
    icon: TrendingUp,
    title: "Resultados Mensuráveis",
    description: "Utilizamos indicadores de performance claros para que você acompanhe o progresso em tempo real.",
  },
  {
    icon: Clock,
    title: "Agilidade e Eficiência",
    description: "Processos otimizados que entregam resultados rápidos sem abrir mão da qualidade e profundidade.",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-extrabold text-navy-800 mb-1">
      {count}{suffix}
    </div>
  );
}

export default function WhyUs() {
  return (
    <section
      id="diferenciais"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #EBF5FB 0%, #ffffff 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-navy-100 text-navy-800 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Por que nos escolher
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Mais do que uma consultoria, somos parceiros do crescimento do seu negócio.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-navy-100 hover:border-navy-300 hover:shadow-md transition-all duration-300"
            >
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <div className="text-navy-500 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {differentials.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 bg-white rounded-2xl p-6 shadow-sm border border-navy-100 hover:border-navy-300 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-navy-800 font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-navy-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-3xl overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0D2B6E 0%, #1E5FA8 100%)" }}
        >
          <div className="px-8 py-12 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-white font-bold text-2xl sm:text-3xl mb-3">
                Pronto para transformar seu negócio?
              </h3>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {["Sem compromisso", "Atendimento rápido", "Diagnóstico gratuito"].map((item) => (
                  <span key={item} className="flex items-center gap-2 text-navy-200 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-white text-navy-800 font-bold px-8 py-4 rounded-full hover:bg-navy-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
            >
              Quero uma Consultoria
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
