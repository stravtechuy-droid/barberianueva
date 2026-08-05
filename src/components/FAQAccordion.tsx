import React, { useState } from 'react';
import { FAQ_LIST } from '../data/mockData';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FAQAccordionProps {
  onOpenWhatsApp: () => void;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ onOpenWhatsApp }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-[#F6F8FB] border-b border-[#E2E8F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Preguntas Frecuentes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Todo lo que querés saber antes de empezar
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Respuestas claras y transparentes para que tomes la mejor decisión para tu barbería.
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-3">
          {FAQ_LIST.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-[#07111F] text-base hover:text-[#155EEF] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#155EEF] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#64748B] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#155EEF]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-[#64748B] leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unresolved question CTA */}
        <div className="mt-12 text-center p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-extrabold text-[#07111F] text-base">¿Tenés alguna otra duda específica?</h4>
            <p className="text-xs text-[#64748B]">Escribinos por WhatsApp y te responderemos al instante.</p>
          </div>
          <button
            onClick={onOpenWhatsApp}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#07111F] bg-[#F6F8FB] hover:bg-[#EAF1FF] hover:text-[#155EEF] border border-[#E2E8F0] flex items-center gap-2 cursor-pointer transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Consultar por WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
