import { useEffect, useRef, useState } from 'react';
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

function VerifyEmail({ email = 'your email', onBackToLogin, onVerified }) {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(25);
  const [status, setStatus] = useState({ type: '', text: '' });
  const inputRefs = useRef([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const interval = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [seconds]);

  const formatTime = (totalSeconds) => {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const handleChange = (index, value) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setStatus({ type: '', text: '' });

    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (seconds > 0) return;
    setSeconds(25);
    setDigits(['', '', '', '']);
    setStatus({
      type: 'notice',
      text: `Code sent again to ${email}.`,
    });
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < 4) {
      setStatus({
        type: 'error',
        text: 'Please enter the 4-digit code.',
      });
      return;
    }
    setStatus({ type: '', text: '' });
    if (onVerified) {
      onVerified(code);
    } else {
      setStatus({
        type: 'notice',
        text: `Verified code: ${code}`,
      });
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

          <h1 className="wc-title">Please check your email</h1>
          <p
            className="wc-subtitle"
            style={{ textAlign: 'center', width: '100%', maxWidth: '100%' }}
          >
            We&apos;ve sent a code to your email
        </p>
          {status.text && (
            <div className={status.type === 'error' ? 'wc-error' : 'wc-notice'}>
              {status.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div
  className="wc-otp-row"
  style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    margin: '0 auto 22px',
  }}
>
  {digits.map((digit, index) => (
    <input
      key={index}
      ref={(el) => (inputRefs.current[index] = el)}
      type="text"
      inputMode="numeric"
      maxLength={1}
      className="wc-otp-input"
      style={{
        width: '52px',
        height: '46px',
        padding: '0',
        margin: '0',
        textAlign: 'center',
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#111827',
        backgroundColor: '#ffffff',
        border: '1px solid #d1d5db',
        borderRadius: '6px',
        outline: 'none',
        boxSizing: 'border-box',
      }}
      value={digit}
      onChange={(e) => handleChange(index, e.target.value)}
      onKeyDown={(e) => handleKeyDown(index, e)}
      aria-label={`Code digit ${index + 1}`}
    />
  ))}
</div>

            <button type="submit" className="wc-btn">
              Verify
            </button>
          </form>

          <div className="wc-resend-wrap">
            <button
              type="button"
              className="wc-resend-btn"
              onClick={handleResend}
              disabled={seconds > 0}
            >
              Send code again
            </button>{' '}
            <span>{formatTime(seconds)}</span>
          </div>

          <div className="wc-back-wrap">
            <button
              type="button"
              className="wc-link-btn"
              onClick={onBackToLogin}
            >
              Back to Log in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;
