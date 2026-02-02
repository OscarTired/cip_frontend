import { useEffect, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { authService } from '../services/authService';

export default function VerificarEmail() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const hasVerified = useRef(false);

  useEffect(() => {
    const verifyEmail = async () => {
      if (hasVerified.current) return;
      hasVerified.current = true;

      const token = searchParams.get('token');

      if (!token) {
        setStatus('error');
        setMessage('Token de verificación no proporcionado');
        return;
      }

      try {
        const response = await authService.verifyEmail(token);
        setStatus('success');
        setMessage(response.message);
      } catch (error: any) {
        setStatus('error');
        setMessage(error.response?.data?.message || 'Error al verificar el email');
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            {status === 'loading' && (
              <>
                <div className="flex justify-center">
                  <Loader2 className="h-16 w-16 text-primary animate-spin" />
                </div>
                <h2 className="text-2xl font-bold">Verificando Email...</h2>
                <p className="text-gray-600">Por favor espera un momento</p>
              </>
            )}

            {status === 'success' && (
              <>
                <div className="flex justify-center">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-green-700">¡Email Verificado!</h2>
                <p className="text-gray-600">{message}</p>
                <p className="text-sm text-gray-500">
                  Tu cuenta ha sido activada exitosamente. Ya puedes iniciar sesión.
                </p>
                <Link to="/login">
                  <Button className="w-full">Ir al Login</Button>
                </Link>
              </>
            )}

            {status === 'error' && (
              <>
                <div className="flex justify-center">
                  <XCircle className="h-16 w-16 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-red-700">Error de Verificación</h2>
                <p className="text-gray-600">{message}</p>
                <p className="text-sm text-gray-500">
                  El enlace de verificación puede haber expirado o ser inválido.
                </p>
                <div className="flex gap-2">
                  <Link to="/register" className="flex-1">
                    <Button variant="outline" className="w-full">Registrarse</Button>
                  </Link>
                  <Link to="/login" className="flex-1">
                    <Button className="w-full">Iniciar Sesión</Button>
                  </Link>
                </div>
              </>
            )}

            <div className="pt-4">
              <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
