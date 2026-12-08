import { useState } from 'react';
import './AuthScreens.css';

function BrandLogo() {
  return (
    <div className="wc-brand">
      <svg className="wc-brand-icon" viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="16" stroke="#11521d" strokeWidth="2.5" />
        <circle
          cx="22"
          cy="22"
          r="19"
          stroke="#11521d"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <polygon points="22,6 25,18 22,15" fill="#11521d" />
        <polygon points="22,6 19,18 22,15" fill="#2e7d32" />
        <polygon points="22,38 25,26 22,29" fill="#2e7d32" />
        <polygon points="22,38 19,26 22,29" fill="#11521d" />
        <polygon points="38,22 26,25 29,22" fill="#11521d" />
        <polygon points="38,22 26,19 29,22" fill="#2e7d32" />
        <polygon points="6,22 18,25 15,22" fill="#2e7d32" />
        <polygon points="6,22 18,19 15,22" fill="#11521d" />
        <circle
          cx="22"
          cy="22"
          r="2.5"
          fill="#ffffff"
          stroke="#11521d"
          strokeWidth="1.5"
        />
      </svg>
      <span className="wc-brand-text">WildCompass</span>
    </div>
  );
}

function ForgotPassword({ onBackToLogin, onCodeSent }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    if (onCodeSent) {
      onCodeSent(email.trim());
    }
  };

  return (
    <div className="wc-page">
      <div className="wc-card">
        <div className="wc-left">
          <img src="/camping.png" alt="Scout camping around campfire" />
        </div>

        <div className="wc-right">
          <BrandLogo />

          <h1 
          className="wc-title"
          style={{textAlign: 'left', width:'100%'}}
          >
            Forgot password?
            </h1>
          <p
  className="wc-subtitle"
  style={{
    textAlign: 'left',
    width: '100%',
    maxWidth: '270px',
    margin: '0 0 22px 0',
  }}
>
  Don&apos;t worry! Please enter the email associated with your account
</p>
          <form onSubmit={handleSubmit} style={{width:'100%'}}>
            <div
             className="wc-field"
             style={{textAlign:'left', display:'block',width:'100%'}}
             >
              <label
               htmlFor="wc-email"
               className="wc-label"
               style={{textAlign:'left',display:'block',width:'100%'}}
               >
                Email
              </label>
              <input
                id="wc-email"
                type="email"
                className="wc-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="wc-btn">
              Send Code
            </button>
          </form>

          <p className="wc-footer-text">
            Remember your password?{' '}
            <button
              type="button"
              className="wc-link-btn"
              onClick={onBackToLogin}
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;