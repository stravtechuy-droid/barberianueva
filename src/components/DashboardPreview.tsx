import React, { useState } from 'react';
import { MOCK_CALENDAR_APPOINTMENTS, MOCK_CAMPAIGN } from '../data/mockData';
import {
  Calendar as CalendarIcon,
  MessageSquare,
  Users,
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  TrendingUp,
  BarChart2,
  ChevronRight,
  Search,
  Filter
} from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'chats' | 'campaigns'>('calendar');

  const recentChats = [
    { name: 'Martín Rodríguez', service: 'Corte + Barba', time: 'Hace 5m', status: 'Turno confirmado', badgeColor: 'bg-emerald-100 text-emerald-800' },
    { name: 'Lucas Pereira', service: 'Corte clásico', time: 'Hace 18m', status: 'Esperando respuesta', badgeColor: 'bg-amber-100 text-amber-800' },
    { name: 'Joaquín Silva', service: 'Perfilado de barba', time: 'Hace 42m', status: 'Solicitud atendida', badgeColor: 'bg-[#EAF1FF] text-[#155EEF]' },
    { name: 'Diego Fernández', service: 'Servicio premium', time: 'Hace 1h', status: 'Recordatorio enviado', badgeColor: 'bg-[#25D366]/20 text-[#075E54]' },
  ];

  return (
    <section className="py-20 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF1FF] text-[#155EEF] text-xs font-bold uppercase tracking-wider">
            Panel de Administración
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07111F] tracking-tight">
            Todo organizado en un solo lugar
          </h2>
          <p className="text-[#64748B] text-base sm:text-lg">
            Gestión en tiempo real de tus reservas, clientes, barberos y campañas de WhatsApp desde un dashboard limpio y moderno.
          </p>
        </div>

        {/* Outer Dashboard Frame Mockup */}
        <div className="bg-[#07111F] p-3 sm:p-5 rounded-3xl shadow-2xl border border-slate-800">
          
          {/* Dashboard Header Bar */}
          <div className="bg-[#0D1B2A] rounded-2xl p-4 mb-4 flex flex-wrap items-center justify-between gap-4 border border-slate-800 text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#155EEF] flex items-center justify-center font-black text-xs">
                ST
              </div>
              <div>
                <div className="font-extrabold text-sm flex items-center gap-2">
                  Stravtech Barber - Sucursal Centro
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                </div>
                <div className="text-xs text-slate-400">Montevideo, Uruguay • En vivo</div>
              </div>
            </div>

            {/* Dashboard Tabs */}
            <div className="flex items-center gap-1.5 bg-[#07111F] p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('calendar')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'calendar' ? 'bg-[#155EEF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Calendario
              </button>
              <button
                onClick={() => setActiveTab('chats')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'chats' ? 'bg-[#155EEF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Chats IA
              </button>
              <button
                onClick={() => setActiveTab('campaigns')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'campaigns' ? 'bg-[#155EEF] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Campañas
              </button>
            </div>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-4">
            <div className="bg-[#0D1B2A] p-3.5 rounded-2xl border border-slate-800 text-white space-y-1">
              <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                <span>Turnos de Hoy</span>
                <CalendarIcon className="w-4 h-4 text-[#155EEF]" />
              </div>
              <div className="text-2xl font-black text-white">18</div>
              <div className="text-[10px] text-emerald-400 font-semibold">100% de ocupación</div>
            </div>

            <div className="bg-[#0D1B2A] p-3.5 rounded-2xl border border-slate-800 text-white space-y-1">
              <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                <span>Confirmados</span>
                <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
              </div>
              <div className="text-2xl font-black text-[#25D366]">15</div>
              <div className="text-[10px] text-slate-400">Sin riesgo de falta</div>
            </div>

            <div className="bg-[#0D1B2A] p-3.5 rounded-2xl border border-slate-800 text-white space-y-1">
              <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                <span>Pendientes</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-black text-amber-400">2</div>
              <div className="text-[10px] text-slate-400">Recordatorio enviado</div>
            </div>

            <div className="bg-[#0D1B2A] p-3.5 rounded-2xl border border-slate-800 text-white space-y-1">
              <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                <span>Cancelados</span>
                <XCircle className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-2xl font-black text-rose-400">1</div>
              <div className="text-[10px] text-slate-400">Reocupado x la IA</div>
            </div>

            <div className="bg-[#0D1B2A] p-3.5 rounded-2xl border border-slate-800 text-white space-y-1 col-span-2 sm:col-span-1">
              <div className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                <span>Mensajes por IA</span>
                <Sparkles className="w-4 h-4 text-[#155EEF]" />
              </div>
              <div className="text-2xl font-black text-[#155EEF]">84</div>
              <div className="text-[10px] text-emerald-400 font-semibold">0 minutos de tu tiempo</div>
            </div>
          </div>

          {/* Main Content Body */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 overflow-x-auto min-h-[380px]">
            
            {/* VIEW 1: WEEKLY CALENDAR */}
            {activeTab === 'calendar' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#07111F] font-bold pb-2 border-b border-slate-200">
                  <span className="text-sm font-extrabold text-[#07111F]">Agenda Semanal - Barberos</span>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#155EEF]" />
                    <span>Confirmado</span>
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span>Pendiente</span>
                  </div>
                </div>

                {/* Calendar Days Columns */}
                <div className="grid grid-cols-6 gap-2 min-w-[650px]">
                  {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'].map((day) => {
                    const dayAppointments = MOCK_CALENDAR_APPOINTMENTS.filter((a) => a.day === day);
                    return (
                      <div key={day} className="bg-[#F6F8FB] p-2.5 rounded-xl border border-[#E2E8F0] space-y-2">
                        <div className="font-extrabold text-xs text-center text-[#07111F] pb-1 border-b border-slate-200">
                          {day}
                        </div>
                        <div className="space-y-1.5">
                          {dayAppointments.length > 0 ? (
                            dayAppointments.map((app) => (
                              <div
                                key={app.id}
                                className={`p-2 rounded-lg text-[10px] font-semibold border space-y-0.5 ${
                                  app.status === 'confirmed'
                                    ? 'bg-[#EAF1FF] border-[#155EEF]/30 text-[#07111F]'
                                    : 'bg-amber-50 border-amber-200 text-amber-900'
                                }`}
                              >
                                <div className="font-black text-[#155EEF]">{app.time} hs</div>
                                <div className="truncate font-bold">{app.clientName}</div>
                                <div className="text-[9px] text-slate-500 truncate">{app.service}</div>
                                <div className="text-[9px] text-slate-400">💈 {app.barber}</div>
                              </div>
                            ))
                          ) : (
                            <div className="text-[10px] text-slate-400 text-center py-4 italic">Sin turnos</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* VIEW 2: RECENT CHATS LIST */}
            {activeTab === 'chats' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm font-extrabold text-[#07111F] pb-2 border-b border-slate-200">
                  <span>Conversaciones Atendidas por Inteligencia Artificial</span>
                  <span className="text-xs text-[#64748B]">Sincronizado con WhatsApp</span>
                </div>

                <div className="space-y-2">
                  {recentChats.map((chat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F6F8FB] hover:bg-white transition-all flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#25D366]/20 text-[#075E54] font-bold flex items-center justify-center text-xs">
                          WA
                        </div>
                        <div>
                          <div className="font-extrabold text-xs text-[#07111F]">{chat.name}</div>
                          <div className="text-[11px] text-[#64748B]">{chat.service}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${chat.badgeColor}`}>
                          {chat.status}
                        </span>
                        <span className="text-[10px] text-slate-400">{chat.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 3: CAMPAIGNS ANALYTICS */}
            {activeTab === 'campaigns' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm font-extrabold text-[#07111F] pb-2 border-b border-slate-200">
                  <span>Campaña Activa: {MOCK_CAMPAIGN.name}</span>
                  <span className="text-xs font-bold bg-[#25D366]/20 text-[#075E54] px-2.5 py-1 rounded-full">
                    Enviada con éxito
                  </span>
                </div>

                <div className="bg-[#F6F8FB] p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                  <div className="font-bold text-[#07111F]">Mensaje transmitido a clientes:</div>
                  <p className="p-3 bg-white rounded-lg border border-slate-200 text-slate-700 italic">
                    "{MOCK_CAMPAIGN.messageText}"
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-[#EAF1FF] p-3 rounded-xl border border-[#155EEF]/20 text-center">
                    <div className="text-[10px] font-bold text-[#155EEF]">Enviados</div>
                    <div className="text-xl font-black text-[#07111F]">{MOCK_CAMPAIGN.sentCount}</div>
                  </div>
                  <div className="bg-[#EAF1FF] p-3 rounded-xl border border-[#155EEF]/20 text-center">
                    <div className="text-[10px] font-bold text-[#155EEF]">Leídos</div>
                    <div className="text-xl font-black text-[#07111F]">{MOCK_CAMPAIGN.readCount}</div>
                  </div>
                  <div className="bg-[#EAF1FF] p-3 rounded-xl border border-[#155EEF]/20 text-center">
                    <div className="text-[10px] font-bold text-[#155EEF]">Respuestas</div>
                    <div className="text-xl font-black text-[#07111F]">{MOCK_CAMPAIGN.replyCount}</div>
                  </div>
                  <div className="bg-[#25D366]/20 p-3 rounded-xl border border-[#25D366]/30 text-center">
                    <div className="text-[10px] font-bold text-[#075E54]">Reservas Generadas</div>
                    <div className="text-xl font-black text-[#075E54]">{MOCK_CAMPAIGN.bookingsCount}</div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
