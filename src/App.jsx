import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Boleta from './pages/Boleta';
import Horario from './pages/Horario';
import HistorialAcademico from './pages/HistorialAcademico';
import EvaluacionDocente from './pages/EvaluacionDocente';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="boleta" element={<Boleta />} />
          <Route path="horario" element={<Horario />} />
          <Route path="historial" element={<HistorialAcademico />} />
          <Route path="evaluacion" element={<EvaluacionDocente />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
