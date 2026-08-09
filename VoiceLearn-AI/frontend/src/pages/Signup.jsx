import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    // Spaces remove chesaali & Email ni lowercase loki maarchaali
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      alert("Please enter both email and password!");
      return;
    }

    // Patha users details LocalStorage nundi theesukovaali
    const existingUsers = JSON.parse(localStorage.getItem("users")) || {};

    // Already email unnodho ledho check cheyaali
    if (existingUsers[cleanEmail]) {
      alert("Account already exists with this email! Please login.");
      navigate("/login");
      return;
    }

    // Krottha user info save cheyaali
    existingUsers[cleanEmail] = {
      name: name.trim() || "User",
      email: cleanEmail,
      password: cleanPassword, // Cleaned exact password
      xp: 0,
      coins: 0,
      completedSpeakingLessons: []
    };

    // LocalStorage lo users list update cheyaali
    localStorage.setItem("users", JSON.stringify(existingUsers));

    // Current logged-in user email ni set cheyaali
    localStorage.setItem("currentUser", cleanEmail);
    localStorage.setItem("userEmail", cleanEmail);

    alert("Account created successfully!");
    navigate("/home");
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSignup} className="auth-card">
        <h2>Create Account</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
