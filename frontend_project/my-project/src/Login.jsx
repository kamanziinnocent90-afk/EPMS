// Login.jsx
import React, { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });

      setLoading(false);

      if (response.status === 200) {
        localStorage.setItem("isLoggedIn", "true");
        if (onLogin) onLogin();
      } else {
        setError(response.data?.message || "Unexpected response");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Login failed. Check credentials or server.");
      console.error("Login Error:", err);
    }
  };

  return (
    <div className="form-container">
      <h2>LOGIN FORM</h2>

      {error && (
        <div style={{ color: "#b91c1c", marginBottom: 12 }}>{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label style={{ marginTop: 12 }}>Password</label>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Load"}
        </button>
      </form>
    </div>
  );
}
