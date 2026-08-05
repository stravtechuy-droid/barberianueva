import React, { useState } from 'react';
import { AUTOMATIONS_LIST } from '../data/mockData';
import {
  MessageSquareText,
  CalendarCheck2,
  Clock,
  BellRing,
  CheckCircle2,
  Send,
  UserCheck,
  Zap,
  Database,
  Sparkles,
  Users,
  BarChart3,
  SlidersHorizontal
} from 'lucide-react';

export const AutomationsGrid: React.FC = () => {
  const [filter, setFilter] = useState<string>('todos');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareText': return MessageSquareText;
      case 'CalendarCheck2': return CalendarCheck2;
      case 'Clock': return Clock;
      case 'BellRing': return BellRing;
      case 'CheckCircle2': return CheckCircle2;
      case 'Send': return Send;
      case 'UserCheck': return UserCheck;
      case 'Zap': return Zap;
      case 'Database': return Database;
      case 'Sparkles': return Sparkles;
      case 'Users': return Users;
      case 'BarChart3': return BarChart3;
      default: return Sparkles;
    }
  };

  const filteredList = filter === 'todos'
    ? AUTOMATIONS_LIST
    : AUTOMATIONS_LIST.filter((item) => item.category === filter);

  return (
    <section id="automatizaciones" className="py-20 bg-[#F6F8FB] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Capacidades del Sistema
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Mucho más que respuestas automáticas
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Un ecosistema integral diseñado específicamente para resolver las necesidades operativas de tu barbería.
          </p>

          {/* Filter Chips */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            {[
              { id: 'todos', label: 'Todas las funciones (12)' },
              { id: 'atencion', label: 'Atención 24/7' },
              { id: 'agendamiento', label: 'Agendamiento' },
              { id: 'marketing', label: 'Marketing & Promos' },
              { id: 'gestion', label: 'Gestión & Reportes' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#155EEF] text-white shadow-xs'
                    : 'bg-white text-[#64748B] hover:text-[#07111F] border border-[#E2E8F0]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((item) => {
            const IconComp = getIcon(item.icon);
            return (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md transition-all duration-300 hover:border-[#155EEF]/40 flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EAF1FF] text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-extrabold text-[#07111F] text-base group-hover:text-[#155EEF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center text-sm font-semibold text-[#64748B] bg-white/80 py-4 px-6 rounded-2xl border border-[#E2E8F0] max-w-xl mx-auto flex items-center justify-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#155EEF]" />
          <span>La automatización se configura según la manera en que ya trabaja tu barbería.</span>
        </div>

      </div>
    </section>
  );
};
