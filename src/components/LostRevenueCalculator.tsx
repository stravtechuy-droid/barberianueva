import React, { useState } from 'react';
import { Calculator, ArrowRight, DollarSign, Sparkles, TrendingUp } from 'lucide-react';

interface LostRevenueCalculatorProps {
  onOpenDemoModal: () => void;
}

export const LostRevenueCalculator: React.FC<LostRevenueCalculatorProps> = ({ onOpenDemoModal }) => {
  const [messagesPerDay, setMessagesPerDay] = useState<number>(20);
  const [unrespondedPct, setUnrespondedPct] = useState<number>(25);
  const [avgServiceValue, setAvgServiceValue] = useState<number>(750);
  const [daysPerMonth, setDaysPerMonth] = useState<number>(24);

  // Calculation logic
  const missedMessagesPerDay = messagesPerDay * (unrespondedPct / 100);
  const monthlyLostRevenue = Math.round(missedMessagesPerDay * avgServiceValue * daysPerMonth);

  return (
    <section id="calculadora" className="py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Calculadora de Oportunidades
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Descubrí cuánto podrías estar perdiendo cada mes
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Ajustá los valores de tu barbería para estimar el ingreso adicional que podrías recuperar automatizando tu atención por WhatsApp.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#F6F8FB] rounded-3xl p-6 sm:p-10 border border-[#E2E8F0] shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Slider 1: Messages per day */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-[#07111F]">
                <span>Mensajes recibidos por día</span>
                <span className="text-[#155EEF] bg-[#EAF1FF] px-2.5 py-1 rounded-lg text-sm font-black">
                  {messagesPerDay} msgs/día
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={messagesPerDay}
                onChange={(e) => setMessagesPerDay(Number(e.target.value))}
                className="w-full accent-[#155EEF] cursor-pointer"
              />
            </div>

            {/* Slider 2: Unresponded % */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-[#07111F]">
                <span>Porcentaje sin respuesta rápida o a tiempo</span>
                <span className="text-[#155EEF] bg-[#EAF1FF] px-2.5 py-1 rounded-lg text-sm font-black">
                  {unrespondedPct}%
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={unrespondedPct}
                onChange={(e) => setUnrespondedPct(Number(e.target.value))}
                className="w-full accent-[#155EEF] cursor-pointer"
              />
            </div>

            {/* Slider 3: Average Service Value */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-[#07111F]">
                <span>Valor promedio de cada servicio (UYU)</span>
                <span className="text-[#155EEF] bg-[#EAF1FF] px-2.5 py-1 rounded-lg text-sm font-black">
                  ${avgServiceValue}
                </span>
              </div>
              <input
                type="range"
                min="400"
                max="2000"
                step="50"
                value={avgServiceValue}
                onChange={(e) => setAvgServiceValue(Number(e.target.value))}
                className="w-full accent-[#155EEF] cursor-pointer"
              />
            </div>

            {/* Slider 4: Days worked */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-[#07111F]">
                <span>Días trabajados al mes</span>
                <span className="text-[#155EEF] bg-[#EAF1FF] px-2.5 py-1 rounded-lg text-sm font-black">
                  {daysPerMonth} días
                </span>
              </div>
              <input
                type="range"
                min="12"
                max="30"
                step="1"
                value={daysPerMonth}
                onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                className="w-full accent-[#155EEF] cursor-pointer"
              />
            </div>

          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#07111F] to-[#0D1B2A] text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between space-y-6 text-center">
            
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#155EEF] text-white text-[11px] font-bold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Oportunidad Mensual</span>
              </div>

              <div className="text-xs text-slate-300 font-medium">
                Podrías estar dejando pasar hasta:
              </div>

              <div className="text-3xl sm:text-4xl font-black text-[#25D366] tracking-tight">
                ${monthlyLostRevenue.toLocaleString('es-UY')}{' '}
                <span className="text-xs font-normal text-slate-300">UYU / mes</span>
              </div>

              <div className="text-xs text-slate-400">
                en oportunidades de reserva que no se concretan por falta de respuesta instantánea.
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-4">
              <p className="text-[11px] text-slate-400 italic">
                * Estimación basada en los valores seleccionados. Los resultados reales pueden variar según la demanda.
              </p>

              <button
                onClick={onOpenDemoModal}
                className="w-full py-3.5 px-5 rounded-2xl text-sm font-extrabold text-white bg-[#155EEF] hover:bg-[#0E49BF] active:scale-[0.98] shadow-lg shadow-[#155EEF]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Quiero automatizar mi barbería</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
