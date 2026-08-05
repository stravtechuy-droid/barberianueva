export interface Service {
  id: string;
  name: string;
  priceUYU: number;
  durationMinutes: number;
  description: string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  avatar: string;
  specialty: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
  buttons?: { label: string; action: string; payload?: any }[];
  card?: {
    title: string;
    subtitle: string;
    badge?: string;
    details?: string;
  };
}

export interface BookingState {
  serviceId?: string;
  barberId?: string;
  date?: string;
  time?: string;
  clientName?: string;
  clientPhone?: string;
}

export interface AutomationStep {
  id: number;
  title: string;
  description: string;
  iconName: string;
  detail: string;
}

export interface FeatureAutomation {
  id: string;
  title: string;
  description: string;
  category: 'atencion' | 'agendamiento' | 'marketing' | 'gestion';
  icon: string;
}

export interface TimelineReminder {
  timing: string;
  title: string;
  messageText: string;
  buttons?: string[];
  note?: string;
  icon: string;
}

export interface DashboardMetric {
  todayTotal: number;
  confirmed: number;
  pending: number;
  cancelled: number;
  aiResponded: number;
}

export interface CalendarAppointment {
  id: string;
  time: string;
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado';
  clientName: string;
  service: string;
  barber: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface CampaignData {
  name: string;
  messageText: string;
  sentCount: number;
  readCount: number;
  replyCount: number;
  bookingsCount: number;
  conversionRate: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  location: string;
  metrics: string;
}

export interface DemoFormData {
  name: string;
  barberShopName: string;
  whatsapp: string;
  barberCount: string;
}
