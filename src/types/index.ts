export enum UserRole {
  ADMIN = 'ADMIN',
  VENDEDOR = 'VENDEDOR',
  COMPRADOR = 'COMPRADOR',
  OPERADOR = 'OPERADOR'
}

export enum UserEstado {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  SUSPENDIDO = 'SUSPENDIDO'
}

export interface User {
  id: number;
  email: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  dni?: string;
  rol: UserRole;
  email_verificado: boolean;
  estado: UserEstado;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface RegisterData {
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  dni?: string;
  rol: UserRole;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: any[];
}
