import { useState } from 'react';
import './signupscreen.css';
function signupscreen({ onSwitchToLogin, onAccountCreated }) {
  const [formData, setFormData] = useState({
    firstName: '',
    secondName: '',
    email: '',
    phone: '',
    city: '',
    gender: '',
    dateOfBirth: '',
    role: '',
    group: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errorMsg) setErrorMsg('');
    if (successMsg) setSuccessMsg('');
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.secondName.trim()) {
      setErrorMsg('Please enter both your first name and second name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!formData.city || !formData.gender || !formData.role || !formData.group) {
      setErrorMsg('Please select your city, gender, role, and group.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }
    if (!formData.agreeTerms) {
      setErrorMsg('Please agree to the Terms to create your account.');
      return;
    }
    setErrorMsg('');
    setSuccessMsg(`Account created for ${formData.firstName} ${formData.secondName}!`);

    if (onAccountCreated) {
      onAccountCreated(formData);
    }
  };
  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-image-col">
          <img src="/camping.png" alt="Scout camping around campfire" />
        </div>
        <div className="signup-form-col">
          <div className="signup-brand">
            <svg className="signup-compass" viewBox="0 0 44 44" fill="none">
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
            <span className="signup-brand-name">WildCompass</span>
          </div>
          <h1 className="signup-title">Create Your Account</h1>
          {errorMsg && <div className="signup-error">{errorMsg}</div>}
          {successMsg && <div className="signup-success">{successMsg}</div>}
          <form onSubmit={handleSubmit} className="signup-form">
            {/* First Name + Second Name */}
            <div className="signup-row">
              <div className="signup-field">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="signup-field">
                <label htmlFor="secondName">Second Name</label>
                <input
                  id="secondName"
                  name="secondName"
                  type="text"
                  placeholder="Second Name"
                  value={formData.secondName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="signup-field signup-full">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="signup-row">
              <div className="signup-field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="signup-field">
                <label htmlFor="city">City</label>
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select City</option>
                  <option value="Cairo">Cairo</option>
                  <option value="Giza">Giza</option>
                  <option value="Alexandria">Alexandria</option>
                  <option value="Luxor">Luxor</option>
                  <option value="Aswan">Aswan</option>
                </select>
              </div>
            </div>
            <div className="signup-row">
              <div className="signup-field">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
              <div className="signup-field">
                <label htmlFor="dateOfBirth">Date of Birth</label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="signup-row">
              <div className="signup-field">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Role</option>
                  <option value="Scout">Scout</option>
                  <option value="Leader">Leader</option>
                  <option value="Coordinator">Coordinator</option>
                </select>
              </div>
              <div className="signup-field">
                <label htmlFor="group">Group</label>
                <select
                  id="group"
                  name="group"
                  value={formData.group}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Group</option>
                  <option value="Eagle Patrol">Eagle Patrol</option>
                  <option value="Trailblazers">Trailblazers</option>
                  <option value="Campfire Crew">Campfire Crew</option>
                </select>
              </div>
            </div>
            <div className="signup-row">
              <div className="signup-field">
                <label htmlFor="password">Password</label>
                <div className="signup-pass-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="signup-eye-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="signup-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="signup-pass-wrap">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="signup-eye-btn"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirmPassword ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <label className="signup-terms">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                required
              />
              <span>
                I agree to <a href="#terms" onClick={(e) => e.preventDefault()}>Terms</a>
              </span>
            </label>
            <button type="submit" className="signup-submit-btn">
              Create Account
            </button>
          </form>
          <p className="signup-login-row">
            Already have an account?{' '}
            <button
              type="button"
              className="signup-login-link"
              onClick={onSwitchToLogin}
            >
              Log In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
export default signupscreen;