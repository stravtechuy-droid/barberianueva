import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Quote, Star, MapPin, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Casos de Éxito Estimados
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Lo que cambia cuando automatizás la atención
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Impacto directo en la organización, tranquilidad y crecimiento de dueños de barberías en Uruguay.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#F6F8FB] p-6 rounded-3xl border border-[#E2E8F0] shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold bg-[#EAF1FF] text-[#155EEF] px-2.5 py-1 rounded-full">
                    {t.metrics}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#155EEF]/20" />

                <p className="text-sm font-medium text-[#07111F] leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-[#07111F] text-sm">{t.name}</div>
                  <div className="text-xs text-[#64748B]">{t.role}</div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#155EEF]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Tag */}
        <div className="mt-10 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] font-semibold bg-[#F6F8FB] px-4 py-2 rounded-full border border-[#E2E8F0]">
            <Sparkles className="w-3.5 h-3.5 text-[#155EEF]" />
            Testimonios ilustrativos de posibles casos de uso.
          </span>
        </div>

      </div>
    </section>
  );
};
