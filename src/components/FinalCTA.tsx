import React, { useState } from 'react';
import { ArrowRight, MessageCircle, CheckCircle2, Sparkles, Send, ShieldCheck } from 'lucide-react';

interface FinalCTAProps {
  onScrollToDemo: () => void;
  onOpenWhatsApp: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onScrollToDemo, onOpenWhatsApp }) => {
  const [formData, setFormData] = useState({
    name: '',
    barberShopName: '',
    whatsapp: '',
    barberCount: '2-4 barberos',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <section id="contacto" className="py-24 bg-[#07111F] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#155EEF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Prop */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#155EEF]/20 text-[#38BDF8] border border-[#155EEF]/40 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#25D366]" />
              Comenzá Hoy Mismo
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Mientras vos hacés un corte, Stravtech puede estar agendando el siguiente
            </h2>

            <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Conocé cómo funcionaría un asistente con IA adaptado a tu barbería. Te mostramos una demostración personalizada sin compromiso.
            </p>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenWhatsApp}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-extrabold text-white bg-[#25D366] hover:bg-[#1eb855] active:scale-[0.98] shadow-lg shadow-[#25D366]/25 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Solicitar demo por WhatsApp</span>
              </button>

              <button
                onClick={onScrollToDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-base font-semibold text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-all cursor-pointer"
              >
                <span>Volver a probar el chatbot</span>
              </button>
            </div>

            {/* Sub-text features */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-400 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                Demostración personalizada
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#155EEF]" />
                Sin compromiso
              </span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                Adaptada a tu forma de trabajar
              </span>
            </div>

          </div>

          {/* Right Column: Inline Contact Demo Form */}
          <div className="lg:col-span-5">
            <div className="bg-[#0D1B2A] p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-white">
                  Coordinar Demostración
                </h3>
                <p className="text-xs text-slate-400">
                  Completá tus datos y te enviamos una propuesta en menos de 2 horas.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-black text-white">¡Gracias, {formData.name}!</h4>
                  <p className="text-xs text-emerald-200 leading-relaxed">
                    ¡Gracias! Te contactaremos al +598 {formData.whatsapp} para coordinar la demostración personalizada de Stravtech para <strong className="text-white">{formData.barberShopName || 'tu barbería'}</strong>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs text-slate-400 hover:text-white underline"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Tu Nombre
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Matías Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#07111F] border border-slate-700 text-white text-xs outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Nombre de la Barbería
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Barbería 18 de Julio"
                      value={formData.barberShopName}
                      onChange={(e) => setFormData({ ...formData, barberShopName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#07111F] border border-slate-700 text-white text-xs outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Número de WhatsApp (Uruguay)
                    </label>
                    <div className="flex items-center gap-2 bg-[#07111F] border border-slate-700 rounded-xl px-3 py-1 focus-within:border-[#155EEF]">
                      <span className="text-xs font-bold text-[#25D366]">+598</span>
                      <input
                        type="tel"
                        placeholder="099 123 456"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        className="w-full py-2.5 text-white text-xs outline-none bg-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Cantidad de Barberos
                    </label>
                    <select
                      value={formData.barberCount}
                      onChange={(e) => setFormData({ ...formData, barberCount: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#07111F] border border-slate-700 text-white text-xs outline-none focus:border-[#155EEF]"
                    >
                      <option value="1 barbero (Independiente)">1 barbero (Independiente)</option>
                      <option value="2-4 barberos">2-4 barberos</option>
                      <option value="5-10 barberos">5-10 barberos</option>
                      <option value="Más de 10 barberos">Más de 10 barberos (Cadena)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-sm font-extrabold text-white bg-[#155EEF] hover:bg-[#0E49BF] active:scale-[0.98] shadow-lg shadow-[#155EEF]/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Enviando solicitud...</span>
                    ) : (
                      <>
                        <span>Quiero recibir una demostración</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
