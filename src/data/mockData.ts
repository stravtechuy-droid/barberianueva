import {
  Service,
  Barber,
  FeatureAutomation,
  TimelineReminder,
  FAQItem,
  Testimonial,
  CampaignData,
  CalendarAppointment
} from '../types';

export const SERVICES_LIST: Service[] = [
  {
    id: 'corte-clasico',
    name: 'Corte clásico',
    priceUYU: 650,
    durationMinutes: 30,
    description: 'Corte tradicional o moderno con lavado y peinado final.',
  },
  {
    id: 'corte-barba',
    name: 'Corte + barba',
    priceUYU: 950,
    durationMinutes: 45,
    description: 'Servicio completo de corte con perfilado y ritual de barba.',
    popular: true,
  },
  {
    id: 'perfilado-barba',
    name: 'Perfilado de barba',
    priceUYU: 450,
    durationMinutes: 20,
    description: 'Alineado a navaja, hidratación y toalla caliente.',
  },
  {
    id: 'corte-infantil',
    name: 'Corte infantil',
    priceUYU: 550,
    durationMinutes: 30,
    description: 'Atención especial para niños hasta 12 años.',
  },
  {
    id: 'servicio-premium',
    name: 'Servicio premium',
    priceUYU: 1200,
    durationMinutes: 60,
    description: 'Corte, barba, masaje capilar, limpieza facial y bebida.',
  },
];

export const BARBERS_LIST: Barber[] = [
  {
    id: 'cualquiera',
    name: 'Cualquier profesional',
    role: 'Primer disponible',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    specialty: 'Asignación automática rápida',
  },
  {
    id: 'nicolas',
    name: 'Nicolás',
    role: 'Barbero Senior',
    avatar: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=150&q=80',
    specialty: 'Especialista en Fades y Degradados',
  },
  {
    id: 'mateo',
    name: 'Mateo',
    role: 'Especialista en Barba',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    specialty: 'Diseño de barba a navaja',
  },
  {
    id: 'santiago',
    name: 'Santiago',
    role: 'Stylist & Barber',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    specialty: 'Cortes clásicos y tijera',
  },
];

export const AUTOMATIONS_LIST: FeatureAutomation[] = [
  {
    id: 'atencion-247',
    title: 'Atención automática',
    description: 'Responde consultas frecuentes sobre precios, ubicación y servicios las 24 horas sin demora.',
    category: 'atencion',
    icon: 'MessageSquareText',
  },
  {
    id: 'agenda-turnos',
    title: 'Agenda de turnos',
    description: 'Permite que tus clientes reserven, cancelen y reprogramen citas solos directamente por WhatsApp.',
    category: 'agendamiento',
    icon: 'CalendarCheck2',
  },
  {
    id: 'disponibilidad-real',
    title: 'Disponibilidad en tiempo real',
    description: 'Muestra únicamente los horarios que están libres en la agenda de cada barbero.',
    category: 'agendamiento',
    icon: 'Clock',
  },
  {
    id: 'recordatorios-auto',
    title: 'Recordatorios automáticos',
    description: 'Envía alertas por WhatsApp 24h y 2h antes de cada cita para reducir ausencias y ausentismo.',
    category: 'atencion',
    icon: 'BellRing',
  },
  {
    id: 'confirmacion-asistencia',
    title: 'Confirmación de asistencia',
    description: 'Pregunta activamente al cliente si asistirá a su turno para liberar lugares si se cancela.',
    category: 'atencion',
    icon: 'CheckCircle2',
  },
  {
    id: 'campanas-whatsapp',
    title: 'Campañas por WhatsApp',
    description: 'Comunicá promociones, combos especiales y novedades a tus clientes anteriores en pocos clics.',
    category: 'marketing',
    icon: 'Send',
  },
  {
    id: 'recuperacion-clientes',
    title: 'Recuperación de clientes',
    description: 'Detecta automáticamente a quienes no reservan hace varias semanas y les envía un incentivo suave.',
    category: 'marketing',
    icon: 'UserCheck',
  },
  {
    id: 'promo-ultimo-momento',
    title: 'Promociones de último momento',
    description: 'Llena huecos o cancelaciones repentinas notificando a clientes interesados en ese horario.',
    category: 'marketing',
    icon: 'Zap',
  },
  {
    id: 'base-datos',
    title: 'Base de datos de clientes',
    description: 'Guarda nombre, teléfono, servicio preferido y fecha de última visita organizadamente.',
    category: 'gestion',
    icon: 'Database',
  },
  {
    id: 'respuestas-personalizadas',
    title: 'Respuestas personalizadas',
    description: 'Adapta el vocabulario, las expresiones y los precios exactos al tono y personalidad de tu barbería.',
    category: 'atencion',
    icon: 'Sparkles',
  },
  {
    id: 'multiples-profesionales',
    title: 'Múltiples profesionales',
    description: 'Organiza horarios, descansos y agendas independientes para cada uno de tus barberos.',
    category: 'gestion',
    icon: 'Users',
  },
  {
    id: 'reportes-actividad',
    title: 'Reportes de actividad',
    description: 'Muestra estadísticas de consultas, reservas, cancelaciones y clientes recuperados por el sistema.',
    category: 'gestion',
    icon: 'BarChart3',
  },
];

export const TIMELINE_REMINDERS: TimelineReminder[] = [
  {
    timing: 'Inmediatamente después de reservar',
    title: 'Confirmación instantánea',
    messageText: '¡Hola, Martín! 👋 Tu turno para Corte + Barba quedó confirmado para el viernes a las 16:30 con Mateo. Nos vemos en Av. 18 de Julio 1234.',
    icon: 'CheckCheck',
    note: 'Genera tranquilidad en el cliente y fija el compromiso.',
  },
  {
    timing: '24 horas antes del turno',
    title: 'Recordatorio + Confirmación de asistencia',
    messageText: '¡Hola, Martín! Te recordamos que mañana viernes a las 16:30 tenés tu turno reservado en la barbería. ¿Nos confirmás tu asistencia?',
    buttons: ['Confirmar asistencia', 'Cambiar horario', 'Cancelar turno'],
    icon: 'Calendar',
    note: 'Si el cliente cancela, la IA libera el turno automáticamente para otro cliente.',
  },
  {
    timing: '2 horas antes de la cita',
    title: 'Ubicación y última alerta',
    messageText: '¡Te esperamos hoy a las 16:30! ✂️ Dirección: 18 de Julio 1234, Montevideo. Te dejamos el link a Google Maps para llegar fácil.',
    icon: 'MapPin',
    note: 'Elimina llegadas tarde y demoras por no encontrar el local.',
  },
  {
    timing: '2 horas después de la visita',
    title: 'Encuesta de satisfacción & fidelización',
    messageText: '¡Gracias por visitarnos hoy, Martín! 🙌 ¿Qué tal estuvo tu experiencia con Mateo?',
    buttons: ['Excelente ⭐⭐⭐⭐⭐', 'Buena 👍', 'Quiero dejar una reseña'],
    icon: 'HeartHandshake',
    note: 'También puede recomendar el próximo corte según la frecuencia de cada cliente.',
  },
];

export const MOCK_CALENDAR_APPOINTMENTS: CalendarAppointment[] = [
  { id: '1', time: '10:00', day: 'Lunes', clientName: 'Martín Rodríguez', service: 'Corte clásico', barber: 'Nicolás', status: 'confirmed' },
  { id: '2', time: '11:30', day: 'Lunes', clientName: 'Lucas Pereira', service: 'Corte + Barba', barber: 'Mateo', status: 'confirmed' },
  { id: '3', time: '14:00', day: 'Martes', clientName: 'Joaquín Silva', service: 'Perfilado de barba', barber: 'Santiago', status: 'confirmed' },
  { id: '4', time: '16:30', day: 'Miércoles', clientName: 'Diego Fernández', service: 'Servicio premium', barber: 'Nicolás', status: 'confirmed' },
  { id: '5', time: '18:00', day: 'Miércoles', clientName: 'Andrés Castro', service: 'Corte clásico', barber: 'Santiago', status: 'confirmed' },
  { id: '6', time: '11:00', day: 'Jueves', clientName: 'Gonzalo Méndez', service: 'Corte + Barba', barber: 'Mateo', status: 'confirmed' },
  { id: '7', time: '15:30', day: 'Viernes', clientName: 'Rodrigo Olivera', service: 'Corte infantil', barber: 'Nicolás', status: 'pending' },
  { id: '8', time: '17:00', day: 'Viernes', clientName: 'Federico Rossi', service: 'Servicio premium', barber: 'Santiago', status: 'confirmed' },
  { id: '9', time: '10:30', day: 'Sábado', clientName: 'Ezequiel Varela', service: 'Corte + Barba', barber: 'Mateo', status: 'confirmed' },
];

export const MOCK_CAMPAIGN: CampaignData = {
  name: 'Promo de miércoles',
  messageText: '¡Hola! Este miércoles tenés 15% de descuento en corte y barba en Stravtech Barber. Reservá tu horario antes de que se complete la agenda.',
  sentCount: 328,
  readCount: 251,
  replyCount: 46,
  bookingsCount: 19,
  conversionRate: '5.8%',
};

export const FAQ_LIST: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿El chatbot reemplaza mi WhatsApp?',
    answer: 'No. Se integra directamente al canal de atención de WhatsApp de tu barbería y automatiza las consultas repetitivas. En cualquier momento podés intervenir manualmente o recibir una notificación si un cliente pide hablar con una persona.',
  },
  {
    id: 'faq-2',
    question: '¿Puede hablar como habla mi barbería?',
    answer: 'Sí, totalmente. Se configura el tono, las expresiones (por ejemplo: vos, che, maestro, los nombres de tus barberos), los servicios específicos, los precios y las respuestas según la personalidad de cada negocio.',
  },
  {
    id: 'faq-3',
    question: '¿Puede reservar con diferentes barberos?',
    answer: 'Sí. El asistente muestra la lista de profesionales, consulta la disponibilidad en tiempo real de cada uno y registra la reserva en la agenda correspondiente del barbero seleccionado.',
  },
  {
    id: 'faq-4',
    question: '¿Puede cancelar o cambiar turnos?',
    answer: 'Sí. Si un cliente no puede asistir, puede pedir cancelar o reprogramar directamente desde la misma charla de WhatsApp. El sistema libera el horario para que otro cliente pueda ocuparlo.',
  },
  {
    id: 'faq-5',
    question: '¿Envía recordatorios?',
    answer: 'Sí. Se pueden programar confirmaciones y recordatorios automáticos (por ejemplo, 24h y 2h antes) para que el cliente confirme su asistencia y no se olvide de la cita.',
  },
  {
    id: 'faq-6',
    question: '¿Puedo enviar promociones?',
    answer: 'Sí. Podes crear y enviar campañas masivas o segmentadas por WhatsApp a grupos de clientes anteriores, respetando permisos, preferencias y la normativa vigente.',
  },
  {
    id: 'faq-7',
    question: '¿Qué ocurre cuando el bot no sabe responder?',
    answer: 'Cuando el chatbot recibe una pregunta fuera de su configuración, pide amablemente más detalles o deriva la conversación al dueño/administrador notificándote en tiempo real.',
  },
  {
    id: 'faq-8',
    question: '¿Funciona fuera del horario de la barbería?',
    answer: 'Sí, las 24 horas de los 7 días de la semana. Un cliente puede escribir un domingo a las 11 de la noche y agendar su turno para el martes sin que vos tengas que tocar el celular.',
  },
  {
    id: 'faq-9',
    question: '¿Cuánto demora la implementación?',
    answer: 'El tiempo depende de la cantidad de servicios, profesionales e integraciones necesarias. Luego de la evaluación inicial se presenta un plan de implementación claro y personalizado.',
  },
  {
    id: 'faq-10',
    question: '¿Necesito conocimientos técnicos?',
    answer: 'Para nada. Stravtech configura todo el sistema por vos y te entrega un panel súper intuitivo para gestionar tu barbería en minutos.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'Antes respondía mensajes entre corte y corte. Ahora los clientes pueden reservar sin que yo tenga que dejar de trabajar.',
    name: 'Federico',
    role: 'Propietario de barbería',
    location: 'Montevideo',
    metrics: '+35% reservas fuera de horario',
  },
  {
    id: 'test-2',
    quote: 'Los recordatorios nos ayudaron a organizar mejor la agenda y a reducir las confusiones con los horarios.',
    name: 'Matías',
    role: 'Barbero independiente',
    location: 'Maldonado',
    metrics: '-80% faltas a los turnos',
  },
  {
    id: 'test-3',
    quote: 'Lo que más me gusta es poder comunicar promociones a clientes que ya vinieron y llenar los días tranquilos en minutos.',
    name: 'Santiago',
    role: 'Administrador de barbería',
    location: 'Canelones',
    metrics: '19 reservas extras por semana',
  },
];

export const USE_CASES = [
  {
    title: 'Cliente nuevo',
    desc: 'Pregunta precios, ubicación y disponibilidad por primera vez. El bot responde al instante con imágenes, catálogo de servicios y lo guía amablemente hasta agendar su primer turno.',
    icon: 'UserPlus',
    tag: 'Fidelización',
  },
  {
    title: 'Cliente frecuente',
    desc: 'El sistema reconoce su nombre e historial, le consulta si desea agendar su servicio habitual ("¿Corte + Barba con Mateo?") y le ofrece directamente los horarios libres.',
    icon: 'UserCheck',
    tag: 'Agilidad',
  },
  {
    title: 'Horario completo',
    desc: 'Si el barbero no tiene disponibilidad a la hora solicitada, el chatbot le ofrece alternativas cercanas o la posibilidad de anotarse en lista de espera ante una cancelación.',
    icon: 'Clock',
    tag: 'Optimización',
  },
  {
    title: 'Cancelación inesperada',
    desc: 'El cliente avisa que no puede ir. El chatbot libera el turno en la agenda automáticamente y envía una notificación rápida a clientes que buscaban lugar ese día.',
    icon: 'RotateCcw',
    tag: 'Recuperación',
  },
  {
    title: 'Horario vacío en la semana',
    desc: 'Se detectan huecos los martes de tarde. La barbería lanza una micro-campaña de WhatsApp con 10% OFF para esa franja y llena la agenda en menos de 2 horas.',
    icon: 'TrendingUp',
    tag: 'Ventas',
  },
  {
    title: 'Cliente inactivo (+30 días)',
    desc: 'El sistema identifica clientes que hace más de 4 semanas no se cortan el pelo y les envía un mensaje personalizado recordándoles que ya es hora de renovar el look.',
    icon: 'History',
    tag: 'Re-engagement',
  },
];
