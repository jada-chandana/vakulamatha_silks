
import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowLeft,
  UserRoundPlus,
} from "lucide-react";
import "./signup.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Signup({ onSignupSuccess, onLoginClick, onBack }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));

      onSignupSuccess?.(data.user);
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
              <UserRoundPlus size={25} />
            </div>

            <span>SRI VAKULAMATHA SILKS</span>
            <small>Your tradition, our passion.</small>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">JOIN OUR FAMILY</span>
            <h1>Create <em>Account</em></h1>
            <p>Register to enjoy a beautiful shopping experience.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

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
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="auth-field">
              <label>Password</label>

              <div className="auth-password">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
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
              {loading ? "CREATING ACCOUNT..." : "CREATE MY ACCOUNT"}
            </button>

          </form>

          <div className="auth-switch">
            Already have an account?
            <button type="button" onClick={onLoginClick}>
              Login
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

export default Signup;
