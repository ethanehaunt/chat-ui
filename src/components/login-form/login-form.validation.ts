interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

/** Minimum length constants for form validation. */
const MIN_USERNAME_LENGTH = 3;
const MIN_PASSWORD_LENGTH = 6;

export function validateLogin(
  username: string,
  password: string,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!username.trim()) {
    errors.username = 'Username is required';
  } else if (username.trim().length < MIN_USERNAME_LENGTH) {
    errors.username = `Username must be at least ${MIN_USERNAME_LENGTH} characters`;
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateSignup(
  username: string,
  email: string,
  password: string,
): ValidationResult {
  const result = validateLogin(username, password);

  if (!email.trim()) {
    result.errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    result.errors.email = 'Enter a valid email address';
  }

  result.valid = Object.keys(result.errors).length === 0;
  return result;
}
