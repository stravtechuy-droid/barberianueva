import React from 'react';
import { X, Check, Sparkles } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  const comparisons = [
    { sin: 'Respuestas demoradas por falta de tiempo', con: 'Respuestas inmediatas en menos de 3 segundos' },
    { sin: 'Mensajes olvidados entre corte y corte', con: 'Atención automática las 24 horas del día' },
    { sin: 'Agenda manual anotada en papel o chat', con: 'Reservas e itinerarios totalmente automáticos' },
    { sin: 'Turnos duplicados o errores de horario', con: 'Agenda 100% sincronizada por barbero' },
    { sin: 'Clientes que faltan sin avisar', con: 'Recordatorios programados de confirmación' },
    { sin: 'Promociones copiadas una por una', con: 'Campañas masivas segmentadas por WhatsApp' },
    { sin: 'Poca o nula información sobre los clientes', con: 'Base de datos organizada con historial de visitas' },
    { sin: 'Dependencia total del dueño para todo', con: 'Más tiempo libre para enfocar en cortar y hacer crecer la barbería' },
  ];

  return (
    <section id="comparativa" className="py-20 bg-[#F6F8FB] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Transformación Operativa
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            De atender mensajes manualmente a tener un sistema trabajando por vos
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Mirá la diferencia directa en la gestión diaria de tu barbería antes y después de implementar Stravtech.
          </p>
        </div>

        {/* Comparison Table Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Column 1: Sin Stravtech */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-rose-200/80 shadow-xs space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-rose-100">
              <h3 className="text-xl font-extrabold text-rose-700 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center text-sm font-black">❌</span>
                Sin Stravtech
              </h3>
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
                Operación Manual
              </span>
            </div>

            <ul className="space-y-4">
              {comparisons.map((c, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#07111F]">
                  <div className="w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[#64748B] font-medium">{c.sin}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Con Stravtech (Highlighted) */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#155EEF] shadow-xl space-y-6 relative overflow-hidden ring-4 ring-[#155EEF]/10">
            {/* Top Highlight Tag */}
            <div className="absolute top-0 right-0 bg-[#155EEF] text-white text-[10px] font-black uppercase px-4 py-1 rounded-bl-xl tracking-wider flex items-center gap-1 shadow-xs">
              <Sparkles className="w-3 h-3" />
              Recomendado
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-[#EAF1FF]">
              <h3 className="text-xl font-extrabold text-[#155EEF] flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#EAF1FF] text-[#155EEF] flex items-center justify-center text-sm font-black">⚡</span>
                Con Stravtech
              </h3>
              <span className="text-xs font-bold text-[#155EEF] bg-[#EAF1FF] px-3 py-1 rounded-full">
                100% Automatizado
              </span>
            </div>

            <ul className="space-y-4">
              {comparisons.map((c, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#07111F] font-semibold">
                  <div className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-[#07111F]">{c.con}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
