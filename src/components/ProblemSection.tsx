import React from 'react';
import { MessageSquareOff, CalendarX, AlertTriangle, UserX, Sparkles, CheckCircle2 } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      title: 'Mensajes sin responder',
      desc: 'Los clientes consultan precios y disponibilidad, pero terminan reservando en otra barbería porque no recibieron una respuesta rápida.',
      icon: MessageSquareOff,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-100',
    },
    {
      title: 'Turnos olvidados',
      desc: 'Los clientes faltan porque no recibieron un recordatorio antes de su cita.',
      icon: CalendarX,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
    },
    {
      title: 'Agenda desorganizada',
      desc: 'Reservas anotadas en diferentes chats, papeles o calendarios generan errores y horarios duplicados.',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-100',
    },
    {
      title: 'Clientes que no vuelven',
      desc: 'Sin seguimiento ni campañas, muchos clientes dejan de reservar aunque hayan tenido una buena experiencia.',
      icon: UserX,
      color: 'text-slate-600',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-200',
    },
  ];

  return (
    <section className="py-20 bg-[#F6F8FB] border-b border-[#E2E8F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <span>El Desafío Diario en la Barbería</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            ¿Cuántos turnos perdés por no responder a tiempo?
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Cuando estás cortando el pelo, no podés detenerte a responder cada mensaje. Pero el cliente tampoco quiere esperar.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, idx) => {
            const IconComp = p.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl ${p.bgColor} ${p.borderColor} border flex items-center justify-center`}>
                    <IconComp className={`w-6 h-6 ${p.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-[#07111F] group-hover:text-[#155EEF] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner Phrase */}
        <div className="mt-12 bg-white p-6 rounded-2xl border-2 border-[#155EEF]/30 shadow-md text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EAF1FF] text-[#155EEF] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="text-base sm:text-lg font-bold text-[#07111F]">
            <span className="text-[#155EEF]">Stravtech</span> transforma esos problemas en procesos automáticos.
          </p>
        </div>

      </div>
    </section>
  );
};
