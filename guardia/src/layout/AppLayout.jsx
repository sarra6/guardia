import { useState, useEffect } from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Spinner from '../components/Spinner';

const pageTitles = {
  '/dashboard': 'Tableau de bord',
  '/sinistres': 'Sinistres',
  '/sinistres/nouveau': 'Nouveau sinistre',
  '/chauffeurs': 'Chauffeurs',
  '/carte': 'Cartographie',
  '/ia/predictions': 'Prévisions IA',
  '/ia/prevention': 'Prévention',
  '/rapports': 'Rapports',
  '/admin': 'Administration',
  '/profil': 'Profil',
};

export default function AppLayout() {
const [loading, setLoading] = useState(true);
const location = useLocation();

const title = pageTitles[location.pathname] || 'GUARDIA';

useEffect(() => {
  const t = setTimeout(() => setLoading(false), 600);
  return () => clearTimeout(t);
}, []);

if (loading) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--c-bg)' }}>
      <Spinner />
    </div>
  );
}

return (
  <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--c-bg)' }}>
    <Sidebar />
    <div style={{ marginLeft: 260, flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Header title={title} />
      <main style={{ flex: 1, padding: '28px 32px', background: 'var(--c-bg)', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  </div>
  );
}
