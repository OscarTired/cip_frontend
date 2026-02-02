import { Link } from 'react-router-dom';
import { Building2, LogOut, User, BarChart3, MapPin, Users, Plus, Search, FileText, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth } from '../hooks/useAuth';
import { ROLE_LABELS } from '../utils/constants';

export default function Dashboard() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const getDashboardContent = () => {
    switch (user.rol) {
      case 'ADMIN':
        return (
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Usuarios Totales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Usuarios registrados</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Terrenos Publicados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Terrenos disponibles</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Transacciones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Transacciones completadas</p>
              </CardContent>
            </Card>
          </div>
        );

      case 'VENDEDOR':
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Mis Terrenos</CardTitle>
                <CardDescription>Terrenos que has publicado</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Terrenos publicados</p>
                <div className="flex gap-2 mt-4">
                  <Link to="/mis-terrenos" className="flex-1">
                    <Button variant="outline" className="w-full">Ver Mis Terrenos</Button>
                  </Link>
                  <Link to="/terrenos/nuevo">
                    <Button size="icon"><Plus className="h-4 w-4" /></Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Solicitudes Recibidas</CardTitle>
                <CardDescription>Interesados en tus terrenos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Solicitudes pendientes</p>
              </CardContent>
            </Card>
          </div>
        );

      case 'COMPRADOR':
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Terrenos Guardados</CardTitle>
                <CardDescription>Terrenos que te interesan</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Terrenos favoritos</p>
                <Link to="/catalogo">
                  <Button className="mt-4 w-full">
                    <Search className="h-4 w-4 mr-2" />
                    Explorar Terrenos
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mis Solicitudes</CardTitle>
                <CardDescription>Solicitudes de matching</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Solicitudes activas</p>
                <Button className="mt-4 w-full" variant="outline">
                  Nueva Solicitud
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case 'OPERADOR':
        return (
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Empresas en la ZEEP</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Empresas registradas</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Empresas en cumplimiento</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Proveedores Locales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">MIPYMES homologadas</p>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">SMART CHANCAY</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium">{user.nombre} {user.apellido}</p>
              <p className="text-sm text-gray-500">{ROLE_LABELS[user.rol]}</p>
            </div>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={logout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Bienvenido, {user.nombre}
          </h1>
          <p className="text-gray-600">
            Dashboard de {ROLE_LABELS[user.rol]}
          </p>
        </div>

        {getDashboardContent()}

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Información de la Cuenta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Rol</p>
                <p className="font-medium">{ROLE_LABELS[user.rol]}</p>
              </div>
              {user.telefono && (
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <p className="font-medium">{user.telefono}</p>
                </div>
              )}
              {user.dni && (
                <div>
                  <p className="text-sm text-gray-500">DNI</p>
                  <p className="font-medium">{user.dni}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Estado</p>
                <p className="font-medium">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                    user.email_verificado 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {user.email_verificado ? '✓ Email Verificado' : '⚠ Email No Verificado'}
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
