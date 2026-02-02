import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, LogOut, ArrowLeft, Save, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { useAuth } from '../hooks/useAuth';
import { terrenoService, TerrenoCreateData } from '../services/terrenoService';

const ZONIFICACIONES = [
  { value: 'I-1', label: 'I-1 (Industria Elemental)' },
  { value: 'I-2', label: 'I-2 (Industria Liviana)' },
  { value: 'I-3', label: 'I-3 (Gran Industria)' },
  { value: 'I-4', label: 'I-4 (Industria Pesada)' },
  { value: 'ZHR', label: 'ZHR (Zona Habilitación Recreacional)' },
  { value: 'COMERCIAL', label: 'Comercial' },
  { value: 'MIXTO', label: 'Mixto' },
];

const ESTADOS_LEGALES = [
  { value: 'SANEADO', label: 'Saneado' },
  { value: 'EN_PROCESO', label: 'En Proceso de Saneamiento' },
  { value: 'LITIGIO', label: 'En Litigio' },
  { value: 'SIN_SANEAR', label: 'Sin Sanear' },
];

const TIPOS_OFERTA = [
  { value: 'VENTA', label: 'Venta' },
  { value: 'ALQUILER', label: 'Alquiler' },
  { value: 'AMBOS', label: 'Venta o Alquiler' },
];

const SERVICIOS = ['Agua', 'Luz', 'Desagüe', 'Gas Natural', 'Internet', 'Acceso Pavimentado'];

export default function NuevoTerreno() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState<string[]>([]);
  
  const [formData, setFormData] = useState<TerrenoCreateData>({
    titulo: '',
    descripcion: '',
    area_m2: 0,
    precio_total: 0,
    direccion: '',
    distrito: 'Chancay',
    provincia: 'Huaral',
    departamento: 'Lima',
    coordenadas_lat: undefined,
    coordenadas_lng: undefined,
    zonificacion: 'I-2',
    estado_legal: 'EN_PROCESO',
    tipo_oferta: 'VENTA',
    partida_registral: '',
    codigo_catastral: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['area_m2', 'precio_total', 'coordenadas_lat', 'coordenadas_lng'].includes(name)
        ? (value === '' ? undefined : Number(value))
        : value
    }));
  };

  const toggleServicio = (servicio: string) => {
    setServiciosSeleccionados(prev =>
      prev.includes(servicio)
        ? prev.filter(s => s !== servicio)
        : [...prev, servicio]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const dataToSend = {
        ...formData,
        servicios_disponibles: serviciosSeleccionados,
      };
      await terrenoService.createTerreno(dataToSend);
      navigate('/mis-terrenos');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear el terreno');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">SMART CHANCAY</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user.nombre} {user.apellido}</span>
            <Button variant="ghost" size="icon" onClick={logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/mis-terrenos')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Publicar Terreno</h1>
            <p className="text-gray-600">Completa la información de tu terreno</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Información básica */}
          <Card>
            <CardHeader>
              <CardTitle>Información Básica</CardTitle>
              <CardDescription>Datos principales del terreno</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Título *</label>
                <Input
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                  placeholder="Ej: Terreno Industrial 5,000 m² en Chancay"
                  required
                  minLength={5}
                  maxLength={200}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion || ''}
                  onChange={handleChange}
                  placeholder="Describe las características del terreno..."
                  className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm"
                  rows={4}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Área (m²) *</label>
                  <Input
                    type="number"
                    name="area_m2"
                    value={formData.area_m2 || ''}
                    onChange={handleChange}
                    placeholder="5000"
                    required
                    min={1}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Precio Total (USD) *</label>
                  <Input
                    type="number"
                    name="precio_total"
                    value={formData.precio_total || ''}
                    onChange={handleChange}
                    placeholder="500000"
                    required
                    min={1}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Tipo de Oferta *</label>
                  <select
                    name="tipo_oferta"
                    value={formData.tipo_oferta}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    {TIPOS_OFERTA.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Zonificación *</label>
                  <select
                    name="zonificacion"
                    value={formData.zonificacion}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    {ZONIFICACIONES.map(z => (
                      <option key={z.value} value={z.value}>{z.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ubicación */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Ubicación
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Dirección</label>
                <Input
                  name="direccion"
                  value={formData.direccion || ''}
                  onChange={handleChange}
                  placeholder="Av. Principal, Mz. A Lt. 1"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Distrito *</label>
                  <Input
                    name="distrito"
                    value={formData.distrito}
                    onChange={handleChange}
                    placeholder="Chancay"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Provincia</label>
                  <Input
                    name="provincia"
                    value={formData.provincia || ''}
                    onChange={handleChange}
                    placeholder="Huaral"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Departamento</label>
                  <Input
                    name="departamento"
                    value={formData.departamento || ''}
                    onChange={handleChange}
                    placeholder="Lima"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Latitud</label>
                  <Input
                    type="number"
                    step="any"
                    name="coordenadas_lat"
                    value={formData.coordenadas_lat || ''}
                    onChange={handleChange}
                    placeholder="-11.5697"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Longitud</label>
                  <Input
                    type="number"
                    step="any"
                    name="coordenadas_lng"
                    value={formData.coordenadas_lng || ''}
                    onChange={handleChange}
                    placeholder="-77.2700"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Estado Legal */}
          <Card>
            <CardHeader>
              <CardTitle>Estado Legal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Estado Legal *</label>
                  <select
                    name="estado_legal"
                    value={formData.estado_legal}
                    onChange={handleChange}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    {ESTADOS_LEGALES.map(e => (
                      <option key={e.value} value={e.value}>{e.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Partida Registral</label>
                  <Input
                    name="partida_registral"
                    value={formData.partida_registral || ''}
                    onChange={handleChange}
                    placeholder="N° 12345678"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Código Catastral</label>
                  <Input
                    name="codigo_catastral"
                    value={formData.codigo_catastral || ''}
                    onChange={handleChange}
                    placeholder="CAT-12345"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Servicios */}
          <Card>
            <CardHeader>
              <CardTitle>Servicios Disponibles</CardTitle>
              <CardDescription>Selecciona los servicios con los que cuenta el terreno</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {SERVICIOS.map(servicio => (
                  <button
                    key={servicio}
                    type="button"
                    onClick={() => toggleServicio(servicio)}
                    className={`px-4 py-2 rounded-full text-sm transition-colors ${
                      serviciosSeleccionados.includes(servicio)
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {servicio}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Botones */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => navigate('/mis-terrenos')}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Guardando...' : 'Publicar Terreno'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
