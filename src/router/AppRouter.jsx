import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../components/Home";
import Dashboard from "../components/Dashboard";
import NotFound from "../components/NotFound";

// Componentes de Países
import CountryCreate from "../components/HeroCreate";
import CountryUpdate from "../components/HeroUpdate";

const AppRouter = () => {
  return (
    <Routes>
      {/* Página principal */}
      <Route path="/" element={<Home />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* CRUD Superhéroes */}
      <Route path="/crear-superheroe" element={<CountryCreate />} />
      <Route path="/editar-superheroe/:id" element={<CountryUpdate />} />

      {/* Página de error */}
      <Route path="/not-found" element={<NotFound />} />

      {/* Cualquier ruta desconocida redirige a NotFound */}
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  );
};

export default AppRouter;
