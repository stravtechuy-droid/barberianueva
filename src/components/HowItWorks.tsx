import React from 'react';
import { MessageSquare, Bot, CalendarCheck, BellRing, TrendingUp, ChevronRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'El cliente escribe',
      desc: 'Consulta por servicios, precios, horarios, ubicación o disponibilidad de forma natural.',
      icon: MessageSquare,
      badge: 'Mensaje entrante',
    },
    {
      num: '02',
      title: 'La IA responde',
      desc: 'El chatbot comprende el mensaje en español y responde con información específica de la barbería.',
      icon: Bot,
      badge: '< 3 segundos',
    },
    {
      num: '03',
      title: 'Agenda el turno',
      desc: 'Consulta la agenda en tiempo real y registra la reserva sin ninguna intervención manual.',
      icon: CalendarCheck,
      badge: 'Reserva automática',
    },
    {
      num: '04',
      title: 'Envía recordatorios',
      desc: 'El cliente recibe una confirmación e indicaciones antes de su turno para reducir faltas.',
      icon: BellRing,
      badge: 'Cero ausencias',
    },
    {
      num: '05',
      title: 'Ayuda a vender más',
      desc: 'La barbería puede enviar promociones, recuperar clientes inactivos y anunciar novedades.',
      icon: TrendingUp,
      badge: '+ Fidelización',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-[#FFFFFF] border-b border-[#E2E8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Flujo Automatizado
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Un sistema completo trabajando detrás de tu WhatsApp
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Así es el camino sencillo y transparente que recorre cada cliente desde la primera consulta hasta convertirse en un recurrente.
          </p>
        </div>

        {/* 5 Steps Horizontal Diagram for Large Screens / Vertical for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
          
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#F6F8FB] hover:bg-white p-6 rounded-2xl border border-[#E2E8F0] hover:border-[#155EEF]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Step Number Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-[#155EEF]/30 group-hover:text-[#155EEF] transition-colors">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-bold bg-[#EAF1FF] text-[#155EEF] px-2.5 py-1 rounded-full">
                    {step.badge}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-[#155EEF] text-[#155EEF] group-hover:text-white border border-[#E2E8F0] flex items-center justify-center mb-4 transition-all duration-300 shadow-2xs">
                  <IconComp className="w-6 h-6" />
                </div>

                {/* Text Content */}
                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-[#07111F]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Arrow Connector for larger screens */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-center text-[#155EEF]">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
