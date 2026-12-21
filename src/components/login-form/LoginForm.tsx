import React, { useState } from 'react';
import { validateLogin, validateSignup } from './login-form.validation';
import { APP_NAME } from '@/constants/config';
import styles from './login-form.module.css';

interface LoginFormProps {
  onLogin: (username: string, password: string) => void;
  onSignup: (username: string, email: string, password: string) => void;
  isLoading: boolean;
  error: string | null;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  onSignup,
  isLoading,
  error,
}) => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validation = isSignup
      ? validateSignup(username, email, password)
      : validateLogin(username, password);

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    if (isSignup) {
      onSignup(username, email, password);
    } else {
      onLogin(username, password);
    }
  };

  const toggleMode = () => {
    setIsSignup((prev) => !prev);
    setFieldErrors({});
  };

  return (
    <div className={styles.card}>
      {/* App icon */}
      <div className={styles.iconWrapper}>
        <svg
          width={40}
          height={40}
          viewBox="0 0 24 24"
          fill="#3b82f6"
        >
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </div>

      <h2 className={styles.title}>
        {isSignup ? `Create ${APP_NAME} account` : `Sign in to ${APP_NAME}`}
      </h2>

      {error && <p className={styles.serverError}>{error}</p>}

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* Username */}
        <div className={styles.fieldGroup}>
          <label htmlFor="username" className={styles.label}>
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
            autoComplete="username"
          />
          {fieldErrors.username && (
            <p className={styles.fieldError}>{fieldErrors.username}</p>
          )}
        </div>

        {/* Email (signup only) */}
        {isSignup && (
          <div className={styles.fieldGroup}>
            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              autoComplete="email"
            />
            {fieldErrors.email && (
              <p className={styles.fieldError}>{fieldErrors.email}</p>
            )}
          </div>
        )}

        {/* Password */}
        <div className={styles.fieldGroup}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            autoComplete={isSignup ? 'new-password' : 'current-password'}
          />
          {fieldErrors.password && (
            <p className={styles.fieldError}>{fieldErrors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isLoading}
        >
          {isLoading
            ? 'Please wait...'
            : isSignup
              ? 'Create account'
              : 'Sign in'}
        </button>
      </form>

      <p className={styles.toggle}>
        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" className={styles.toggleBtn} onClick={toggleMode}>
          {isSignup ? 'Sign in' : 'Create account'}
        </button>
      </p>
    </div>
  );
};
