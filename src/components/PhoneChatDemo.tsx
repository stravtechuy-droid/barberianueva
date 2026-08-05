import React, { useState, useEffect, useRef } from 'react';
import { SERVICES_LIST, BARBERS_LIST } from '../data/mockData';
import { Service, Barber, ChatMessage } from '../types';
import { formatWhatsAppText } from '../utils/formatText';
import {
  RotateCcw,
  Sparkles,
  Send,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Camera,
  ArrowLeft,
  Bot,
  MessageSquare,
  CheckCheck
} from 'lucide-react';

export const PhoneChatDemo: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [activeTab, setActiveTab] = useState<'booking' | 'questions'>('booking');
  
  // Interactive Booking Step
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDay, setSelectedDay] = useState<string>('Viernes');
  const [selectedTime, setSelectedTime] = useState<string>('16:30');
  const [clientName, setClientName] = useState<string>('Martín Rodríguez');
  const [clientPhone, setClientPhone] = useState<string>('099 123 456');

  // Dynamic right-column active AI logs
  const [activeLogs, setActiveLogs] = useState<number[]>([1]);

  // Ref to the INNER scrollable container of WhatsApp chat (prevents page jump/scroll down)
  const chatBodyRef = useRef<HTMLDivElement>(null);

  const scrollToBottomInner = () => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottomInner();
  }, [messages, isTyping]);

  // Initial welcome greeting
  useEffect(() => {
    resetDemo();
  }, []);

  const getCurrentTime = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const addMessageWithDelay = (
    botReplyText: string,
    delayMs = 700,
    activatedLogIds: number[] = [1]
  ) => {
    setIsTyping(true);
    setActiveLogs(activatedLogIds);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'bot',
          text: botReplyText,
          timestamp: getCurrentTime(),
          status: 'read',
        },
      ]);
    }, delayMs);
  };

  const resetDemo = () => {
    setBookingStep(1);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDay('Viernes');
    setSelectedTime('16:30');
    setActiveLogs([1]);
    
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: '¡Hola! 👋 bienvenido a Barbería Stravtech.\n\nSoy el asistente virtual con Inteligencia Artificial 🤖. ¿En qué puedo ayudarte hoy?\n\n✂️ Podés consultar precios, horarios, ubicación o agendar un turno para cuando quieras.',
        timestamp: getCurrentTime(),
        status: 'read',
      },
    ]);
  };

  // Generic function to send a real text message into WhatsApp
  const sendMessage = (textToSend: string, onBotRespond?: () => void) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend.trim(),
      timestamp: getCurrentTime(),
      status: 'read',
    };

    setMessages((prev) => [...prev, userMsg]);
    setCustomInput('');

    if (onBotRespond) {
      onBotRespond();
    }
  };

  // Smart natural language processing engine
  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    const userText = customInput;
    sendMessage(userText, () => {
      let reply = '';
      let logs = [1, 2];
      const lower = userText.toLowerCase().trim();

      // Greetings / Saludos
      if (
        lower.includes('hola') ||
        lower.includes('buenas') ||
        lower.includes('que tal') ||
        lower.includes('buen dia') ||
        lower.includes('buenas tardes') ||
        lower.includes('buenas noches') ||
        lower.includes('che')
      ) {
        reply = '¡Hola! 👋 ¡Qué tal! Bienvenido a Barbería Stravtech.\n\n¿En qué te puedo dar una mano hoy? Podés pedirme precios, consultar horarios, ubicaciones o agendar un turno.';
        logs = [1, 2];
      }
      // Prices & Costs / Precios
      else if (
        lower.includes('corte') ||
        lower.includes('precio') ||
        lower.includes('cuanto') ||
        lower.includes('costo') ||
        lower.includes('vale') ||
        lower.includes('tarifas') ||
        lower.includes('cobran') ||
        lower.includes('promo')
      ) {
        reply = '💈 *Precios Actualizados (UYU)*:\n\n• Corte clásico: *$650*\n• Corte + Barba: *$950*\n• Perfilado de barba: *$450*\n• Corte infantil: *$550*\n• Servicio Premium: *$1.200*\n🔥 *Promo Miércoles*: 15% OFF en Corte + Barba ($800).\n\n¿Te gustaría reservar un turno para hoy o mañana?';
        logs = [1, 2, 5];
      }
      // Payment Methods / Medios de Pago
      else if (
        lower.includes('tarjeta') ||
        lower.includes('mercadopago') ||
        lower.includes('pago') ||
        lower.includes('efectivo') ||
        lower.includes('transferencia') ||
        lower.includes('debito') ||
        lower.includes('credito') ||
        lower.includes('oca') ||
        lower.includes('visa')
      ) {
        reply = '💳 *Medios de Pago Aceptados*:\n\nAceptamos *Efectivo, MercadoPago, Transferencias Bancarias (BROU, Itaú, Santander)* y todas las tarjetas de débito y crédito (Visa, Mastercard, OCA).\n\n¿Querés reservar una cita?';
        logs = [1, 2, 3];
      }
      // Location / Directions / Parking
      else if (
        lower.includes('donde') ||
        lower.includes('direccion') ||
        lower.includes('ubicacion') ||
        lower.includes('quedan') ||
        lower.includes('estacionamiento') ||
        lower.includes('llegar')
      ) {
        reply = '📍 Estamos ubicados en *Av. 18 de Julio 1234*, entre Yaguarón y Cuareim (Centro, Montevideo).\n\n🚗 Hay estacionamiento tarifado en la puerta y un parking privado a media cuadra por Yaguarón.';
        logs = [1, 5];
      }
      // Hours / Horarios
      else if (
        lower.includes('horario') ||
        lower.includes('abierto') ||
        lower.includes('abren') ||
        lower.includes('cierran') ||
        lower.includes('sabado') ||
        lower.includes('domingo')
      ) {
        reply = '⏰ Atendemos de *Lunes a Sábados de 10:00 a 20:00 hs* continuado.\n\nContamos con 3 profesionales en simultáneo (Mateo, Bruno y Agustín).';
        logs = [1, 2];
      }
      // Booking & Availability / Turnos
      else if (
        lower.includes('turno') ||
        lower.includes('reserva') ||
        lower.includes('agendar') ||
        lower.includes('cita') ||
        lower.includes('hoy') ||
        lower.includes('mañana') ||
        lower.includes('lugar') ||
        lower.includes('disponible') ||
        lower.includes('hueco')
      ) {
        reply = '¡Buenísimo! 📅 Tengo disponibilidad en la agenda en tiempo real.\n\nElegí el servicio que querés agendar usando los mensajes predeterminados de abajo o decime cuál preferís.';
        setBookingStep(1);
        logs = [1, 2, 3, 4];
      }
      // Cancel / Reschedule
      else if (
        lower.includes('cancelar') ||
        lower.includes('cambiar') ||
        lower.includes('mover') ||
        lower.includes('reprogramar') ||
        lower.includes('no puedo')
      ) {
        reply = '¡Sin problema! La IA gestiona cancelaciones y cambios al instante sin costo 🔄.\n\nEscribime tu nombre o teléfono registrado y liberamos el turno inmediatamente.';
        logs = [1, 3, 4];
      }
      // Styles & Techniques
      else if (
        lower.includes('fade') ||
        lower.includes('degradado') ||
        lower.includes('barba') ||
        lower.includes('tijera') ||
        lower.includes('mullet') ||
        lower.includes('perfilado')
      ) {
        reply = '✂️ Realizamos todos los estilos modernos: *Skin Fade, Mid Fade, Mullet, Corte a Tijera clásico y Perfilado de barba con toalla caliente y vapor*.\n\n¿Te gustaría coordinar un horario con nuestros especialistas?';
        logs = [1, 2];
      }
      // Thanks & Gratitude
      else if (
        lower.includes('gracias') ||
        lower.includes('impecable') ||
        lower.includes('genial') ||
        lower.includes('buenisimo') ||
        lower.includes('dale') ||
        lower.includes('crack')
      ) {
        reply = '¡A las órdenes, che! 🙌 Recordá que estoy disponible 24/7 por WhatsApp para lo que necesites. ¡Te esperamos en la barbería!';
        logs = [1, 2];
      }
      // Intelligent fallback
      else {
        reply = `¡Comprendido! Entendí tu consulta sobre "${userText}".\n\nComo asistente con Inteligencia Artificial, puedo mostrarte precios, consultar la agenda de turnos o pasarte la ubicación. ¿En qué te gustaría avanzar?`;
        logs = [1, 2];
      }

      addMessageWithDelay(reply, 700, logs);
    });
  };

  // Handlers for Predetermined Quick Messages
  const handleSelectQuery = (queryText: string) => {
    let botReply = '';
    let logs = [1, 2];

    switch (queryText) {
      case '¿Cuánto cuesta un corte?':
        botReply = '💈 *Nuestros Precios Actualizados (UYU)*:\n\n• Corte clásico: *$650*\n• Corte + Barba: *$950*\n• Perfilado de barba: *$450*\n• Corte infantil: *$550*\n• Servicio Premium: *$1.200*\n\n¿Te gustaría reservar un turno para alguno de ellos?';
        logs = [1, 2, 5];
        break;
      case '¿Dónde están ubicados?':
        botReply = '📍 Estamos ubicados en *Av. 18 de Julio 1234*, entre Yaguarón y Cuareim (Centro, Montevideo).\n\n⏰ Atendemos de Lunes a Sábados de 10:00 a 20:00 hs.';
        logs = [1, 5];
        break;
      case '¿Qué horarios tienen?':
        botReply = '⏰ Abrimos de *Lunes a Sábado de 10:00 a 20:00 hs*.\n\nPodés elegir tu barbero preferido (Mateo, Bruno o Agustín) para ver sus horarios libres.';
        logs = [1, 2];
        break;
      case 'Quiero cancelar mi turno':
        botReply = '¡Entendido! Por favor decime tu nombre o número de teléfono registrado y cancelo o reprogramo tu turno inmediatamente sin costo.';
        logs = [1, 3, 4];
        break;
      case 'Quiero cambiar mi turno':
        botReply = 'Por supuesto. Decime para qué día u horario preferís mover la cita y consulto la agenda en tiempo real.';
        logs = [1, 2, 4];
        break;
      case '¿Tienen promociones?':
        botReply = '🔥 ¡Sí! Los días Miércoles tenemos *15% OFF* en el combo Corte + Barba (*$800* en lugar de $950).\n\n¿Querés reservar para este miércoles?';
        logs = [1, 2, 7];
        break;
      default:
        botReply = '¡Gracias por tu mensaje! ¿Te gustaría agendar un turno ahora mismo?';
        logs = [1, 2];
    }

    sendMessage(queryText, () => addMessageWithDelay(botReply, 700, logs));
  };

  // Step 1: Select Service
  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    const textMsg = `Hola, quisiera agendar para ${service.name} ($${service.priceUYU} UYU)`;

    sendMessage(textMsg, () => {
      const reply = `¡Excelente elección! *${service.name}* ($${service.priceUYU} UYU).\n\n¿Con qué barbero preferís atenderte?`;
      addMessageWithDelay(reply, 700, [1, 2]);
      setBookingStep(2);
    });
  };

  // Step 2: Select Barber
  const handleSelectBarber = (barber: Barber) => {
    setSelectedBarber(barber);
    const textMsg = `Prefiero cortar con ${barber.name}`;

    sendMessage(textMsg, () => {
      const reply = `Perfecto, con *${barber.name}*.\n\n¿Qué día te queda más cómodo venir?`;
      addMessageWithDelay(reply, 700, [1, 2, 3]);
      setBookingStep(3);
    });
  };

  // Step 3: Select Day
  const handleSelectDay = (day: string) => {
    setSelectedDay(day);
    const textMsg = `Para el día ${day}`;

    sendMessage(textMsg, () => {
      const reply = `Consultando la agenda para el *${day}*...\n\nEstos son los horarios libres disponibles:`;
      addMessageWithDelay(reply, 700, [1, 2]);
      setBookingStep(4);
    });
  };

  // Step 4: Select Time
  const handleSelectTime = (time: string) => {
    setSelectedTime(time);
    const textMsg = `Me sirve a las ${time} hs`;

    sendMessage(textMsg, () => {
      const reply = `¡Casi listos! Por favor confirmanos tu Nombre y número de WhatsApp (+598) para agendarte oficialmente:`;
      addMessageWithDelay(reply, 700, [1, 3]);
      setBookingStep(5);
    });
  };

  // Step 5: Confirm with Name & Phone
  const handleFinalBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;

    const textMsg = `Mis datos: ${clientName} - WhatsApp +598 ${clientPhone}`;
    const serviceName = selectedService ? selectedService.name : 'Corte + Barba';
    const barberName = selectedBarber ? selectedBarber.name : 'Mateo';

    sendMessage(textMsg, () => {
      const reply = `🎉 *¡TURNO CONFIRMADO CORRECTAMENTE!*\n\n💈 *Servicio*: ${serviceName}\n📅 *Fecha*: ${selectedDay} a las ${selectedTime} hs\n✂️ *Barbero*: ${barberName}\n👤 *Cliente*: ${clientName}\n📍 *Dirección*: Av. 18 de Julio 1234, Montevideo.\n\n📱 Te enviamos un recordatorio automático 2hs antes de tu cita. ¡Te esperamos!`;
      addMessageWithDelay(reply, 900, [1, 2, 3, 4, 5, 6, 7]);
      setBookingStep(6);
    });
  };

  // AI Pipeline explanation cards
  const pipelineSteps = [
    {
      id: 1,
      title: '1. Interpretación de mensaje',
      desc: 'Comprende el lenguaje natural uruguayo, modismos ("corte", "fades", "turnos") y la intención del cliente.',
    },
    {
      id: 2,
      title: '2. Consulta de disponibilidad',
      desc: 'Sincroniza con la agenda digital de la barbería y filtra los horarios libres de cada profesional.',
    },
    {
      id: 3,
      title: '3. Captura de datos del cliente',
      desc: 'Guarda el nombre, WhatsApp (+598), servicio y barbero preferido en la ficha técnica.',
    },
    {
      id: 4,
      title: '4. Agendamiento automático',
      desc: 'Bloquea el turno en el calendario sin superposiciones ni errores humanos.',
    },
    {
      id: 5,
      title: '5. Confirmación por WhatsApp',
      desc: 'Envía el mensaje instantáneo de confirmación con dirección y detalles del servicio.',
    },
    {
      id: 6,
      title: '6. Alerta de recordatorio',
      desc: 'Programa las alertas automáticas 24hs y 2hs antes de la cita para asegurar asistencia.',
    },
    {
      id: 7,
      title: '7. Fidelización futura',
      desc: 'Registra la visita para enviar promociones automáticas pasadas 3-4 semanas.',
    },
  ];

  return (
    <section id="demo-interactiva" className="py-20 bg-[#F6F8FB] relative border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Simulador de Chat Real
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Así conversa Stravtech por WhatsApp
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Respuestas 100% realistas en formato de texto natural de WhatsApp. Tocá un mensaje predeterminado o escribí lo que quieras.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Phone Simulator & Quick Reply Shelf */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Top Mode Selector Bar */}
            <div className="w-full max-w-[420px] flex items-center justify-between mb-3 px-1 text-xs">
              <div className="flex gap-1.5">
                <button
                  onClick={() => setActiveTab('booking')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                    activeTab === 'booking'
                      ? 'bg-[#075E54] text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Reserva Paso a Paso
                </button>
                <button
                  onClick={() => setActiveTab('questions')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                    activeTab === 'questions'
                      ? 'bg-[#075E54] text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Consultas Típicas
                </button>
              </div>

              <button
                onClick={resetDemo}
                className="inline-flex items-center gap-1 text-[#075E54] hover:underline font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            {/* REALISTIC WHATSAPP PHONE MOCKUP */}
            <div className="w-full max-w-[420px] bg-[#0B141A] p-3 rounded-[42px] shadow-2xl border-4 border-[#1F2C34] relative">
              
              {/* Phone Speaker & Camera Notch Header */}
              <div className="bg-[#075E54] text-white px-3.5 pt-4 pb-2.5 rounded-t-[30px] flex items-center justify-between shadow-xs">
                
                <div className="flex items-center gap-2.5">
                  <ArrowLeft className="w-5 h-5 cursor-pointer hover:opacity-80" />
                  
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-[#128C7E] border border-white/30 text-white font-extrabold flex items-center justify-center text-xs shadow-xs">
                      ST
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#075E54] rounded-full" />
                  </div>

                  <div>
                    <div className="font-bold text-sm leading-tight">Barbería Stravtech 💈</div>
                    <div className="text-[11px] text-teal-100 flex items-center gap-1">
                      {isTyping ? (
                        <span className="text-yellow-200 font-bold animate-pulse">escribiendo...</span>
                      ) : (
                        <span>en línea</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-white/90">
                  <Video className="w-4 h-4 cursor-pointer hover:text-white" />
                  <Phone className="w-4 h-4 cursor-pointer hover:text-white" />
                  <MoreVertical className="w-4 h-4 cursor-pointer hover:text-white" />
                </div>
              </div>

              {/* WHATSAPP CHAT WALLPAPER & MESSAGES BODY - INNER SCROLL ONLY */}
              <div
                ref={chatBodyRef}
                className="bg-[#ECE5DD] h-[440px] p-3 overflow-y-auto space-y-2.5 flex flex-col bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:14px_14px] scroll-smooth"
              >
                
                {/* Security encryption disclaimer note */}
                <div className="mx-auto my-1 bg-[#FFF5C4] text-[#856404] text-[10px] px-3 py-1 rounded-lg text-center max-w-[85%] shadow-2xs font-medium leading-tight">
                  🔒 Mensajes cifrados de extremo a extremo con IA Stravtech.
                </div>

                {messages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? 'items-end' : 'items-start'
                      } animate-in fade-in slide-in-from-bottom-2 duration-200`}
                    >
                      <div
                        className={`p-3 max-w-[88%] text-xs leading-relaxed shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] relative ${
                          isUser
                            ? 'bg-[#E7FFDB] text-[#111B21] rounded-2xl rounded-tr-xs'
                            : 'bg-white text-[#111B21] rounded-2xl rounded-tl-xs'
                        }`}
                      >
                        <div className="font-medium">{formatWhatsAppText(msg.text)}</div>
                        
                        <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-[#667781] float-right ml-3">
                          <span>{msg.timestamp}</span>
                          {isUser && (
                            <CheckCheck className="w-3.5 h-3.5 text-[#34B7F1]" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* WhatsApp Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 bg-white text-[#667781] text-xs px-3 py-2 rounded-2xl rounded-tl-xs w-fit shadow-xs border border-slate-100">
                    <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-[#128C7E] rounded-full animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[10px] text-slate-500 font-semibold">escribiendo respuesta...</span>
                  </div>
                )}
              </div>

              {/* REALISTIC WHATSAPP INPUT BAR */}
              <div className="bg-[#F0F2F5] px-2 py-2 rounded-b-[30px] border-t border-slate-200">
                <form onSubmit={handleCustomSend} className="flex items-center gap-1.5">
                  
                  <div className="flex-1 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 border border-slate-200 shadow-2xs focus-within:border-[#128C7E]">
                    <Smile className="w-4 h-4 text-slate-400 shrink-0 cursor-pointer hover:text-slate-600" />
                    
                    <input
                      type="text"
                      placeholder="Escribir un mensaje..."
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full text-xs text-[#111B21] outline-none bg-transparent placeholder-slate-400"
                    />

                    <Paperclip className="w-4 h-4 text-slate-400 shrink-0 cursor-pointer hover:text-slate-600" />
                    <Camera className="w-4 h-4 text-slate-400 shrink-0 cursor-pointer hover:text-slate-600" />
                  </div>

                  <button
                    type="submit"
                    className="w-9 h-9 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white flex items-center justify-center shrink-0 shadow-md transition-transform active:scale-90 cursor-pointer"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </form>
              </div>

            </div>

            {/* PREDETERMINED MESSAGES / QUICK REPLY SHELF BELOW PHONE */}
            <div className="w-full max-w-[420px] mt-4 bg-white p-3.5 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-2.5">
              
              <div className="flex items-center justify-between text-xs font-bold text-[#07111F]">
                <span className="flex items-center gap-1.5 text-[#075E54]">
                  <MessageSquare className="w-4 h-4 text-[#128C7E]" />
                  <span>Mensajes predeterminados para probar:</span>
                </span>
                <span className="text-[10px] bg-[#EAF1FF] text-[#155EEF] px-2 py-0.5 rounded-md font-extrabold">
                  Tocá para enviar
                </span>
              </div>

              {/* MODE 1: Step-by-Step Guided Booking */}
              {activeTab === 'booking' && (
                <div className="space-y-2">
                  
                  {/* Step 1 Services */}
                  {bookingStep === 1 && !isTyping && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Paso 1: Seleccioná un Servicio
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                        {SERVICES_LIST.map((srv) => (
                          <button
                            key={srv.id}
                            onClick={() => handleSelectService(srv)}
                            className="w-full text-left p-2 rounded-xl bg-[#F6F8FB] hover:bg-[#EAF1FF] hover:border-[#155EEF] border border-[#E2E8F0] transition-all flex items-center justify-between text-xs cursor-pointer group"
                          >
                            <div className="min-w-0">
                              <span className="font-bold text-[#07111F] group-hover:text-[#155EEF] truncate block">
                                {srv.name}
                              </span>
                              <span className="text-[10px] text-slate-500">{srv.durationMinutes} min</span>
                            </div>
                            <span className="font-black text-[#128C7E] bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                              ${srv.priceUYU}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2 Barber */}
                  {bookingStep === 2 && !isTyping && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Paso 2: Elegí tu Barbero
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {BARBERS_LIST.map((b) => (
                          <button
                            key={b.id}
                            onClick={() => handleSelectBarber(b)}
                            className="p-2 rounded-xl bg-[#F6F8FB] hover:bg-[#EAF1FF] border border-[#E2E8F0] text-center transition-all cursor-pointer space-y-1"
                          >
                            <img src={b.avatar} alt={b.name} className="w-7 h-7 rounded-full object-cover mx-auto" />
                            <div className="font-bold text-[11px] text-[#07111F] truncate">{b.name}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3 Day */}
                  {bookingStep === 3 && !isTyping && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Paso 3: Seleccioná el Día
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {['Hoy', 'Mañana', 'Viernes', 'Sábado'].map((day) => (
                          <button
                            key={day}
                            onClick={() => handleSelectDay(day)}
                            className="py-2 px-1 rounded-xl bg-[#F6F8FB] hover:bg-[#128C7E] hover:text-white font-bold text-xs border border-[#E2E8F0] transition-all text-center cursor-pointer text-[#07111F]"
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4 Time */}
                  {bookingStep === 4 && !isTyping && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Paso 4: Seleccioná Horario Disponible
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {['10:00', '11:30', '14:00', '16:30', '18:00'].map((time) => (
                          <button
                            key={time}
                            onClick={() => handleSelectTime(time)}
                            className="py-2 px-1 rounded-xl bg-[#F6F8FB] hover:bg-[#25D366] hover:text-white font-bold text-xs border border-[#E2E8F0] transition-all text-center cursor-pointer text-[#07111F]"
                          >
                            {time} hs
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 5 Form */}
                  {bookingStep === 5 && !isTyping && (
                    <form onSubmit={handleFinalBookingConfirm} className="space-y-2 bg-[#F6F8FB] p-2.5 rounded-xl border border-[#E2E8F0]">
                      <div className="text-[10px] font-bold text-slate-700">Paso 5: Confirmar con mis datos</div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Tu nombre"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-[#128C7E] outline-none"
                          required
                        />
                        <div className="flex items-center gap-1 border border-slate-300 rounded-lg px-2 py-1 bg-white">
                          <span className="text-[10px] font-bold text-emerald-700">+598</span>
                          <input
                            type="tel"
                            placeholder="099 123 456"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            className="w-full text-xs outline-none bg-transparent"
                            required
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 bg-[#128C7E] hover:bg-[#075E54] text-white font-extrabold text-xs rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>Enviar mensaje de confirmación</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}

                  {/* Step 6 Finish */}
                  {bookingStep === 6 && (
                    <div className="text-center py-2 bg-emerald-50 border border-emerald-200 rounded-xl">
                      <span className="text-xs font-bold text-emerald-800">
                        ¡Turno agendado! Podés reiniciar para probar otra conversación.
                      </span>
                    </div>
                  )}

                </div>
              )}

              {/* MODE 2: FAQ Chips */}
              {activeTab === 'questions' && (
                <div className="flex flex-wrap gap-1.5">
                  {[
                    '¿Cuánto cuesta un corte?',
                    '¿Dónde están ubicados?',
                    '¿Qué horarios tienen?',
                    '¿Aceptan MercadoPago o tarjeta?',
                    'Quiero cancelar mi turno',
                    'Quiero cambiar mi turno',
                    '¿Tienen promociones?',
                    '¿Tienen estacionamiento?',
                  ].map((query, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectQuery(query)}
                      className="text-left px-2.5 py-1.5 rounded-xl bg-[#F6F8FB] hover:bg-[#EAF1FF] hover:text-[#155EEF] border border-[#E2E8F0] text-xs font-medium transition-all cursor-pointer shadow-2xs"
                    >
                      {query}
                    </button>
                  ))}
                </div>
              )}

            </div>

          </div>

          {/* Right Column: AI Internal Pipeline Panel */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-[#E2E8F0] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-[#07111F] text-lg flex items-center gap-2">
                  <Bot className="w-5 h-5 text-[#155EEF]" />
                  <span>Respuesta interna de la IA</span>
                </h3>
                <span className="text-[10px] font-bold bg-emerald-100 text-[#075E54] px-2.5 py-1 rounded-full border border-emerald-300">
                  100% Automático
                </span>
              </div>
              
              <p className="text-xs text-[#64748B] mb-5 leading-relaxed">
                A medida que el cliente envía mensajes en WhatsApp, el sistema ejecuta estas acciones en segundo plano:
              </p>

              <div className="space-y-2.5">
                {pipelineSteps.map((step) => {
                  const isActive = activeLogs.includes(step.id);
                  return (
                    <div
                      key={step.id}
                      className={`p-3.5 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-[#F6F8FB] border-[#155EEF] shadow-xs translate-x-1'
                          : 'bg-white border-slate-100 opacity-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                            isActive
                              ? 'bg-[#155EEF] text-white shadow-xs'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {step.id}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-bold text-xs ${isActive ? 'text-[#07111F]' : 'text-slate-600'}`}>
                            {step.title}
                          </div>
                          <div className="text-[11px] text-[#64748B] leading-tight mt-0.5">
                            {step.desc}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
