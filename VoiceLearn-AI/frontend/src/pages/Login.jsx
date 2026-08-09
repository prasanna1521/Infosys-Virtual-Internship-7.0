import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaMicrophoneAlt,
  FaGoogle,
  FaGithub,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Inputs లో ఉన్న ఎక్స్ట్రా స్పేసెస్ ని తీసివేసి, లోయర్‌కేస్ చేయడం
    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value.trim();

    // LocalStorage నుండి డేటాని ఫెచ్ చేయడం
    const userObj = JSON.parse(localStorage.getItem("user"));
    const voiceLearnUserObj = JSON.parse(localStorage.getItem("voicelearnUser"));
    const usersMap = JSON.parse(localStorage.getItem("users")) || {};

    // 1. 'user' key తో ఉన్న డెటా ని చెక్ చేయడం
    // 2. 'voicelearnUser' key తో ఉన్న డెటా ని చెక్ చేయడం
    // 3. 'users' map లో ఉన్న యూజర్ ని చెక్ చేయడం
    let matchedUser = null;

    if (userObj && userObj.email?.trim().toLowerCase() === email) {
      matchedUser = userObj;
    } else if (
      voiceLearnUserObj &&
      voiceLearnUserObj.email?.trim().toLowerCase() === email
    ) {
      matchedUser = voiceLearnUserObj;
    } else if (usersMap[email]) {
      matchedUser = usersMap[email];
    }

    // యూజర్ ఉండి ప్యాస్‌వర్డ్ మ్యాచ్ అయితే లాగిన్ సక్సెస్ అవుతుంది
    if (matchedUser && matchedUser.password === password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", email);

      const preferredLanguage = localStorage.getItem("preferredLanguage");

      if (preferredLanguage) {
        navigate("/home");
      } else {
        navigate("/language");
      }
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side */}
        <div className="left-side">
          <div className="brand">
            <div className="logo">
              <FaMicrophoneAlt />
            </div>
            <h1>
              Voice<span>Learn</span> AI
            </h1>
          </div>

          <h2>
            Learn English
            <br />
            with AI Voice Coach
          </h2>

          <p>
            Improve your pronunciation, communication, confidence and fluency
            using Artificial Intelligence.
          </p>

          <div className="features">
            <div className="feature">🎤 AI Speaking Practice</div>
            <div className="feature">📊 Smart Progress Tracking</div>
            <div className="feature">🏆 Badges & Rewards</div>
            <div className="feature">🤖 Personalized AI Tutor</div>
          </div>
        </div>

        {/* Right Side */}
        <div className="right-side">
          <div className="login-card">
            <h2>Welcome Back 👋</h2>
            <p>Login to continue your learning journey</p>

            <form onSubmit={handleLogin}>
              <div className="input-box">
                <FaEnvelope className="icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="input-box">
                <FaLock className="icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  required
                />
                <span
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <div className="forgot">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <button type="submit" className="login-btn">
                Login
              </button>
            </form>

            <div className="divider">OR</div>

            <div className="social-buttons">
              <button
                type="button"
                onClick={() =>
                  window.open("https://accounts.google.com/", "_blank")
                }
              >
                <FaGoogle />
                Google
              </button>

              <button
                type="button"
                onClick={() =>
                  window.open("https://github.com/login", "_blank")
                }
              >
                <FaGithub />
                GitHub
              </button>
            </div>

            <div className="register">
              Don't have an account? <Link to="/register">Create Account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
