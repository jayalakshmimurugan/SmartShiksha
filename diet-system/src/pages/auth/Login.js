import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, School, Eye, EyeOff, Sparkles } from 'lucide-react';
import './Login.css';
import background from "../../assets/background.jpg";




const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login
    setTimeout(() => {
  localStorage.setItem('isAuthenticated', 'true');
  localStorage.setItem('userRole', 'admin');
  navigate('/dashboard');
}, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">
            <div className="logo-icon">
              <School size={32} />
            </div>
            <div>
              <h1 className="login-title">DIET Dashboard</h1>
              <p className="login-subtitle">District Institute of Education & Training</p>
            </div>
          </div>
          <div className="login-badge">
            <Sparkles size={16} />
            <span>Admin Portal</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              <Mail size={18} />
              <span>DIET Email</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@diet.gov.in"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              <Lock size={18} />
              <span>Password</span>
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="form-input"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <Lock size={20} />
                <span>Access Dashboard</span>
              </>
            )}
          </button>

          <div className="login-footer">
            <p className="disclaimer">
              <strong>Note:</strong> Access restricted to DIET faculty & administrators only.
            </p>
            <div className="role-info">
              <div className="role-badge">Admin</div>
              <div className="role-badge">Faculty</div>
              <div className="role-badge">Principal</div>
            </div>
          </div>
        </form>
      </div>

      <div className="login-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
    </div>
  );
};

export default Login;
