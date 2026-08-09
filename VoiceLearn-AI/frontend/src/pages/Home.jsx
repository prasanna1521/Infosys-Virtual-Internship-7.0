import React, { useState, useEffect } from "react";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

import {
  FaMicrophone,
  FaBookOpen,
  FaChartLine,
  FaFire,
  FaRobot,
  FaArrowRight,
  FaPlayCircle,
  FaTrophy,
  FaStar,
  FaBrain,
  FaBolt
} from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "Learner",
    streak: 3,
    xp: 160,
    lessons: 0,
    score: 85
  });

  useEffect(() => {
    const loadAndCalculateStreak = () => {
      const currentUser = localStorage.getItem("currentUser");
      const users = JSON.parse(localStorage.getItem("users")) || {};
      const voiceUser = JSON.parse(localStorage.getItem("voicelearnUser")) || {};
      const storedProgress = JSON.parse(localStorage.getItem("userProgress")) || {};

      const userObj = (currentUser && users[currentUser]) || voiceUser || {};

      // User Name Fallback
      const name = userObj.name || (currentUser ? currentUser.split("@")[0] : "Learner");

      // XP Calculation
      const xp = userObj.xp !== undefined 
        ? userObj.xp 
        : (storedProgress.xp !== undefined ? storedProgress.xp : 160);

      // ==========================================
      // 🔥 DAILY STREAK AUTO-UPDATE LOGIC
      // ==========================================
      const todayStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format
      const lastLoginDateStr = localStorage.getItem("lastLoginDate") || userObj.lastLoginDate;
      let currentStreak = Number(userObj.streak || storedProgress.streak || 3);

      if (!lastLoginDateStr) {
        // మొదటిసారి లాగిన్ అయినప్పుడు
        currentStreak = 3; // లేదా 1 (మీ Navbar లో ప్రస్తుతం 3 ఉంది కాబట్టి 3 గా సెట్ చేసాం)
        localStorage.setItem("lastLoginDate", todayStr);
      } else {
        const lastLogin = new Date(lastLoginDateStr);
        const today = new Date(todayStr);

        // డేస్ వ్యత్యాసం (Difference in Days)
        const diffTime = today.getTime() - lastLogin.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 3600 * 24));

        if (diffDays === 1) {
          // వరుసగా మరుసటి రోజు లాగిన్ అయితే Streak +1 పెరుగుతుంది
          currentStreak += 1;
          localStorage.setItem("lastLoginDate", todayStr);
        } else if (diffDays > 1) {
          // 1 రోజు కంటే ఎక్కువ గ్యాప్ వస్తే (గ్యాప్ వస్తే మళ్ళీ 1 నుండి స్టార్ట్)
          currentStreak = 1;
          localStorage.setItem("lastLoginDate", todayStr);
        }
        // diffDays === 0 అయితే ఈ రోజే లాగిన్ అయ్యారు కాబట్టి ఎలాంటి మార్పు ఉండదు
      }

      // LocalStorage లో అప్‌డేటెడ్ Streak ని సేవ్ చేయడం
      localStorage.setItem("streak", currentStreak);
      userObj.streak = currentStreak;
      userObj.lastLoginDate = todayStr;
      
      if (currentUser && users[currentUser]) {
        users[currentUser] = userObj;
        localStorage.setItem("users", JSON.stringify(users));
      }
      localStorage.setItem("voicelearnUser", JSON.stringify(userObj));

      // Completed Lessons & AI Score
      const completedLessons = userObj.completedLessons || userObj.completedSpeakingLessons || [];
      const lessonsCount = Array.isArray(completedLessons) ? completedLessons.length : Number(completedLessons) || 0;
      const score = userObj.aiScore || storedProgress.score || (lessonsCount > 0 ? 88 : 85);

      setUserData({
        name: name,
        streak: currentStreak,
        xp: Number(xp),
        lessons: lessonsCount,
        score: Number(score)
      });
    };

    loadAndCalculateStreak();

    window.addEventListener("storage", loadAndCalculateStreak);
    window.addEventListener("profileUpdated", loadAndCalculateStreak);

    return () => {
      window.removeEventListener("storage", loadAndCalculateStreak);
      window.removeEventListener("profileUpdated", loadAndCalculateStreak);
    };
  }, []);

  return (
    <div className="home">
      {/* Background */}
      <div className="bg-circle bg1"></div>
      <div className="bg-circle bg2"></div>
      <div className="bg-circle bg3"></div>

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">
            <FaBolt />
            <span>AI Powered English Learning</span>
          </div>

          <h1>
            Master English
            <br />
            with <span>Artificial Intelligence</span>
          </h1>

          <p>
            Practice speaking, improve pronunciation, increase fluency, and receive real-time AI feedback. Learn confidently with VoiceLearn AI.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/speaking-practice")}
            >
              <FaMicrophone />
              Start Speaking
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/lessons")}
            >
              <FaBookOpen />
              Explore Lessons
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="assistant-card">
            <div className="assistant-avatar">🤖</div>
            <h2>
              Hello,
              <br />
              {userData.name}
            </h2>
            <p>Your AI coach is ready. Let's improve your English today.</p>

            <button onClick={() => navigate("/speaking-practice")}>
              Continue <FaArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="stats">
        <div className="stat-card">
          <div className="stat-icon fire">
            <FaFire />
          </div>
          <h2>{userData.streak}</h2>
          <p>Day Streak</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon xp">
            <FaStar />
          </div>
          <h2>{userData.xp}</h2>
          <p>XP Earned</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon lesson">
            <FaBookOpen />
          </div>
          <h2>{userData.lessons}</h2>
          <p>Lessons Completed</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon score">
            <FaChartLine />
          </div>
          <h2>{userData.score}%</h2>
          <p>AI Score</p>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="features">
        <div className="section-title">
          <h2>Why Choose VoiceLearn AI?</h2>
          <p>Everything you need to improve your speaking skills.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FaRobot />
            </div>
            <h3>AI Feedback</h3>
            <p>
              Receive instant pronunciation corrections, fluency analysis, and grammar suggestions.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaMicrophone />
            </div>
            <h3>Voice Practice</h3>
            <p>
              Practice real conversations, interviews, presentations, and daily English.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaBrain />
            </div>
            <h3>Smart Learning</h3>
            <p>AI recommends lessons based on your learning progress.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <FaTrophy />
            </div>
            <h3>Achievements</h3>
            <p>
              Earn XP, badges, coins, and maintain learning streaks.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTINUE LEARNING ================= */}
      <section className="learning-section">
        <div className="section-title">
          <h2>Continue Learning</h2>
          <p>Resume your learning journey</p>
        </div>

        <div className="learning-grid">
          {/* CARD 1 */}
          <div className="learning-card">
            <div className="course-image blue">🎤</div>
            <div className="course-content">
              <span className="course-level beginner">Beginner</span>
              <h3>Daily Conversation</h3>
              <p>Practice greetings, introductions, shopping, and daily communication.</p>

              <div className="progress">
                <div className="progress-fill" style={{ width: "75%" }}></div>
              </div>

              <div className="course-footer">
                <span>75% Completed</span>
                <button onClick={() => navigate("/speaking-practice")}>
                  Continue
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="learning-card">
            <div className="course-image purple">💼</div>
            <div className="course-content">
              <span className="course-level intermediate">Intermediate</span>
              <h3>Interview Skills</h3>
              <p>Practice HR, Technical, and Communication Interviews.</p>

              <div className="progress">
                <div className="progress-fill" style={{ width: "45%" }}></div>
              </div>

              <div className="course-footer">
                <span>45% Completed</span>
                <button onClick={() => navigate("/interview-practice")}>
                  Continue
                </button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="learning-card">
            <div className="course-image green">🌍</div>
            <div className="course-content">
              <span className="course-level advanced">Advanced</span>
              <h3>Public Speaking</h3>
              <p>Improve confidence, fluency, and presentation skills.</p>

              <div className="progress">
                <div className="progress-fill" style={{ width: "90%" }}></div>
              </div>

              <div className="course-footer">
                <span>90% Completed</span>
                <button onClick={() => navigate("/speaking-practice")}>
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AI COACH ================= */}
      <section className="coach-section">
        <div className="coach-card">
          <div className="coach-left">
            <div className="coach-avatar">🤖</div>
          </div>

          <div className="coach-right">
            <h2>Your AI Coach</h2>
            <h3>Excellent Progress!</h3>
            <p>
              You improved your pronunciation by <strong>12%</strong> this week. Keep practicing daily to unlock more rewards and improve your speaking confidence.
            </p>
            <button onClick={() => navigate("/speaking-practice")}>
              <FaPlayCircle /> Practice Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= DAILY CHALLENGE ================= */}
      <section className="challenge-section">
        <div className="challenge-card">
          <h2>🔥 Daily Challenge</h2>
          <ul>
            <li>✅ Practice Speaking for 15 Minutes</li>
            <li>✅ Complete One Lesson</li>
            <li>✅ Earn 100 XP</li>
            <li>✅ Maintain Your Daily Streak</li>
          </ul>

          <div className="reward-box">
            <h3>Reward</h3>
            <h1>🏆 +100 XP</h1>
          </div>
        </div>
      </section>

      {/* ================= QUICK ACTIONS ================= */}
      <section className="quick-section">
        <div className="section-title">
          <h2>Quick Actions</h2>
          <p>Access everything with one click</p>
        </div>

        <div className="quick-grid">
          <div className="quick-card" onClick={() => navigate("/speaking-practice")}>
            🎤
            <h3>Voice Practice</h3>
          </div>

          <div className="quick-card" onClick={() => navigate("/lessons")}>
            📚
            <h3>Lessons</h3>
          </div>

          <div className="quick-card" onClick={() => navigate("/dashboard")}>
            📊
            <h3>Dashboard</h3>
          </div>

          <div className="quick-card" onClick={() => navigate("/gamification")}>
            🏆
            <h3>Achievements</h3>
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section className="achievement-section">
        <div className="section-title">
          <h2>🏆 Your Achievements</h2>
          <p>Keep learning and unlock new milestones</p>
        </div>

        <div className="achievement-grid">
          <div className="achievement-card">
            <div className="achievement-icon">🔥</div>
            <h3>{userData.streak} Day Streak</h3>
            <p>Practiced continuously for {userData.streak} days.</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">⭐</div>
            <h3>{userData.xp} XP</h3>
            <p>Earned through speaking activities.</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">🎤</div>
            <h3>Voice Master</h3>
            <p>Completed multiple speaking sessions.</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">🤖</div>
            <h3>AI Explorer</h3>
            <p>Used AI Feedback in multiple lessons.</p>
          </div>
        </div>
      </section>

      {/* ================= WEEKLY REPORT ================= */}
      <section className="report-section">
        <div className="report-card">
          <h2>📈 Weekly Progress</h2>
          <div className="week-grid">
            <div className="week-item">
              <h3>Mon</h3>
              <span>20 min</span>
            </div>
            <div className="week-item">
              <h3>Tue</h3>
              <span>35 min</span>
            </div>
            <div className="week-item">
              <h3>Wed</h3>
              <span>15 min</span>
            </div>
            <div className="week-item">
              <h3>Thu</h3>
              <span>40 min</span>
            </div>
            <div className="week-item">
              <h3>Fri</h3>
              <span>50 min</span>
            </div>
            <div className="week-item">
              <h3>Sat</h3>
              <span>30 min</span>
            </div>
            <div className="week-item">
              <h3>Sun</h3>
              <span>45 min</span>
            </div>
          </div>
        </div>

        <div className="tips-card">
          <h2>💡 AI Tip</h2>
          <p>
            Practice English for <strong>15 minutes every day</strong> instead of studying only once a week. Daily consistency improves fluency much faster.
          </p>

          <button onClick={() => navigate("/speaking-practice")}>
            Practice Now
          </button>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="cta-section">
        <h2>Ready to Speak Like a Pro?</h2>
        <p>Continue your learning journey with AI-powered voice practice.</p>
        <button className="cta-btn" onClick={() => navigate("/speaking-practice")}>
          <FaMicrophone /> Start Speaking
        </button>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="footer-logo">
          🎤 Voice<span>Learn</span> AI
        </div>
        <p>Learn • Practice • Improve • Achieve</p>
        <div className="footer-links">
          <span>Privacy</span>
          <span>Support</span>
          <span>Contact</span>
        </div>
        <h4>© 2026 VoiceLearn AI. All Rights Reserved.</h4>
      </footer>
    </div>
  );
}

export default Home;
