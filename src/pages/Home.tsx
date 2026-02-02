import { Link } from 'react-router-dom';
import { Building2, MapPin, Shield, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">SMART CHANCAY</span>
          </div>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="ghost">Iniciar Sesión</Button>
            </Link>
            <Link to="/register">
              <Button>Registrarse</Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Invierte en la ZEEP de Chancay
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Plataforma digital para la compra y venta de terrenos en la Zona Económica Especial Privada de Chancay
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="text-lg px-8">
              Comenzar Ahora
            </Button>
          </Link>
          <Link to="/catalogo">
            <Button size="lg" variant="outline" className="text-lg px-8">
              Explorar Terrenos
            </Button>
          </Link>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg border border-purple-100">
            <MapPin className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Ubicación Estratégica</h3>
            <p className="text-gray-600">
              Terrenos en la ZEEP de Chancay con acceso directo al puerto más moderno del Pacífico Sur
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg border border-purple-100">
            <Shield className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Seguridad Jurídica</h3>
            <p className="text-gray-600">
              Verificación digital de títulos de propiedad y cumplimiento con la Ley 32449
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg border border-purple-100">
            <TrendingUp className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Beneficios Tributarios</h3>
            <p className="text-gray-600">
              0% de Impuesto a la Renta los primeros 5 años según la Ley de ZEEP
            </p>
          </div>
        </div>
      </section>

      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para invertir en el futuro?</h2>
          <p className="text-xl mb-8 opacity-90">
            Únete a la transformación digital del comercio en el Perú
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Crear Cuenta Gratis
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2026 SMART CHANCAY - ZEEP Chancay, Perú</p>
          <p className="text-sm mt-2">Hackathon CIP Lima 2025</p>
        </div>
      </footer>
    </div>
  );
}
