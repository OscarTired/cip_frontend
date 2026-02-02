import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Maximize2, DollarSign, Search, Filter, CheckCircle, Building2, LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { terrenoService, Terreno, TerrenoFilters } from '../services/terrenoService';

const ZONIFICACIONES = ['I-1', 'I-2', 'I-3', 'I-4', 'ZHR', 'COMERCIAL', 'MIXTO'];
const TIPOS_OFERTA = ['VENTA', 'ALQUILER', 'AMBOS'];

export default function Catalogo() {
  const { user, isAuthenticated, logout } = useAuth();
  const [terrenos, setTerrenos] = useState<Terreno[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 12, totalPages: 0 });
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<TerrenoFilters>({
    page: 1,
    limit: 12,
    ordenar: 'createdAt',
    orden: 'DESC',
  });
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    loadTerrenos();
  }, [filters]);

  const loadTerrenos = async () => {
    try {
      setLoading(true);
      const data = await terrenoService.getTerrenos(filters);
      setTerrenos(data.terrenos);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error cargando terrenos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, busqueda, page: 1 });
  };

  const handleFilterChange = (key: keyof TerrenoFilters, value: any) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const clearFilters = () => {
    setBusqueda('');
    setFilters({ page: 1, limit: 12, ordenar: 'createdAt', orden: 'DESC' });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
  };

  const formatArea = (area: number) => {
    return new Intl.NumberFormat('es-PE').format(area) + ' m²';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">SMART CHANCAY</span>
            </Link>
            <nav className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard">
                    <Button variant="ghost" className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {user?.nombre}
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={logout}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="outline">Iniciar Sesión</Button>
                  </Link>
                  <Link to="/register">
                    <Button>Registrarse</Button>
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Título y búsqueda */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Catálogo de Terrenos ZEEP</h1>
          <p className="text-gray-600 mb-6">
            Encuentra el terreno ideal para tu inversión en la Zona Económica Especial de Chancay
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por título, descripción o ubicación..."
                className="pl-10"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
            <Button type="submit">Buscar</Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </form>

          {/* Panel de filtros */}
          {showFilters && (
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Zonificación</label>
                    <select
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={filters.zonificacion || ''}
                      onChange={(e) => handleFilterChange('zonificacion', e.target.value || undefined)}
                    >
                      <option value="">Todas</option>
                      {ZONIFICACIONES.map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Tipo de Oferta</label>
                    <select
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={filters.tipo_oferta || ''}
                      onChange={(e) => handleFilterChange('tipo_oferta', e.target.value || undefined)}
                    >
                      <option value="">Todos</option>
                      {TIPOS_OFERTA.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Precio Mínimo (USD)</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={filters.precio_min || ''}
                      onChange={(e) => handleFilterChange('precio_min', e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Precio Máximo (USD)</label>
                    <Input
                      type="number"
                      placeholder="Sin límite"
                      value={filters.precio_max || ''}
                      onChange={(e) => handleFilterChange('precio_max', e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Área Mínima (m²)</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={filters.area_min || ''}
                      onChange={(e) => handleFilterChange('area_min', e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Área Máxima (m²)</label>
                    <Input
                      type="number"
                      placeholder="Sin límite"
                      value={filters.area_max || ''}
                      onChange={(e) => handleFilterChange('area_max', e.target.value ? Number(e.target.value) : undefined)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Distrito</label>
                    <Input
                      placeholder="Ej: Chancay"
                      value={filters.distrito || ''}
                      onChange={(e) => handleFilterChange('distrito', e.target.value || undefined)}
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.verificado === true}
                        onChange={(e) => handleFilterChange('verificado', e.target.checked || undefined)}
                        className="rounded"
                      />
                      <span className="text-sm">Solo verificados</span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <Button variant="outline" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Resultados */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            {pagination.total} terrenos encontrados
          </p>
          <select
            className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={`${filters.ordenar}-${filters.orden}`}
            onChange={(e) => {
              const [ordenar, orden] = e.target.value.split('-');
              setFilters({ ...filters, ordenar, orden: orden as 'ASC' | 'DESC' });
            }}
          >
            <option value="createdAt-DESC">Más recientes</option>
            <option value="createdAt-ASC">Más antiguos</option>
            <option value="precio_total-ASC">Menor precio</option>
            <option value="precio_total-DESC">Mayor precio</option>
            <option value="area_m2-ASC">Menor área</option>
            <option value="area_m2-DESC">Mayor área</option>
          </select>
        </div>

        {/* Grid de terrenos */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                <CardContent className="pt-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : terrenos.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-gray-500 text-lg">No se encontraron terrenos con los filtros seleccionados</p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              Limpiar filtros
            </Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {terrenos.map((terreno) => (
              <Link key={terreno.id} to={`/terrenos/${terreno.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    {terreno.imagenes && terreno.imagenes.length > 0 ? (
                      <img
                        src={terreno.imagenes[0]}
                        alt={terreno.titulo}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <MapPin className="h-16 w-16 text-gray-300" />
                    )}
                    {terreno.verificado && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Verificado
                      </div>
                    )}
                    <div className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded text-xs">
                      {terreno.tipo_oferta}
                    </div>
                  </div>
                  <CardContent className="pt-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1">{terreno.titulo}</h3>
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      {terreno.distrito}, {terreno.provincia}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <Maximize2 className="h-4 w-4 mr-1" />
                        {formatArea(terreno.area_m2)}
                      </div>
                      <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {terreno.zonificacion}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center text-primary font-bold text-lg">
                        <DollarSign className="h-5 w-5" />
                        {formatPrice(terreno.precio_total)}
                      </div>
                      {terreno.precio_m2 && (
                        <div className="text-xs text-gray-500">
                          {formatPrice(terreno.precio_m2)} / m²
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Paginación */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <Button
              variant="outline"
              disabled={pagination.page === 1}
              onClick={() => setFilters({ ...filters, page: pagination.page - 1 })}
            >
              Anterior
            </Button>
            <div className="flex items-center gap-2">
              {[...Array(Math.min(5, pagination.totalPages))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <Button
                    key={pageNum}
                    variant={pagination.page === pageNum ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilters({ ...filters, page: pageNum })}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            <Button
              variant="outline"
              disabled={pagination.page === pagination.totalPages}
              onClick={() => setFilters({ ...filters, page: pagination.page + 1 })}
            >
              Siguiente
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
