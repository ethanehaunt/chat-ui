import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { ROUTES } from '@/constants/routes';

/**
 * Convenience hook wrapping authStore actions.
 * Redirects to login on logout or auth failure.
 */
export function useAuth() {
  const { user, token, isAuthenticated, isLoading, error, login, signup, logout } =
    useAuthStore();
  const navigate = useNavigate();

  /* Redirect to login when auth is lost */
  useEffect(() => {
    if (!isAuthenticated && window.location.pathname !== ROUTES.LOGIN) {
      navigate(ROUTES.LOGIN, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    signup,
    logout: handleLogout,
  };
}
