const PASSWORD_STORAGE_KEY = 'wildcompass_account_password';
const DEFAULT_PASSWORD = 'Password@123';

export function getStoredPassword() {
  try {
    return localStorage.getItem(PASSWORD_STORAGE_KEY) || DEFAULT_PASSWORD;
  } catch {
    return DEFAULT_PASSWORD;
  }
}

export function setStoredPassword(newPassword) {
  try {
    localStorage.setItem(PASSWORD_STORAGE_KEY, newPassword);
  } catch {
  }
}

export function validatePassword(password) {
  const errors = [];

  if (password.length < 6) {
    errors.push('at least 6 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('1 uppercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('1 number');
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('1 symbol (e.g. @, #, $, !)');
  }

  if (errors.length === 0) {
    return '';
  }

  return `Password must include ${errors.join(', ')}.`;
}