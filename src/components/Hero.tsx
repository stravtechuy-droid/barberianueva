import React, { useState, useEffect } from 'react';
import { ArrowRight, Bot, CheckCircle2, Clock, Sparkles, Calendar, ShieldCheck, CheckCheck } from 'lucide-react';
import { formatWhatsAppText } from '../utils/formatText';

interface HeroProps {
  onScrollToDemo: () => void;
  onScrollToHowItWorks: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToDemo, onScrollToHowItWorks }) => {
  // Hero Phone Conversation Auto-Playback Loop
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep((prev) => (prev < 5 ? prev + 1 : 0));
    }, step === 0 ? 1200 : step === 5 ? 4500 : 2200);

    return () => clearTimeout(timer);
  }, [step]);

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F6F8FB] to-[#FFFFFF]">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#EAF1FF]/60 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF1FF] border border-[#155EEF]/20 text-[#155EEF] text-xs font-bold tracking-wide uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>IA PARA BARBERÍAS EN URUGUAY</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-[#07111F] tracking-tight leading-[1.15]">
              Tu barbería{' '}
              <span className="relative inline-block text-[#155EEF] underline decoration-[#155EEF]/30 decoration-wavy decoration-2">
                responde
              </span>
              ,{' '}
              <span className="text-[#155EEF] bg-[#EAF1FF] px-2 py-0.5 rounded-xl border border-[#155EEF]/20">
                agenda
              </span>{' '}
              y{' '}
              <span className="text-[#25D366] font-black">
                vende
              </span>{' '}
              mientras vos estás trabajando
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#64748B] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Implementamos un asistente con inteligencia artificial que atiende consultas por WhatsApp, muestra servicios, agenda turnos, envía recordatorios y recupera clientes automáticamente.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onScrollToDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-base font-bold text-white bg-[#155EEF] hover:bg-[#0E49BF] active:scale-[0.98] shadow-lg shadow-[#155EEF]/25 transition-all cursor-pointer"
              >
                <span>Probar el chatbot</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onScrollToHowItWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-base font-semibold text-[#07111F] bg-white hover:bg-[#F6F8FB] border border-[#E2E8F0] shadow-xs hover:border-[#155EEF]/40 transition-all cursor-pointer"
              >
                <span>Ver cómo funciona</span>
              </button>
            </div>

            {/* Trust Line */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-[#64748B] font-medium border-t border-[#E2E8F0]/70">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#155EEF]" />
                Disponible 24hs
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#25D366]" />
                Respuestas inmediatas
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#155EEF]" />
                Para tu barbería
              </span>
            </div>
          </div>

          {/* Right Column: Phone Mockup with Animated WhatsApp Simulation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px]">
              
              {/* Outer Phone Frame */}
              <div className="bg-[#0B141A] p-3 rounded-[40px] shadow-2xl border-4 border-[#1F2C34] relative overflow-hidden">
                {/* Speaker Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-[#0B141A] rounded-full z-30 flex items-center justify-center">
                  <div className="w-10 h-1 bg-slate-800 rounded-full" />
                </div>

                {/* WhatsApp Phone Screen */}
                <div className="bg-[#ECE5DD] rounded-[30px] overflow-hidden min-h-[500px] flex flex-col relative text-xs bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:12px_12px]">
                  
                  {/* WhatsApp Header */}
                  <div className="bg-[#075E54] text-white p-3 pt-6 flex items-center justify-between shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-[#128C7E] border border-white/30 flex items-center justify-center text-white font-bold text-xs">
                          ST
                        </div>
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#075E54] rounded-full" />
                      </div>
                      <div>
                        <div className="font-bold leading-none text-white">Barbería Stravtech 💈</div>
                        <div className="text-[10px] text-teal-100 mt-0.5">
                          {step === 1 || step === 3 ? (
                            <span className="text-yellow-200 font-bold animate-pulse">escribiendo...</span>
                          ) : (
                            <span>en línea</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold text-white">WhatsApp</span>
                  </div>

                  {/* Chat Content Body */}
                  <div className="p-3 space-y-2.5 flex-1 overflow-y-auto">
                    
                    {/* Message 1: Customer */}
                    <div className="flex justify-end animate-in fade-in slide-in-from-bottom-2 duration-300">
                      <div className="bg-[#E7FFDB] text-[#111B21] p-2.5 rounded-2xl rounded-tr-xs max-w-[85%] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                        <p className="font-medium">Hola, ¿tienen disponibilidad para corte y barba mañana?</p>
                        <div className="flex items-center justify-end gap-1 text-[9px] text-[#667781] mt-1 float-right ml-2">
                          <span>14:30</span>
                          <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                        </div>
                      </div>
                    </div>

                    {/* Message 2: Bot */}
                    {step >= 1 && (
                      <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="bg-white text-[#111B21] p-2.5 rounded-2xl rounded-tl-xs max-w-[90%] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] font-medium">
                          <div>{formatWhatsAppText("¡Hola, Martín! 👋 Sí, tenemos turnos libres para mañana en *Corte + Barba* ($950 UYU).\n\n¿Te queda bien de tarde (15:30 hs o 17:00 hs)?")}</div>
                          <span className="text-[9px] text-[#667781] float-right mt-1 ml-2">14:30</span>
                        </div>
                      </div>
                    )}

                    {/* Message 3: Customer select 15:30 */}
                    {step >= 2 && (
                      <div className="flex justify-end animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="bg-[#E7FFDB] text-[#111B21] p-2.5 rounded-2xl rounded-tr-xs max-w-[85%] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] font-medium">
                          <p>Me sirve a las 15:30 hs con Mateo</p>
                          <div className="flex items-center justify-end gap-1 text-[9px] text-[#667781] mt-1 float-right ml-2">
                            <span>14:31</span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Message 4: Bot Confirmation */}
                    {step >= 3 && (
                      <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="bg-white text-[#111B21] p-3 rounded-2xl rounded-tl-xs max-w-[95%] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] border-l-4 border-[#25D366]">
                          <p className="font-bold text-[#075E54] text-[11px]">🎉 ¡TURNO CONFIRMADO!</p>
                          <div className="mt-1 text-[#111B21] text-[11px] leading-tight font-medium">
                            {formatWhatsAppText("Te agendamos para mañana a las *15:30 hs* (Corte + Barba con Mateo).\n📍 Av. 18 de Julio 1234.")}
                          </div>
                          <span className="text-[9px] text-[#667781] float-right mt-1 ml-2">14:31</span>
                        </div>
                      </div>
                    )}

                    {/* Message 5: Automated Reminder 24hs later simulation */}
                    {step >= 4 && (
                      <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300 pt-1">
                        <div className="bg-white text-[#111B21] p-2.5 rounded-2xl rounded-tl-xs max-w-[95%] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] border-l-4 border-[#155EEF]">
                          <p className="font-bold text-[#155EEF] text-[10px]">⏰ Recordatorio 2hs Antes</p>
                          <p className="text-[10px] text-slate-700 leading-tight">
                            Hola Martín, recordá que tenés turno hoy a las 15:30 hs en Barbería Stravtech. ¡Te esperamos!
                          </p>
                          <span className="text-[9px] text-[#667781] float-right mt-1 ml-2">13:30</span>
                        </div>
                      </div>
                    )}

                    {/* Typing Indicator if waiting */}
                    {(step === 1 || step === 3) && (
                      <div className="flex justify-start items-center gap-1.5 bg-white text-[#667781] text-[10px] px-2.5 py-1.5 rounded-2xl rounded-tl-xs w-fit shadow-2xs">
                        <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.4s]" />
                        <span className="font-medium text-slate-500">IA respondiendo...</span>
                      </div>
                    )}

                  </div>

                </div>
              </div>

              {/* Floating Status Notification Card underneath */}
              <div className="absolute -bottom-6 -left-4 right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#E2E8F0] flex items-center gap-3 animate-bounce-slow z-40">
                <div className="w-9 h-9 rounded-xl bg-[#EAF1FF] text-[#155EEF] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-[#07111F]">Turno agendado en tiempo real</div>
                  <div className="text-[10px] text-[#64748B] truncate">Sincronizado sin intervención humana</div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
