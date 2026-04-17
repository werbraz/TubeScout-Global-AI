// ============================================
// App.jsx — Router & Root Component
// ============================================
import { useState } from 'react';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TrendingPage from './pages/TrendingPage';
import LoadingState from './components/ui/LoadingState';

function AppContent() {
  const { user, loading } = useAuth();
  const [showRegister, setShowRegister] = useState(false);

  if (loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LoadingState step="กำลังตรวจสอบเซสชัน..." />
      </div>
    );
  }

  // --- Protected Route ---
  if (!user) {
    return showRegister 
      ? <RegisterPage onSwitch={() => setShowRegister(false)} />
      : <LoginPage    onSwitch={() => setShowRegister(true)} />;
  }

  // --- Main App ---
  return <TrendingPage />;
}

export default AppContent;
