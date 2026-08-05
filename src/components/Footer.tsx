import React from 'react';
import { Logo } from './Logo';
import { MessageCircle, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenWhatsApp: () => void;
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp, onOpenDemoModal }) => {
  return (
    <footer className="bg-[#07111F] text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="text-white">
              <Logo className="text-white" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Automatizaciones con inteligencia artificial para negocios que quieren responder mejor, organizarse y vender más. Especialistas en barberías en Uruguay.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-[#155EEF]" />
              <span>Montevideo, Uruguay</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#como-funciona" className="hover:text-white transition-colors">Cómo funciona</a></li>
              <li><a href="#automatizaciones" className="hover:text-white transition-colors">Automatizaciones</a></li>
              <li><a href="#demo-interactiva" className="hover:text-white transition-colors">Demo interactiva</a></li>
              <li><a href="#comparativa" className="hover:text-white transition-colors">Beneficios</a></li>
              <li><a href="#calculadora" className="hover:text-white transition-colors">Calculadora ROI</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Contacto Comercial</h4>
            <div className="space-y-2 text-xs text-slate-400 font-medium">
              <button
                onClick={onOpenWhatsApp}
                className="flex items-center gap-2 text-[#25D366] hover:underline font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Stravtech Uruguay</span>
              </button>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-[#155EEF]" />
                <a href="mailto:stravtechuy@gmail.com" className="hover:underline">stravtechuy@gmail.com</a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenDemoModal}
                className="px-4 py-2 rounded-xl bg-[#155EEF] hover:bg-[#0E49BF] text-white text-xs font-bold transition-all shadow-md"
              >
                Solicitar Demostración
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© 2026 Stravtech. Todos los derechos reservados.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Términos de servicio</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300">Política de privacidad</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
