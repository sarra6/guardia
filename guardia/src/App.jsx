import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './router/ProtectedRoute';
import AppLayout from './layout/AppLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import SinistreListPage from './pages/SinistreListPage';
import SinistreDetailPage from './pages/SinistreDetailPage';
import SinistreCreatePage from './pages/SinistreCreatePage';
import ChauffeurListPage from './pages/ChauffeurListPage';
import ChauffeurProfilePage from './pages/ChauffeurProfilePage';
import CartePage from './pages/CartePage';
import IAPredictionPage from './pages/IAPredictionPage';
import PreventionPage from './pages/PreventionPage';
import RapportsPage from './pages/RapportsPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';

function AppRoutes() {
const { isAuthenticated } = useAuth();

return (
  <Routes>
    <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
    <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/sinistres" element={<SinistreListPage />} />
      <Route path="/sinistres/nouveau" element={<SinistreCreatePage />} />
      <Route path="/sinistres/:id" element={<SinistreDetailPage />} />
      <Route path="/chauffeurs" element={<ChauffeurListPage />} />
      <Route path="/chauffeurs/:id" element={<ChauffeurProfilePage />} />
      <Route path="/carte" element={<CartePage />} />
      <Route path="/ia/predictions" element={<IAPredictionPage />} />
      <Route path="/ia/prevention" element={<PreventionPage />} />
      <Route path="/rapports" element={<RapportsPage />} />
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminPage /></ProtectedRoute>} />
      <Route path="/profil" element={<ProfilePage />} />
    </Route>
  </Routes>
  );
}

export default function App() {
return (
  <BrowserRouter>
    <AuthProvider>
      <ThemeProvider>
        <AppRoutes />
      </ThemeProvider>
    </AuthProvider>
  </BrowserRouter>
  );
}
