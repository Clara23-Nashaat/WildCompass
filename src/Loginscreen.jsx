import { useEffect, useState } from 'react';
import './App.css';
import './index.css';

function LoginScreen({
  onLoginSuccess,
  onForgotPassword,
  onSwitchToSignUp,
  initialEmail = '',
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: initialEmail,
    password: '',
    rememberMe: false,
  });
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialEmail) {
      setFormData((prev) => ({ ...prev, email: initialEmail }));
    }
  }, [initialEmail]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    setErrorMessage('');
    if (onLoginSuccess) onLoginSuccess(formData.email);
  };

  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <div className="image-section">
          <img src="/camping.png" alt="Scout camping around campfire" />
        </div>
        <div className="form-section">
          <div className="brand-header">
            <div className="logo-wrapper">
              <svg className="compass-icon" viewBox="0 0 44 44" fill="none">
                <circle cx="22" cy="22" r="16" stroke="#124a20" strokeWidth="2.5" />
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  stroke="#124a20"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <polygon points="22,6 25,18 22,15" fill="#124a20" />
                <polygon points="22,6 19,18 22,15" fill="#2e7d32" />
                <polygon points="22,38 25,26 22,29" fill="#2e7d32" />
                <polygon points="22,38 19,26 22,29" fill="#124a20" />
                <polygon points="38,22 26,25 29,22" fill="#124a20" />
                <polygon points="38,22 26,19 29,22" fill="#2e7d32" />
                <polygon points="6,22 18,25 15,22" fill="#2e7d32" />
                <polygon points="6,22 18,19 15,22" fill="#124a20" />
                <circle
                  cx="22"
                  cy="22"
                  r="2.5"
                  fill="#ffffff"
                  stroke="#124a20"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <span className="brand-name">WildCompass</span>
          </div>
          <h1 className="title">Welcome Back</h1>
          <p className="subtitle">sign in to continue your scout camping journey</p>
          {errorMessage && <div className="error-alert">{errorMessage}</div>}
          
          <style>{`
            .page-wrapper .input-group {
              display: flex;
              flex-direction: column;
              width: 100%;
              margin-bottom: 14px;
            }
            .page-wrapper .input-group label {
              display: block;
              margin-bottom: 6px;
              font-weight: 600;
              text-align: left;
            }
            .page-wrapper .input-group input[type="email"],
            .page-wrapper .input-group input[type="password"],
            .page-wrapper .input-group input[type="text"] {
              width: 100% !important;
              max-width: 100% !important;
              box-sizing: border-box !important;
              margin: 0 !important;
              height: 44px;
              padding: 10px 14px;
              border-radius: 8px;
            }
            .page-wrapper .password-wrapper {
              position: relative;
              width: 100% !important;
              display: flex;
              align-items: center;
            }
            .page-wrapper .password-wrapper input {
              width: 100% !important;
              padding-right: 42px !important;
            }
            .page-wrapper .toggle-password {
              position: absolute;
              right: 12px;
              top: 50%;
              transform: translateY(-50%);
              background: transparent !important;
              border: none !important;
              padding: 0 !important;
              width: auto !important;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .page-wrapper .btn-primary {
              width: 100% !important;
              max-width: 100% !important;
              margin-left: 0 !important;
              margin-right: 0 !important;
              display: block !important;
              text-align: center !important;
              box-sizing: border-box !important;
            }
          `}</style>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6b7280"
                      strokeWidth="2"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6b7280"
                      strokeWidth="2"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="forgot-link"
                onClick={onForgotPassword}
              >
                Forgot Password?
              </button>
            </div>
            <button type="submit" className="btn-primary">
              Continue
            </button>
            <button type="button" className="btn-google">
              <img src="/devicon_google.png" alt="Google" className="google-icon" />
              <span>Continue With Google</span>
            </button>
          </form>
          <p className="switch-mode">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              className="signup-link"
              onClick={onSwitchToSignUp}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                fontWeight: 700,
                color: '#11521d',
                cursor: 'pointer',
              }}
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;