import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import VerificarEmail from './pages/VerificarEmail';
import Dashboard from './pages/Dashboard';
import Catalogo from './pages/Catalogo';
import MisTerrenos from './pages/MisTerrenos';
import NuevoTerreno from './pages/NuevoTerreno';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Cargando...</div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Cargando...</div>
      </div>
    );
  }

  return !isAuthenticated ? <>{children}</> : <Navigate to="/dashboard" />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
      <Route path="/verificar-email" element={<VerificarEmail />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/terrenos/:id" element={<Catalogo />} />
      <Route
        path="/mis-terrenos"
        element={
          <PrivateRoute>
            <MisTerrenos />
          </PrivateRoute>
        }
      />
      <Route
        path="/terrenos/nuevo"
        element={
          <PrivateRoute>
            <NuevoTerreno />
          </PrivateRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
