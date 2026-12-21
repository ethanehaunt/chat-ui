import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginForm } from '@/components/login-form';
import { useAuthStore } from '@/stores/authStore';
import { ROUTES } from '@/constants/routes';
import styles from './login.module.css';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, isLoading, error, login, signup } = useAuthStore();
  const navigate = useNavigate();

  /* Redirect to chat when already authenticated */
  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.CHAT, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  /** Call the real auth-service login endpoint. */
  const handleLogin = async (username: string, password: string) => {
    await login(username, password);
  };

  /** Call the real auth-service signup endpoint. */
  const handleSignup = async (username: string, email: string, password: string) => {
    await signup(username, email, password);
  };

  return (
    <div className={styles.page}>
      <LoginForm
        onLogin={handleLogin}
        onSignup={handleSignup}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
};
