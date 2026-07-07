import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { authApi } from '../api/auth.api';
import { MOCK_CREDENTIALS } from '../data/mock';
import { Shield, BrainCircuit, Map, Bell, BarChart2, Lock, ArrowRight, Sparkles, Users, Zap, CheckCircle2, FileText, AlertTriangle, Sun, Moon } from 'lucide-react';

export default function LandingPage() {
  const { isAuthenticated, login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState('member');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [regNom, setRegNom] = useState('');
  const [regPrenom, setRegPrenom] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('GESTIONNAIRE');

  const [authMode, setAuthMode] = useState('login');

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      setTimeout(() => navigate('/dashboard', { replace: true }), 0);
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async () => {
    setLoginError('');
    setLoginLoading(true);
    try {
      const user = await authApi.login(loginEmail, loginPassword);
      login(user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async () => {
    MOCK_CREDENTIALS.push({ email: regEmail, password: regPassword, role: regRole, prenom: regPrenom, nom: regNom });
    const user = await authApi.login(regEmail, regPassword);
    login(user);
    navigate('/dashboard', { replace: true });
  };

  const handleAdminLogin = async () => {
    setAdminError('');
    setAdminLoading(true);
    try {
      const user = await authApi.login(adminEmail, adminPassword);
      if (user.role !== 'ADMIN') {
        setAdminError("Accès refusé. Ce compte n'est pas administrateur.");
        return;
      }
      login(user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setAdminError(err.message);
    } finally {
      setAdminLoading(false);
    }
  };

  const features = [
    { icon: FileText, title: 'Déclaration rapide', desc: 'Créez un sinistre en moins de 2 minutes avec notre formulaire intelligent.' },
    { icon: BrainCircuit, title: 'Prévisions IA', desc: 'Anticipez les risques grâce à nos modèles prédictifs entraînés sur des millions de données.' },
    { icon: Map, title: 'Cartographie', desc: 'Visualisez les sinistres et zones à risque en temps réel sur une carte interactive.' },
    { icon: Bell, title: 'Alertes smart', desc: 'Recevez des notifications ciblées selon le profil et le risque conducteur.' },
    { icon: Lock, title: 'Sécurité JWT', desc: 'Authentification robuste avec tokens JWT et rôles granulaires.' },
    { icon: BarChart2, title: 'Rapports détaillés', desc: 'Exportez vos rapports PDF/Excel avec filtres avancés et KPIs clés.' },
  ];

  const roles = [
    { name: 'Administrateur', desc: 'Gestion complète : utilisateurs, paramètres, rapports globaux.', color: '#EF4444', glow: 'rgba(239,68,68,.10)' },
    { name: 'Gestionnaire', desc: 'Suivi sinistres, chauffeurs, alertes et tableaux de bord.', color: '#F59A23', glow: 'rgba(245,154,35,.10)' },
    { name: 'Chauffeur', desc: 'Déclaration sinistres, suivi de son profil et recommandations.', color: '#10B981', glow: 'rgba(16,185,129,.10)' },
  ];

  const stats = [
    { value: '2 847', label: 'Sinistres gérés' },
    { value: '98.5%', label: 'Taux de détection IA' },
    { value: '12 min', label: 'Temps moyen déclaration' },
    { value: '-34%', label: 'Réduction des coûts' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--c-bg)', color: 'var(--c-t1)', fontFamily: "'Inter', sans-serif", position: 'relative' }}>

      {/* NAVBAR */}
      <nav style={{ height: 64, borderBottom: '1px solid var(--c-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', position: 'sticky', top: 0, zIndex: 50, background: 'var(--c-bg)', backdropFilter: 'blur(14px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, rgba(79,110,247,.12), rgba(124,58,237,.12))', border: '1px solid rgba(79,110,247,.22)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 18, color: '#4F6EF7' }}>G</span>
          </div>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 15, color: '#0F172A' }}>GUARDIA</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <div style={{ display: 'flex', gap: 24, color: '#475569', fontSize: 13 }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.18s' }} onMouseEnter={(e) => e.target.style.color = '#0F172A'} onMouseLeave={(e) => e.target.style.color = '#475569'}>Fonctionnalités</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.18s' }} onMouseEnter={(e) => e.target.style.color = '#0F172A'} onMouseLeave={(e) => e.target.style.color = '#475569'}>Tarifs</span>
            <span style={{ cursor: 'pointer', transition: 'color 0.18s' }} onMouseEnter={(e) => e.target.style.color = '#0F172A'} onMouseLeave={(e) => e.target.style.color = '#475569'}>À propos</span>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              onClick={toggleTheme}
              style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'var(--c-card)', border: '1px solid var(--c-border)',
                color: 'var(--c-t2)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer'
              }}
              title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="g-btn-ghost" onClick={() => { setAccountType('member'); setAuthMode('login'); document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' }); }}>Se connecter</button>
            <button className="g-btn-primary" onClick={() => { setAccountType('member'); setAuthMode('register'); document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' }); }}>Demander un accès</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: '90px 32px 70px', textAlign: 'center', position: 'relative' }}>
        <div className="hero-bg">
          <div className="orb o1" />
          <div className="orb o2" />
          <div className="orb o3" />
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,.08)', border: '1px solid rgba(124,58,237,.22)', borderRadius: 22, padding: '7px 16px', fontSize: 11, fontWeight: 700, color: '#7C3AED', fontFamily: 'Plus Jakarta Sans, sans-serif', marginBottom: 28, letterSpacing: '.03em' }}>
            <Sparkles size={14} />
            Powered by AI
          </div>

          <h1 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 48, fontWeight: 800, color: '#0F172A', margin: '0 0 20px', lineHeight: 1.15, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto', letterSpacing: '-0.01' }}>
            La plateforme d&apos;intelligence pour la gestion des risques flotte
          </h1>

          <p style={{ fontSize: 17, color: '#475569', maxWidth: 620, margin: '0 auto 36px', lineHeight: 1.75, fontWeight: 400 }}>
            GUARDIA combine IA prédictive, cartographie en temps réel et automatisation pour réduire vos sinistres et protéger votre flotte.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 52 }}>
            <button className="g-btn-primary" onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 32px', fontSize: 15 }}>
              Démarrer maintenant <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, maxWidth: 940, margin: '0 auto' }}>
            {stats.map((s) => (
              <div key={s.label} style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 16, padding: '20px 16px', boxShadow: '0 1px 3px rgba(0,0,0,.02), 0 8px 20px rgba(0,0,0,.04)' }}>
                <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 30, background: 'linear-gradient(135deg, #4F6EF7, #7C3AED)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: 4 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#64748B', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: '70px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 48, color: '#0F172A' }}>
          Tout ce dont vous avez besoin pour sécuriser votre flotte
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="g-card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(79,110,247,.08)', border: '1px solid rgba(79,110,247,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4F6EF7', flexShrink: 0 }}>
                  <Icon size={22} />
                </div>
                <div>
                  <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 15, color: '#0F172A', marginBottom: 6 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: '#64748B', lineHeight: 1.65 }}>{f.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI SECTION */}
      <section style={{ padding: '70px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div className="g-ai-tag" style={{ marginBottom: 20 }}>
              <BrainCircuit size={14} /> IA prédictive
            </div>
            <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 30, fontWeight: 800, color: '#0F172A', margin: '0 0 18px', lineHeight: 1.2 }}>
              Anticipez les risques avant qu&apos;ils ne surviennent
            </h2>
            <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.75, marginBottom: 28 }}>
              Notre moteur d&apos;IA analyse des milliers de données — historique des sinistres, profils chauffeurs, zones géographiques, conditions météo — pour générer des scores de risque fiables et des alertes proactives.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {['Score de risque par chauffeur en temps réel', 'Détection automatique des sinistres suspects', 'Prévisions mensuelles avec intervalles de confiance'].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, color: '#0F172A', fontWeight: 500 }}>
                  <CheckCircle2 size={18} color="#10B981" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="g-card-ai" style={{ display: 'flex', flexDirection: 'column', gap: 18, borderRadius: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={16} color="#7C3AED" />
              <span style={{ fontSize: 14, fontWeight: 700, color: '#7C3AED', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Scores IA — Top chauffeurs
              </span>
            </div>
            {[
              { nom: 'Ahmed Trabelsi', score: 91 },
              { nom: 'Ali Mansouri', score: 74 },
              { nom: 'Youssef Hammami', score: 55 },
            ].map((c) => (
              <div key={c.nom} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#0F172A', fontWeight: 500 }}>
                  <span>{c.nom}</span>
                  <span style={{ fontWeight: 700, color: c.score >= 70 ? '#EF4444' : c.score >= 40 ? '#F59A23' : '#10B981', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>{c.score}%</span>
                </div>
                <div style={{ width: '100%', height: 5, background: '#F1F5F9', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${c.score}%`, height: '100%', background: c.score >= 70 ? '#EF4444' : c.score >= 40 ? '#F59A23' : '#10B981', borderRadius: 3, transition: 'width .6s cubic-bezier(0.22, 1, 0.36, 1)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section style={{ padding: '70px 32px', maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 48, color: '#0F172A' }}>
          Un rôle pour chaque acteur
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {roles.map((r) => (
            <div key={r.name} className="g-card" style={{ textAlign: 'center' }}>
              <div style={{ width: 54, height: 54, borderRadius: 14, background: r.glow, border: '1px solid ' + r.color + '30', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: r.color }}>
                <Users size={24} />
              </div>
              <div style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 16, color: '#0F172A', marginBottom: 8 }}>{r.name}</div>
              <div style={{ fontSize: 13, color: '#64748B', lineHeight: 1.65 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AUTH */}
      <section id="auth-section" style={{ padding: '70px 32px', maxWidth: 960, margin: '0 auto' }}>
        {accountType === 'admin' ? (
          <div className="g-card" style={{ maxWidth: 480, margin: '0 auto', padding: '32px', borderRadius: 22 }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.22)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444', marginBottom: 12 }}>
                <Shield size={24} />
              </div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 20, color: '#0F172A' }}>
                Connexion Administrateur
              </h3>
              <p style={{ fontSize: 13, color: '#64748B', marginTop: 6 }}>Accès sécurisé réservé aux administrateurs</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label className="g-label">Email</label>
                <input className="g-input" type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} placeholder="admin@guardia.tn" required />
              </div>
              <div>
                <label className="g-label">Mot de passe</label>
                <input className="g-input" type="password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} placeholder="••••••" required />
              </div>
              <button className="g-btn-primary" type="button" disabled={adminLoading} style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 14 }} onClick={handleAdminLogin}>
                {adminLoading ? 'Connexion...' : 'Se connecter'}
              </button>
            </div>

            {adminError && (
              <div style={{ background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.22)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: '#EF4444', marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={16} />
                {adminError}
              </div>
            )}

            <div style={{ marginTop: 18, textAlign: 'center' }}>
              <button className="g-btn-ghost" onClick={() => { setAccountType('member'); setAdminEmail(''); setAdminPassword(''); setAdminError(''); }} style={{ fontSize: 13 }}>
                ← Retour espace membres
              </button>
            </div>
          </div>
        ) : (
          <div className="g-card" style={{ maxWidth: 480, margin: '0 auto', padding: '34px', borderRadius: 22, boxShadow: '0 20px 50px rgba(0,0,0,.06)' }}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(79,110,247,.08)', border: '1px solid rgba(79,110,247,.18)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#4F6EF7', marginBottom: 12 }}>
                <Shield size={24} />
              </div>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 20, color: '#0F172A' }}>
                {authMode === 'login' ? 'Connexion' : 'Créer un compte'}
              </h3>
              <p style={{ fontSize: 13, color: '#64748B', marginTop: 6 }}>{authMode === 'login' ? 'Accédez à votre espace membre' : 'Rejoignez la plateforme GUARDIA'}</p>
            </div>

            {/* TABS */}
            <div style={{ display: 'flex', gap: 8, background: '#F1F5F9', padding: 5, borderRadius: 14, marginBottom: 22, border: '1px solid #E2E8F0' }}>
              <button
                onClick={() => setAuthMode('login')}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: 11,
                  border: 'none',
                  background: authMode === 'login' ? '#FFFFFF' : 'transparent',
                  color: authMode === 'login' ? '#0F172A' : '#64748B',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  transition: 'all 0.22s',
                  boxShadow: authMode === 'login' ? '0 1px 3px rgba(0,0,0,.06)' : 'none'
                }}
              >
                Se connecter
              </button>
              <button
                onClick={() => setAuthMode('register')}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: 11,
                  border: 'none',
                  background: authMode === 'register' ? '#FFFFFF' : 'transparent',
                  color: authMode === 'register' ? '#0F172A' : '#64748B',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  transition: 'all 0.22s',
                  boxShadow: authMode === 'register' ? '0 1px 3px rgba(0,0,0,.06)' : 'none'
                }}
              >
                Créer un compte
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {authMode === 'login' ? (
                <>
                  <div>
                    <label className="g-label">Email professionnel</label>
                    <input
                      className="g-input"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => {
                        setLoginEmail(e.target.value);
                        setRegEmail(e.target.value);
                      }}
                      placeholder="votre@email.tn"
                      required
                    />
                  </div>
                  <div>
                    <label className="g-label">Mot de passe</label>
                    <input className="g-input" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="••••••" required />
                  </div>
                  <button className="g-btn-primary" type="button" disabled={loginLoading} style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 14 }} onClick={handleLogin}>
                    {loginLoading ? 'Connexion...' : 'Se connecter'}
                  </button>
                </>
              ) : (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div>
                      <label className="g-label">Nom</label>
                      <input className="g-input" type="text" value={regNom} onChange={(e) => setRegNom(e.target.value)} placeholder="Dupont" required />
                    </div>
                    <div>
                      <label className="g-label">Prénom</label>
                      <input className="g-input" type="text" value={regPrenom} onChange={(e) => setRegPrenom(e.target.value)} placeholder="Jean" required />
                    </div>
                  </div>
                  <div>
                    <label className="g-label">Email</label>
                    <input className="g-input" type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="votre@email.tn" required />
                  </div>
                  <div>
                    <label className="g-label">Rôle</label>
                    <select className="g-input" value={regRole} onChange={(e) => setRegRole(e.target.value)}>
                      <option value="GESTIONNAIRE">Gestionnaire</option>
                      <option value="CHAUFFEUR">Chauffeur</option>
                    </select>
                  </div>
                  <div>
                    <label className="g-label">Mot de passe</label>
                    <input className="g-input" type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="••••••" required />
                  </div>
                  <button className="g-btn-primary" type="button" style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 14 }} onClick={handleRegister}>
                    Créer mon compte <ArrowRight size={16} />
                  </button>
                </>
              )}
            </div>

            {loginError && (
              <div style={{ background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.22)', borderRadius: 12, padding: '12px 16px', fontSize: 13, color: '#EF4444', marginTop: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={16} />
                {loginError}
              </div>
            )}

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <button className="g-btn-ghost" onClick={() => { setAccountType('admin'); setAuthMode('login'); setLoginEmail(''); setLoginPassword(''); setLoginError(''); setRegEmail(''); setRegNom(''); setRegPrenom(''); setRegPassword(''); }} style={{ fontSize: 13 }}>
                Accès Administration →
              </button>
            </div>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid #E2E8F0', padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#64748B' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg, rgba(79,110,247,.12), rgba(124,58,237,.12))', border: '1px solid rgba(79,110,247,.20)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 14, color: '#4F6EF7' }}>G</span>
          </div>
          <span style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: 12, color: '#0F172A' }}>GUARDIA</span>
        </div>
        <div>© 2026 GUARDIA — Fleet Risk Intelligence Platform — Créé par Sarra Ben Mohamed</div>
      </footer>
    </div>
  );
}
