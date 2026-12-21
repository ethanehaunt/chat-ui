import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/pages/login';
import { ChatPage } from '@/pages/chat';
import { useAuthStore } from '@/stores/authStore';
import { ROUTES } from '@/constants/routes';

/** Route guard: redirect unauthenticated users to login. */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  return <>{children}</>;
};

export const App: React.FC = () => {
  const hydrate = useAuthStore((s) => s.hydrate);

  /* Restore session from localStorage on boot */
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route
          path={ROUTES.CHAT}
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to={ROUTES.CHAT} replace />} />
      </Routes>
    </BrowserRouter>
  );
};
