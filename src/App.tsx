import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhoneChatDemo } from './components/PhoneChatDemo';
import { ProblemSection } from './components/ProblemSection';
import { HowItWorks } from './components/HowItWorks';
import { AutomationsGrid } from './components/AutomationsGrid';
import { ReminderTimeline } from './components/ReminderTimeline';
import { DashboardPreview } from './components/DashboardPreview';
import { ComparisonTable } from './components/ComparisonTable';
import { LostRevenueCalculator } from './components/LostRevenueCalculator';
import { UseCasesSection } from './components/UseCasesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQAccordion } from './components/FAQAccordion';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { DemoModal } from './components/DemoModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleOpenWhatsApp = () => {
    const message = encodeURIComponent(
      'Hola Stravtech! 👋 Estuve viendo la web comercial y me gustaría solicitar una demostración para mi barbería en Uruguay.'
    );
    window.open(`https://wa.me/59899123456?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#07111F] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#155EEF] selection:text-white relative">
      {/* 1. Sticky Navbar */}
      <Navbar
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* 2. Hero Principal */}
      <Hero
        onScrollToDemo={() => handleScrollToSection('demo-interactiva')}
        onScrollToHowItWorks={() => handleScrollToSection('como-funciona')}
      />

      {/* 3. Demo Interactiva del Chatbot */}
      <PhoneChatDemo />

      {/* 4. Problemas que Enfrentan las Barberías */}
      <ProblemSection />

      {/* 5. Cómo Funciona Stravtech */}
      <HowItWorks />

      {/* 6. Automatizaciones Disponibles (12 Funcionalidades) */}
      <AutomationsGrid />

      {/* 7. Simulación de Recordatorios (Timeline) */}
      <ReminderTimeline />

      {/* 8. Vista del Panel de Administración */}
      <DashboardPreview />

      {/* 9. Comparativa Antes y Después */}
      <ComparisonTable />

      {/* 10. Calculadora de Oportunidades Perdidas */}
      <LostRevenueCalculator
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* 11. Casos de Uso */}
      <UseCasesSection />

      {/* 12. Testimonios */}
      <TestimonialsSection />

      {/* 13. Preguntas Frecuentes */}
      <FAQAccordion
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* 14. CTA Final & Formulario de Demo */}
      <FinalCTA
        onScrollToDemo={() => handleScrollToSection('demo-interactiva')}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* 15. Footer */}
      <Footer
        onOpenWhatsApp={handleOpenWhatsApp}
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloatingButton onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Demo Contact Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />
    </div>
  );
}
