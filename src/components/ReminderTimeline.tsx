import React, { useState } from 'react';
import { TIMELINE_REMINDERS } from '../data/mockData';
import { CheckCheck, Calendar, MapPin, HeartHandshake, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react';
import { formatWhatsAppText } from '../utils/formatText';

export const ReminderTimeline: React.FC = () => {
  const [selectedResponse, setSelectedResponse] = useState<Record<number, string>>({});

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCheck': return CheckCheck;
      case 'Calendar': return Calendar;
      case 'MapPin': return MapPin;
      case 'HeartHandshake': return HeartHandshake;
      default: return CheckCheck;
    }
  };

  const handleButtonClick = (stepIndex: number, buttonLabel: string) => {
    setSelectedResponse((prev) => ({ ...prev, [stepIndex]: buttonLabel }));
  };

  return (
    <section className="py-20 bg-[#EAF1FF] border-b border-[#E2E8F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#155EEF] text-xs font-bold uppercase tracking-wider shadow-2xs">
            Comunicaciones Inteligentes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Tus clientes reciben el mensaje correcto en el momento correcto
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Recordatorios automatizados por WhatsApp que aseguran la puntualidad y mantienen a tus clientes comprometidos sin que vos tengas que hacer nada.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {TIMELINE_REMINDERS.map((rem, idx) => {
            const IconComp = getIcon(rem.icon);
            const userClicked = selectedResponse[idx];

            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#155EEF]/20 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 relative"
              >
                {/* Header Timing Pill */}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#155EEF] text-white text-[11px] font-extrabold mb-3 shadow-2xs">
                    <IconComp className="w-3.5 h-3.5" />
                    <span>{rem.timing}</span>
                  </div>

                  <h3 className="font-extrabold text-[#07111F] text-base">
                    {rem.title}
                  </h3>
                </div>

                {/* WhatsApp Chat Simulation Bubble */}
                <div className="space-y-2">
                  <div className="bg-white text-[#111B21] p-3 rounded-2xl rounded-tl-xs text-xs space-y-1.5 border border-slate-200 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                    <div className="text-[10px] font-bold text-[#075E54]">Barbería Stravtech</div>
                    <div className="leading-relaxed font-medium">
                      "{formatWhatsAppText(rem.messageText)}"
                    </div>
                    <span className="text-[9px] text-[#667781] float-right">WhatsApp Auto</span>
                  </div>

                  {/* Customer Text Reply Option Chips */}
                  {rem.buttons && (
                    <div className="pt-1.5 space-y-1">
                      <div className="text-[10px] text-slate-500 font-bold">Respuesta del cliente (tocá para probar):</div>
                      <div className="flex flex-wrap gap-1">
                        {rem.buttons.map((btnLabel) => (
                          <button
                            key={btnLabel}
                            onClick={() => handleButtonClick(idx, btnLabel)}
                            className={`px-2.5 py-1 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                              userClicked === btnLabel
                                ? 'bg-[#128C7E] text-white border-[#128C7E] shadow-2xs'
                                : 'bg-[#F6F8FB] hover:bg-[#EAF1FF] text-[#07111F] border-[#E2E8F0]'
                            }`}
                          >
                            💬 "{btnLabel}"
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* If user tapped a reply, show sent green WhatsApp bubble */}
                  {userClicked && (
                    <div className="bg-[#E7FFDB] text-[#111B21] p-2.5 rounded-2xl rounded-tr-xs text-xs border border-emerald-200 shadow-2xs animate-in fade-in duration-200">
                      <div className="font-medium text-[#111B21]">"{userClicked}"</div>
                      <div className="flex items-center justify-end gap-1 text-[9px] text-[#667781] mt-0.5">
                        <span>Respuesta recibida por la IA</span>
                        <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Footnote explanation */}
                <div className="pt-2 border-t border-slate-100 text-[11px] text-[#64748B] italic">
                  💡 {rem.note}
                </div>
              </div>
            );
          })}

        </div>

        {/* Extra Card */}
        <div className="mt-10 bg-white/90 backdrop-blur-md p-5 rounded-2xl border border-[#155EEF]/30 shadow-md max-w-2xl mx-auto flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#07111F]">
            También puede recomendar el próximo corte según la frecuencia habitual de cada cliente (ej. cada 21 días).
          </div>
        </div>

      </div>
    </section>
  );
};
