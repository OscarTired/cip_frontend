import api from './api';

export interface Terreno {
  id: number;
  titulo: string;
  descripcion?: string;
  area_m2: number;
  precio_total: number;
  precio_m2?: number;
  direccion?: string;
  distrito: string;
  provincia: string;
  departamento: string;
  coordenadas_lat?: number;
  coordenadas_lng?: number;
  zonificacion: string;
  servicios_disponibles?: string[];
  caracteristicas?: object;
  estado_legal: string;
  partida_registral?: string;
  codigo_catastral?: string;
  verificado: boolean;
  propietario_id: number;
  estado: string;
  tipo_oferta: string;
  imagenes?: string[];
  visitas: number;
  favoritos: number;
  createdAt: string;
  updatedAt: string;
  propietario?: {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    telefono?: string;
  };
}

export interface TerrenoFilters {
  page?: number;
  limit?: number;
  estado?: string;
  zonificacion?: string;
  tipo_oferta?: string;
  precio_min?: number;
  precio_max?: number;
  area_min?: number;
  area_max?: number;
  distrito?: string;
  verificado?: boolean;
  busqueda?: string;
  ordenar?: string;
  orden?: 'ASC' | 'DESC';
}

export interface TerrenoCreateData {
  titulo: string;
  descripcion?: string;
  area_m2: number;
  precio_total: number;
  direccion?: string;
  distrito: string;
  provincia?: string;
  departamento?: string;
  coordenadas_lat?: number;
  coordenadas_lng?: number;
  zonificacion: string;
  servicios_disponibles?: string[];
  caracteristicas?: object;
  estado_legal?: string;
  partida_registral?: string;
  codigo_catastral?: string;
  tipo_oferta?: string;
  imagenes?: string[];
  documentos?: object[];
  video_url?: string;
}

export interface PaginatedResponse<T> {
  terrenos: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export const terrenoService = {
  async getTerrenos(filters: TerrenoFilters = {}): Promise<PaginatedResponse<Terreno>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });
    const response = await api.get(`/terrenos?${params.toString()}`);
    return response.data.data;
  },

  async getTerrenoById(id: number): Promise<Terreno> {
    const response = await api.get(`/terrenos/${id}`);
    return response.data.data;
  },

  async createTerreno(data: TerrenoCreateData): Promise<Terreno> {
    const response = await api.post('/terrenos', data);
    return response.data.data;
  },

  async updateTerreno(id: number, data: Partial<TerrenoCreateData>): Promise<Terreno> {
    const response = await api.put(`/terrenos/${id}`, data);
    return response.data.data;
  },

  async deleteTerreno(id: number): Promise<void> {
    await api.delete(`/terrenos/${id}`);
  },

  async getMisTerrenos(filters: TerrenoFilters = {}): Promise<PaginatedResponse<Terreno>> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    });
    const response = await api.get(`/terrenos/usuario/mis-terrenos?${params.toString()}`);
    return response.data.data;
  },

  async verificarTerreno(id: number): Promise<Terreno> {
    const response = await api.patch(`/terrenos/${id}/verificar`);
    return response.data.data;
  },

  async getEstadisticas(): Promise<any> {
    const response = await api.get('/terrenos/estadisticas');
    return response.data.data;
  },
};

export default terrenoService;
