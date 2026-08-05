import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  onOpenWhatsApp: () => void;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ onOpenWhatsApp }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      {/* Tooltip badge */}
      <div className="hidden sm:flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-lg border border-[#E2E8F0] text-[11px] font-bold text-[#07111F]">
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
        <span>Stravtech en línea</span>
      </div>

      <button
        onClick={onOpenWhatsApp}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1eb855] text-white flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all cursor-pointer group"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-7 h-7 stroke-[2.2]" />
      </button>
    </div>
  );
};
