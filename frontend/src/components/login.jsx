
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, UserRound } from "lucide-react";
import "./login.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Login({ onLoginSuccess, onSignupClick, onBack }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));

      onLoginSuccess?.(data.user);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <button className="auth-back" onClick={onBack} type="button">
          <ArrowLeft size={17} />
          Back to Store
        </button>

        <div className="auth-card">

          <div className="auth-brand">
            <div className="auth-logo">
              <UserRound size={25} />
            </div>

            <span>SRI VAKULAMATHA SILKS</span>
            <small>Your tradition, our passion.</small>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h1>Sign <em>In</em></h1>
            <p>Login to explore your shopping experience.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>

              <div className="auth-password">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "PLEASE WAIT..." : "LOGIN TO YOUR ACCOUNT"}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?
            <button type="button" onClick={onSignupClick}>
              Create Account
            </button>
          </div>

          <div className="auth-footer">
            SRI VAKULAMATHA SILKS
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
