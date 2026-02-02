export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verificar-email',
  DASHBOARD: '/dashboard',
  PROFILE: '/perfil',
} as const;

export const ROLE_LABELS = {
  ADMIN: 'Administrador',
  VENDEDOR: 'Vendedor',
  COMPRADOR: 'Comprador',
  OPERADOR: 'Operador',
} as const;

export const ROLE_DESCRIPTIONS = {
  ADMIN: 'Gestión completa del sistema, auditoría y logs',
  VENDEDOR: 'Propietarios que ofrecen terrenos en venta/alquiler',
  COMPRADOR: 'Empresas inversoras que buscan terrenos en la ZEEP',
  OPERADOR: 'Administrador de la ZEEP (control de accesos, servicios, compliance)',
} as const;
