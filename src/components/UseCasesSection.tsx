import React from 'react';
import { USE_CASES } from '../data/mockData';
import { UserPlus, UserCheck, Clock, RotateCcw, TrendingUp, History } from 'lucide-react';

export const UseCasesSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserPlus': return UserPlus;
      case 'UserCheck': return UserCheck;
      case 'Clock': return Clock;
      case 'RotateCcw': return RotateCcw;
      case 'TrendingUp': return TrendingUp;
      case 'History': return History;
      default: return UserCheck;
    }
  };

  return (
    <section className="py-20 bg-[#F6F8FB] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Escenarios Reales de Día a Día
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Situaciones en las que el asistente trabaja por vos
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Descubrí cómo responde la Inteligencia Artificial ante cada interacción real en tu barbería.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc, idx) => {
            const IconComp = getIcon(uc.icon);
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF1FF] text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white flex items-center justify-center transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold bg-[#F6F8FB] text-[#155EEF] border border-[#E2E8F0] px-2.5 py-1 rounded-full">
                      {uc.tag}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-[#07111F] text-base group-hover:text-[#155EEF] transition-colors">
                    {uc.title}
                  </h3>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {uc.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
