import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaMicrophoneAlt
} from "react-icons/fa";

import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim().toLowerCase();
    const password = e.target.password.value.trim();

    const userData = {
      name: name,
      email: email,
      password: password,
    };

    // 'user' అనే కీ తో సేవ్ చేస్తున్నాము (లే అవుట్ మరియు సైన్ ఇన్‌ల కోసం)
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("voicelearnUser", JSON.stringify(userData));

    alert("Registration Successful 🎉");
    navigate("/");
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* LEFT */}
        <div className="register-left">
          <div className="logo">
            <FaMicrophoneAlt />
          </div>

          <h1>
            Voice<span>Learn</span> AI
          </h1>

          <h2>Start Your AI Learning Journey</h2>

          <p>
            Learn English with AI voice practice, smart lessons, quizzes,
            achievements and real-time pronunciation analysis.
          </p>

          <div className="feature-box">🎤 Voice Practice</div>
          <div className="feature-box">🤖 AI Tutor</div>
          <div className="feature-box">🏆 Achievements</div>
          <div className="feature-box">📊 Progress Dashboard</div>
        </div>

        {/* RIGHT */}
        <div className="register-right">
          <div className="register-card">
            <h2>Create Account</h2>
            <p>Join VoiceLearn AI today</p>

            <form onSubmit={handleRegister}>
              <div className="input-box">
                <FaUser className="icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                />
              </div>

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
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                />
              </div>

              <button type="submit" className="register-btn">
                Create Account
              </button>
            </form>

            <div className="login-link">
              Already have an account? <Link to="/">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;