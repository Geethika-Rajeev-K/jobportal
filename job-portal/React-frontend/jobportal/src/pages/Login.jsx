import { useState, useEffect } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:8080/auth/csrf", {
      withCredentials: true
    }).catch(() => {});
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await login({ email, password });
     localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("userId", response.userId);
localStorage.setItem("role", response.role);
localStorage.setItem("email", response.email);
localStorage.setItem("fullName", response.fullName);

localStorage.setItem(
  "isClient",
  response.isClient
);

localStorage.setItem(
  "activePanel",
  response.role
);

localStorage.setItem(
  "partnerId",
  response.partnerId || ""
);

console.log(response);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setMessage("Invalid Email or Password");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modern-login">
      {/* Left Side - Hero Section */}
      <div className="login-hero">
        <div className="hero-content">
          <div className="hero-logo">
            <span className="logo-icon">🎯</span>
            <span className="logo-text">JobPortal</span>
          </div>
          <h1 className="hero-title">
            Your Career <br />
            Starts Here
          </h1>
          <p className="hero-subtitle">
            Browse jobs from top companies hiring freshers and graduates right now.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Live Jobs</span>
            </div>
            <div className="stat">
              <span className="stat-number">500+</span>
              <span className="stat-label">Companies</span>
            </div>
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Registered Users</span>
            </div>
          </div>
        </div>
      </div>


      {/* Right Side - Login Form */}
      <div className="login-form-section">
        <div className="form-container">
          <div className="form-header">
            <h2>Welcome Back! 👋</h2>
            <p>Sign in to continue your job search journey</p>
          </div>

          {message && (
            <div className="error-alert">
              <span>⚠️</span> {message}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-field">
                <span className="field-icon">📧</span>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-field">
                <span className="field-icon">🔒</span>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? (
                <span className="btn-loading">
                  <span className="spinner"></span> Signing in...
                </span>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          <div className="demo-section">
            <p className="demo-title">Demo Credentials</p>
            <div className="demo-box">
              <div className="demo-row">
                <span>Email:</span>
                <code>admin1@gmail.com</code>
              </div>
              <div className="demo-row">
                <span>Password:</span>
                <code>••••••••</code>
              </div>
            </div>
          </div>

          <p className="signup-link">
            Don't have an account? <a href="#">Register Now</a>
          </p>
        </div>
      </div>
    </div>
  );
  return Map.of(
        "message", "Login successful",
        "accessToken", accessToken,
        "refreshToken", refreshToken,
        "userId", user.getId().toString(),
        "role", user.getRole().name(),
        "email", user.getEmail(),
        "fullName", user.getFullName()
);
}

export default Login;