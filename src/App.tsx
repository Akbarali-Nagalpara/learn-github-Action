import React, { useState, useEffect } from 'react';
import architectBanner from './assets/architect_banner.png';
import './App.css';

// Interface for simulated toast notifications
interface Toast {
  id: string;
  type: 'success' | 'danger' | 'info';
  message: string;
}

function App() {
  // Theme Management
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  // Auth Navigation
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Validation & Helpers
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Derived password strength calculations (re-calculated on every render, avoiding useEffect side-effects)
  const getPasswordStrengthInfo = () => {
    if (!password) {
      return { score: 0, text: '' as 'Weak' | 'Medium' | 'Strong' | '' };
    }

    let score = 0;
    
    // Length check
    if (password.length >= 6) score += 1;
    // Number or Special Char check
    if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;
    // Strong checking: uppercase, number, symbol and length >= 8
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
      score += 1;
    }

    let text: 'Weak' | 'Medium' | 'Strong' | '' = '';
    if (score === 1) text = 'Weak';
    else if (score === 2) text = 'Medium';
    else if (score === 3) text = 'Strong';

    return { score, text };
  };

  const { score: passwordStrength, text: strengthText } = getPasswordStrengthInfo();

  // Simulated Toast Notifications
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Simulated Architectural Dashboard State
  const projectId = 'PRJ-9042-OAKRIDGE';
  const [isCopied, setIsCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    'Studio ArcPlan engine initialized...',
    'Awaiting client session authentication...'
  ]);

  // Sync theme to root element data attribute
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Helper to add toast notifications
  const showToast = (message: string, type: 'success' | 'danger' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
    
    // Automatically prune toast after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Switch tabs cleanly and reset form fields
  const handleTabChange = (tab: 'login' | 'signup') => {
    setActiveTab(tab);
    setErrors({});
    setPassword('');
    setConfirmPassword('');
    setAgreeTerms(false);
  };

  // Toggle Theme between Light & Dark Mode
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    showToast(`Switched to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, 'info');
  };

  // Field validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Email checks
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // Password checks
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (activeTab === 'signup') {
      if (!name) {
        newErrors.name = 'Full Name is required';
      }
      if (password !== confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      if (!agreeTerms) {
        newErrors.agreeTerms = 'You must accept the terms & conditions';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast('Please correct validation errors', 'danger');
      return;
    }

    if (activeTab === 'login') {
      // Simulate Successful Login
      setIsLoggedIn(true);
      if (!name) {
        setName(email.split('@')[0]);
      }
      showToast('Securely authenticated workspace.', 'success');
      setLogs([
        'Structural database connected successfully.',
        `Session initiated for client: ${email}`,
        'Loading 2D floorplans & high-resolution 3D renders...'
      ]);
    } else {
      // Simulate Successful Sign Up
      showToast('Client account provisioned successfully!', 'success');
      setLogs([
        'New Client Account provisioned in CRM.',
        `Created spatial workspace database for: ${email}`,
        'Welcome to Studio ArcPlan! Awaiting principal architect review.'
      ]);
      setIsLoggedIn(true);
    }
  };

  // Mock Copy Project Key to Clipboard
  const handleCopyProjectId = () => {
    navigator.clipboard.writeText(projectId);
    setIsCopied(true);
    showToast('Project Key copied to clipboard!', 'success');
    
    // Append to dashboard console log
    setLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Secure Project ID copied for integration.`
    ]);

    setTimeout(() => setIsCopied(false), 2000);
  };

  // Trigger Mock Dashboard Quick Actions
  const runSimulatedRender = () => {
    setLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] Querying ray-tracing GPU rendering engine...`,
      `[${new Date().toLocaleTimeString()}] Frame compiled. Dispatched exterior dusk lighting viewport preview.`
    ]);
    showToast('3D Render requested!', 'success');
  };

  // Logout action
  const handleLogout = () => {
    setIsLoggedIn(false);
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setAgreeTerms(false);
    showToast('Securely logged out of your session', 'info');
  };

  return (
    <div className="auth-wrapper" data-theme={theme}>
      {/* Animated blueprint grid background */}
      <div className="blueprint-grid"></div>

      {/* Floating Notifications */}
      <div className="notifications-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            {toast.type === 'success' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            )}
            {toast.type === 'danger' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            )}
            {toast.type === 'info' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
            )}
            <span>{toast.message}</span>
            <button className="toast-close-btn" onClick={() => removeToast(toast.id)}>×</button>
          </div>
        ))}
      </div>

      {!isLoggedIn ? (
        <div className="auth-container">
          {/* Aesthetic Architectural Banner Pane */}
          <div className="auth-banner-pane">
            <img src={architectBanner} alt="Modern Architectural Villa Design" className="banner-img-bg" />
            <div className="banner-overlay"></div>
            
            <div className="banner-header">
              <div className="brand-logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 22 22 2"></path>
                  <path d="M8 22V8h14"></path>
                  <path d="M14 22V14h8"></path>
                </svg>
                <span>Studio ArcPlan</span>
              </div>
            </div>

            <div className="banner-body">
              <h2>Designing <span>Spaces</span>.<br />Structuring <span>Dreams</span>.</h2>
              <p>An interactive, secure client portal to view custom architectural floorplans, interior moodboards, and high-fidelity exterior 3D renders.</p>
              
              <div className="feature-list">
                <div className="feature-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Interactive 2D Planning & Spatial Layouts</span>
                </div>
                <div className="feature-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Photorealistic Interior & Exterior Renders</span>
                </div>
                <div className="feature-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Direct Principal Architect Collaborations</span>
                </div>
              </div>
            </div>

            <div className="banner-footer">
              © {new Date().getFullYear()} Studio ArcPlan Ltd. All rights reserved.
            </div>
          </div>

          {/* Form Pane */}
          <div className="auth-form-pane">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>

            <div className="form-header">
              <h3>{activeTab === 'login' ? 'Client Access' : 'Register Project'}</h3>
              <p>{activeTab === 'login' ? 'Authenticate to view your project updates.' : 'Configure your secure client collaboration account.'}</p>
            </div>

            {/* Slidable Tab Toggle */}
            <div className="auth-tabs">
              <button 
                className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => handleTabChange('login')}
              >
                Sign In
              </button>
              <button 
                className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
                onClick={() => handleTabChange('signup')}
              >
                Sign Up
              </button>
              <div className={`tab-indicator ${activeTab === 'signup' ? 'signup-active' : ''}`}></div>
            </div>

            {/* Forms */}
            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              
              {activeTab === 'signup' && (
                <div className="form-group">
                  <div className="input-field-wrapper">
                    <input 
                      type="text" 
                      id="name"
                      placeholder=" "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field"
                    />
                    <label htmlFor="name" className="floating-label">Full Name</label>
                    <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    {name && (
                      <span className="field-validation-icon success">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    )}
                  </div>
                  {errors.name && (
                    <span className="error-msg">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                      </svg>
                      {errors.name}
                    </span>
                  )}
                </div>
              )}

              <div className="form-group">
                <div className="input-field-wrapper">
                  <input 
                    type="email" 
                    id="email"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                  />
                  <label htmlFor="email" className="floating-label">Email Address</label>
                  <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  {email && !errors.email && (
                    <span className="field-validation-icon success">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                  )}
                </div>
                {errors.email && (
                  <span className="error-msg">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <div className="input-field-wrapper">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password"
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field"
                  />
                  <label htmlFor="password" className="floating-label">Access Password</label>
                  <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  
                  <button 
                    type="button" 
                    className="toggle-password-btn" 
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <span className="error-msg">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="8" x2="12" y2="12"></line>
                      <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    {errors.password}
                  </span>
                )}
              </div>

              {/* Password Strength Gauge (Only shown during Sign Up) */}
              {activeTab === 'signup' && password.length > 0 && (
                <div className="strength-meter-container">
                  <div className="strength-bar-bg">
                    <div className="strength-bar-segment" style={{ backgroundColor: passwordStrength >= 1 ? 'var(--primary)' : 'transparent' }}></div>
                    <div className="strength-bar-segment" style={{ backgroundColor: passwordStrength >= 2 ? 'var(--primary)' : 'transparent', opacity: '0.6' }}></div>
                    <div className="strength-bar-segment" style={{ backgroundColor: passwordStrength >= 3 ? 'var(--primary)' : 'transparent', opacity: '0.3' }}></div>
                  </div>
                  <div className="strength-text">
                    <span>Password Security:</span>
                    <span style={{ 
                      color: 'var(--primary)',
                      fontWeight: '500'
                    }}>{strengthText}</span>
                  </div>
                </div>
              )}

              {activeTab === 'signup' && (
                <div className="form-group">
                  <div className="input-field-wrapper">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      id="confirmPassword"
                      placeholder=" "
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input-field"
                    />
                    <label htmlFor="confirmPassword" className="floating-label">Verify Password</label>
                    <svg className="field-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    {confirmPassword && confirmPassword === password && (
                      <span className="field-validation-icon success">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    )}
                  </div>
                  {errors.confirmPassword && (
                    <span className="error-msg">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                      </svg>
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>
              )}

              {activeTab === 'signup' ? (
                <div className="form-group">
                  <label className="checkbox-group">
                    <input 
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <div className="checkbox-custom">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="checkbox-label">
                      I accept the <a href="#terms">Terms & Specifications</a> and the <a href="#privacy">Data Consent policies</a>
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <span className="error-msg">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                      </svg>
                      {errors.agreeTerms}
                    </span>
                  )}
                </div>
              ) : (
                <div className="form-footer-links">
                  <label className="checkbox-group">
                    <input type="checkbox" />
                    <div className="checkbox-custom">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="checkbox-label">Remember workspace session</span>
                  </label>
                  <a href="#forgot" className="form-link">Forgot Password?</a>
                </div>
              )}

              <button type="submit" className="submit-btn">
                <span>{activeTab === 'login' ? 'Authenticate Project Session' : 'Register Workspace'}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* CLIENT WORKSPACE: Luxury Architect-Client Workspace Hub */
        <div className="dashboard-container">
          <div className="dashboard-header">
            <div className="user-profile">
              <div className="avatar-ring">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="user-details">
                <h4>{name}</h4>
                <p>Client Session ({email})</p>
              </div>
            </div>
            
            <div className="dashboard-actions">
              <button className="theme-toggle-btn" style={{ position: 'static' }} onClick={toggleTheme} aria-label="Toggle Theme">
                {theme === 'dark' ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                  </svg>
                )}
              </button>
              
              <button className="logout-btn" onClick={handleLogout}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <span>Disconnect Portal</span>
              </button>
            </div>
          </div>

          <div className="dashboard-grid">
            {/* Card 1: Project Details Token */}
            <div className="dashboard-card">
              <div className="card-title-group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <h5>Secure Project ID</h5>
              </div>
              <div>
                <span className="stat-desc">Your unique identifier used to access encrypted floorplans and files.</span>
                <div className="token-display-box">
                  <span>{projectId}</span>
                  <button className="copy-token-btn" onClick={handleCopyProjectId} aria-label="Copy project key">
                    {isCopied ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2: Architectural Logs Console */}
            <div className="dashboard-card" style={{ gridColumn: 'span 2' }}>
              <div className="card-title-group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 17 10 11 4 5"></polyline>
                  <line x1="12" y1="19" x2="20" y2="19"></line>
                </svg>
                <h5>Structural Engine Console</h5>
              </div>
              <div className="logs-console">
                {logs.map((log, index) => (
                  <div className="console-line" key={index}>
                    <span className="console-prompt">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 3: Interactive Blueprint and Approvals Center */}
            <div className="dashboard-card" style={{ gridColumn: 'span 3' }}>
              <div className="card-title-group">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
                <h5>Client Approvals & Rendering Integration Hub</h5>
              </div>
              
              <div className="action-items-list" style={{ marginTop: '0.5rem' }}>
                <div className="action-row">
                  <span>Approve 2D Interior Spatial Floorplans</span>
                  <button onClick={() => {
                    setLogs(prev => [
                      ...prev,
                      `[${new Date().toLocaleTimeString()}] Approved 2D interior spatial floorplans.`,
                      `[${new Date().toLocaleTimeString()}] Floorplans lock configured. Dispatched package file to structural engineer.`
                    ]);
                    showToast('Spatial Floorplans Approved!', 'success');
                  }}>Approve Spatial Plans</button>
                </div>
                
                <div className="action-row">
                  <span>Render 3D Exterior Dusk Lighting Preview</span>
                  <button onClick={runSimulatedRender}>Render 3D Viewport</button>
                </div>

                <div className="action-row">
                  <span>Schedule Site Inspection Consultation</span>
                  <button onClick={() => {
                    setLogs(prev => [
                      ...prev,
                      `[${new Date().toLocaleTimeString()}] Requested professional site inspection scheduling.`,
                      `[${new Date().toLocaleTimeString()}] System dispatched automated notice to Principal Architect.`
                    ]);
                    showToast('Site Inspection Request Queued!', 'info');
                  }} style={{ background: 'var(--primary-glow)', borderColor: 'var(--primary)' }}>Request Site Visit</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
