"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle, Instagram } from "lucide-react";

const WA = "5584999870244";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Olá! Me chamo *${form.name}*.\n\nEmail: ${form.email}\nTelefone: ${form.phone}\n\nMensagem: ${form.message}`
    );
    window.open(`https://wa.me/${WA}?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <section
      id="contato"
      className="py-24"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #EBF5FB 100%)" }}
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
            Entre em contato
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-800 mb-4">
            Vamos conversar sobre o seu negócio
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Preencha o formulário ou nos chame pelo WhatsApp. Respondemos em até 2 horas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <a
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm flex items-start gap-4 hover:border-navy-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-11 h-11 bg-navy-800 group-hover:bg-navy-700 rounded-xl flex items-center justify-center shrink-0 transition-colors">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-navy-800 font-semibold mb-1">Telefone / WhatsApp</p>
                <p className="text-navy-500 text-sm">(84) 99987-0244</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-navy-700 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-navy-800 font-semibold mb-1">E-mail</p>
                <p className="text-navy-500 text-sm">contato@maassessoria.com.br</p>
              </div>
            </div>

            <a
              href="https://instagram.com/maconsultoriafinanceira"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm flex items-start gap-4 hover:border-navy-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className="w-11 h-11 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-navy-800 font-semibold mb-1">Instagram</p>
                <p className="text-navy-500 text-sm">@maconsultoriafinanceira</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl p-6 border border-navy-100 shadow-sm flex items-start gap-4">
              <div className="w-11 h-11 bg-navy-500 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-navy-800 font-semibold mb-1">Localização</p>
                <p className="text-navy-500 text-sm">Rio Grande do Norte — atendimento em todo o Brasil</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp agora
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl p-8 border border-navy-100 shadow-sm flex flex-col gap-5"
          >
            {sent ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-navy-800 font-bold text-xl mb-2">Mensagem enviada!</h3>
                <p className="text-navy-500">Abrimos o WhatsApp com sua mensagem. Retornaremos em breve.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-navy-500 text-sm hover:text-navy-800 transition-colors underline"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-navy-700 text-sm font-semibold mb-2">
                      Nome completo <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Seu nome completo"
                      className="w-full border border-navy-100 rounded-xl px-4 py-3 text-navy-800 placeholder:text-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-700 text-sm font-semibold mb-2">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(84) 99999-0000"
                      className="w-full border border-navy-100 rounded-xl px-4 py-3 text-navy-800 placeholder:text-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-navy-700 text-sm font-semibold mb-2">
                    E-mail <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="seu@email.com.br"
                    className="w-full border border-navy-100 rounded-xl px-4 py-3 text-navy-800 placeholder:text-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-navy-700 text-sm font-semibold mb-2">
                    Como podemos ajudar? <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Descreva brevemente o seu negócio e o que você precisa..."
                    className="w-full border border-navy-100 rounded-xl px-4 py-3 text-navy-800 placeholder:text-navy-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-400 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-navy-800 hover:bg-navy-700 text-white font-bold py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Send className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
