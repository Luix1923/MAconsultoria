"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, TrendingUp, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #091E4F 0%, #0D2B6E 40%, #1E5FA8 80%, #5BA3D9 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-navy-300" />
            Assessoria Especializada para seu Negócio
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Transforme sua empresa com{" "}
            <span className="text-navy-300">estratégia</span> e{" "}
            <span className="text-navy-300">resultado</span>
          </h1>

          <p className="text-lg text-navy-100 leading-relaxed mb-10 max-w-xl">
            A MA Assessoria e Consultoria LTDA oferece soluções personalizadas para
            impulsionar o crescimento do seu negócio, otimizar processos e conquistar
            novos clientes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 bg-white text-navy-800 font-bold px-8 py-4 rounded-full hover:bg-navy-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
            >
              Agende uma Consulta
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-200"
            >
              <Phone className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="w-80 h-80 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold">Crescimento Anual</span>
                <BarChart3 className="w-6 h-6 text-navy-300" />
              </div>
              <div className="flex items-end gap-2 h-32">
                {[40, 55, 45, 70, 65, 85, 95].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    className="flex-1 rounded-t-md origin-bottom"
                    style={{
                      height: `${h}%`,
                      background: i === 6 ? "#EBF5FB" : `rgba(255,255,255,${0.2 + i * 0.08})`,
                    }}
                  />
                ))}
              </div>
              <div className="border-t border-white/20 pt-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span className="text-white font-bold text-2xl">+137%</span>
                  <span className="text-navy-200 text-sm">crescimento médio</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-3 w-56">
              <div className="w-10 h-10 bg-navy-800 rounded-xl flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-navy-800 font-bold text-sm">+500 clientes</p>
                <p className="text-navy-500 text-xs">atendidos com sucesso</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
