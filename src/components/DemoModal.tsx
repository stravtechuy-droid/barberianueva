import React, { useState } from 'react';
import { X, CheckCircle2, Send, MessageCircle } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWhatsApp: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, onOpenWhatsApp }) => {
  const [formData, setFormData] = useState({
    name: '',
    barberShopName: '',
    whatsapp: '',
    barberCount: '2-4 barberos',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#07111F] text-white w-full max-w-md rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative space-y-5 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-white">¡Demostración Solicitada!</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              ¡Gracias, <strong className="text-white">{formData.name}</strong>! Recibimos tu solicitud para <strong className="text-white">{formData.barberShopName || 'tu barbería'}</strong>. Te contactaremos al +598 {formData.whatsapp} a la brevedad.
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl text-xs font-bold text-white bg-[#155EEF] hover:bg-[#0E49BF]"
            >
              Cerrar ventana
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-1 pr-6">
              <h3 className="text-xl font-black text-white">Solicitar Demostración Comercial</h3>
              <p className="text-xs text-slate-400">
                Probá Stravtech configurado con los servicios y precios exactos de tu barbería.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Tu Nombre</label>
                <input
                  type="text"
                  placeholder="Ej. Gabriel Rossi"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B2A] border border-slate-700 text-white text-xs outline-none focus:border-[#155EEF]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nombre de la Barbería</label>
                <input
                  type="text"
                  placeholder="Ej. Barbería El Prado"
                  value={formData.barberShopName}
                  onChange={(e) => setFormData({ ...formData, barberShopName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B2A] border border-slate-700 text-white text-xs outline-none focus:border-[#155EEF]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp (Uruguay)</label>
                <div className="flex items-center gap-2 bg-[#0D1B2A] border border-slate-700 rounded-xl px-3 py-0.5">
                  <span className="text-xs font-bold text-[#25D366]">+598</span>
                  <input
                    type="tel"
                    placeholder="099 888 777"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full py-2 text-white text-xs outline-none bg-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Cantidad de Barberos</label>
                <select
                  value={formData.barberCount}
                  onChange={(e) => setFormData({ ...formData, barberCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D1B2A] border border-slate-700 text-white text-xs outline-none"
                >
                  <option value="1 barbero">1 barbero (Independiente)</option>
                  <option value="2-4 barberos">2-4 barberos</option>
                  <option value="5-10 barberos">5-10 barberos</option>
                  <option value="Más de 10 barberos">Más de 10 barberos</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-xs font-extrabold text-white bg-[#155EEF] hover:bg-[#0E49BF] shadow-lg shadow-[#155EEF]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitud de Demo'}
              </button>
            </form>

            <div className="pt-2 border-t border-slate-800 text-center">
              <button
                onClick={() => {
                  onClose();
                  onOpenWhatsApp();
                }}
                className="text-xs font-bold text-[#25D366] hover:underline inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>O charlá directamente por WhatsApp ahora</span>
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
