import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, LogOut, Plus, Edit, Trash2, Eye, CheckCircle, Clock, MapPin, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth } from '../hooks/useAuth';
import { terrenoService, Terreno } from '../services/terrenoService';

export default function MisTerrenos() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [terrenos, setTerrenos] = useState<Terreno[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    loadMisTerrenos();
  }, []);

  const loadMisTerrenos = async () => {
    try {
      setLoading(true);
      const data = await terrenoService.getMisTerrenos();
      setTerrenos(data.terrenos);
    } catch (error) {
      console.error('Error cargando terrenos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este terreno?')) return;
    try {
      setDeleting(id);
      await terrenoService.deleteTerreno(id);
      setTerrenos(terrenos.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error eliminando terreno:', error);
      alert('Error al eliminar el terreno');
    } finally {
      setDeleting(null);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
  };

  const getEstadoBadge = (estado: string) => {
    const badges: Record<string, string> = {
      DISPONIBLE: 'bg-green-100 text-green-700',
      RESERVADO: 'bg-yellow-100 text-yellow-700',
      VENDIDO: 'bg-blue-100 text-blue-700',
      ALQUILADO: 'bg-purple-100 text-purple-700',
      INACTIVO: 'bg-gray-100 text-gray-700',
    };
    return badges[estado] || 'bg-gray-100 text-gray-700';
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

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Mis Terrenos</h1>
              <p className="text-gray-600">Gestiona tus publicaciones</p>
            </div>
          </div>
          <Link to="/terrenos/nuevo">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Publicar Terreno
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-32 bg-gray-200 rounded-t-lg"></div>
                <CardContent className="pt-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : terrenos.length === 0 ? (
          <Card className="p-12 text-center">
            <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No tienes terrenos publicados</h3>
            <p className="text-gray-500 mb-6">Comienza publicando tu primer terreno</p>
            <Link to="/terrenos/nuevo">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Publicar mi primer terreno
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {terrenos.map((terreno) => (
              <Card key={terreno.id} className="overflow-hidden">
                <div className="relative h-32 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                  {terreno.imagenes && terreno.imagenes.length > 0 ? (
                    <img src={terreno.imagenes[0]} alt={terreno.titulo} className="w-full h-full object-cover" />
                  ) : (
                    <MapPin className="h-12 w-12 text-gray-300" />
                  )}
                  <div className="absolute top-2 right-2 flex gap-1">
                    {terreno.verificado ? (
                      <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" /> Verificado
                      </span>
                    ) : (
                      <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Pendiente
                      </span>
                    )}
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg line-clamp-1">{terreno.titulo}</CardTitle>
                    <span className={`px-2 py-1 rounded text-xs ${getEstadoBadge(terreno.estado)}`}>
                      {terreno.estado}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-500 mb-2">
                    {terreno.distrito}, {terreno.provincia}
                  </div>
                  <div className="text-lg font-bold text-primary mb-4">
                    {formatPrice(terreno.precio_total)}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{terreno.area_m2.toLocaleString()} m²</span>
                    <span>{terreno.zonificacion}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/terrenos/${terreno.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="h-4 w-4 mr-1" /> Ver
                      </Button>
                    </Link>
                    <Link to={`/terrenos/${terreno.id}/editar`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Edit className="h-4 w-4 mr-1" /> Editar
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(terreno.id)}
                      disabled={deleting === terreno.id}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
