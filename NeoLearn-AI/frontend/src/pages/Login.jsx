import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loginUser = () => {
    setError("");

    // Email Validation
    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter and one number."
      );
      return;
    }

    const user = {
      email,
      name: email.split("@")[0],
    };

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("username", user.name);
    localStorage.setItem("currentUser", email);

    // ===========================
    // USER PROGRESS
    // ===========================

    let users =
      JSON.parse(localStorage.getItem("users")) || {};

    // If users is array, convert to object
    if (Array.isArray(users)) {
      users = {};
    }

    if (!users[email]) {
      users[email] = {
        xp: 0,
        coins: 0,
        completedLessons: 0,
        completedLessonIds: [],
        readingScore: 0,
        writingScore: 0,
        speakingScore: 0,
        quizScore: 0,
        totalQuiz: 0,
        streak: 0,
        lastLoginDate: "",
      };
    }

    const currentUser = users[email];

    const today = new Date().toISOString().split("T")[0];

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (!currentUser.lastLoginDate) {
      currentUser.streak = 1;
    } else if (currentUser.lastLoginDate === today) {
      // Same day login -> do nothing
    } else if (currentUser.lastLoginDate === yesterdayStr) {
      currentUser.streak += 1;
    } else {
      currentUser.streak = 1;
    }

    currentUser.lastLoginDate = today;

    users[email] = currentUser;

    localStorage.setItem("users", JSON.stringify(users));

    console.log(users[email]);

    alert("Login Successful ✅");

    navigate("/assessment");
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <h1>🤖 NeoLearn AI</h1>
        <h2>Your Personal AI Literacy Tutor</h2>

        <p>
          Learn Reading, Writing, Speaking and Communication
          using Artificial Intelligence.
        </p>
      </div>

      <div className="login-box">

        <h1>Welcome Back</h1>

        <p>Continue your learning journey</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p
            style={{
              color: "red",
              marginTop: "10px",
            }}
          >
            {error}
          </p>
        )}

        <button onClick={loginUser}>
          Login
        </button>

        <p
          className="create-account"
          onClick={() => navigate("/signup")}
        >
          New learner? Create Account
        </p>

      </div>

    </div>
  );
}

export default Login;