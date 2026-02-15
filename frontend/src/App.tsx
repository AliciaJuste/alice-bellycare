// frontend/src/App.tsx
import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Navbar } from './components/layout/navbar';
import { Sidebar } from './components/layout/sidebar';
import { cn } from './lib/utils'; // Assuming cn utility is in lib/utils
import { AuthPage } from './pages/AuthPage'; // Import the new AuthPage
import { DashboardPage } from './pages/DashboardPage'; // Import DashboardPage
import { HistoryPage } from './pages/HistoryPage'; // Import HistoryPage
import { ProfilePage } from './pages/ProfilePage'; // Import ProfilePage
import { supabase } from './lib/supabase/client'; // Import supabase client

function NotFoundPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight">404 - Página no encontrada</h2>
      <p>Lo sentimos, la página que buscas no existe.</p>
      <Link to="/" className="text-primary hover:underline">
        Volver al inicio
      </Link>
    </div>
  );
}

export function App() {
  const navigate = useNavigate();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    const savedState = localStorage.getItem('sidebarCollapsed');
    return savedState ? JSON.parse(savedState) : false;
  });
  const [session, setSession] = useState<any>(null);
  const [userEmail, setUserEmail] = useState<string | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', JSON.stringify(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUserEmail(session?.user?.email);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUserEmail(session?.user?.email);
      if (_event === 'SIGNED_OUT') {
        navigate('/login');
      } else if (_event === 'SIGNED_IN' && navigate) {
        navigate('/dashboard');
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, [navigate]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((prev: boolean) => !prev);
  };

  const isAuthenticated = !!session;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      {/* Hide sidebar on small screens */}
      <div className="hidden md:block">
        <Sidebar isCollapsed={isSidebarCollapsed} onToggleCollapse={toggleSidebar} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1">
        <Navbar isAuthenticated={isAuthenticated} userEmail={userEmail} />

        <main className={cn('flex-1 overflow-y-auto')}>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/" element={isAuthenticated ? <DashboardPage /> : <AuthPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
