import React, { useState, useEffect } from "react";
import "../styles/Certification.css";

function Certification() {
  const [userName, setUserName] = useState("Learner");
  const [userProgress, setUserProgress] = useState({
    level1Completed: false,
    level2Completed: false,
    level3Completed: false,
    interviewCompleted: false
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser] || JSON.parse(localStorage.getItem("voicelearnUser")) || {};
    
    // User Name
    setUserName(user.name || (currentUser ? currentUser.split("@")[0] : "Learner"));

    // Completed Lessons & Revision Check from localStorage
    const completedLessons = user.completedSpeakingLessons || user.completedLessons || [];
    const completedInterviews = user.completedInterviews || [];
    
    // Level 1 Complete అయిందా లేదా చెక్ చేయడానికి లాజిక్
    // (Level 1 completed tag లేదా లెవెల్ 1 టాస్కులు/రివిజన్ పూర్తయితే true అవుతుంది)
    const isL1Done = user.level1Completed || user.level1Done || completedLessons.includes("level1_completed") || completedLessons.includes("level1_revision");
    const isL2Done = user.level2Completed || user.level2Done || completedLessons.includes("level2_completed");
    const isL3Done = user.level3Completed || user.level3Done || completedLessons.includes("level3_completed");
    const isInterviewDone = completedInterviews.length > 0 || user.interviewDone || false;

    setUserProgress({
      level1Completed: isL1Done,
      level2Completed: isL2Done,
      level3Completed: isL3Done,
      interviewCompleted: isInterviewDone
    });
  }, []);

  // Total 4 Certificates Setup (3 Locked by default until criteria met)
  const certificates = [
    {
      id: 1,
      title: "VoiceLearn AI Beginner Certificate",
      level: "Level 1 - Basic Words",
      isUnlocked: userProgress.level1Completed,
      icon: "🏆",
      issueDate: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    },
    {
      id: 2,
      title: "Intermediate Speaking Certificate",
      level: "Level 2 - Simple Sentences",
      isUnlocked: userProgress.level2Completed,
      icon: "🟡",
      issueDate: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    },
    {
      id: 3,
      title: "Speaking Practice Master Certificate",
      level: "Level 3 - Speaking Practice",
      isUnlocked: userProgress.level3Completed,
      icon: "🔵",
      issueDate: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    },
    {
      id: 4,
      title: "AI Mock Interview Certificate",
      level: "AI Mock Interview",
      isUnlocked: userProgress.interviewCompleted,
      icon: "🤖",
      issueDate: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })
    }
  ];

  // Printable PDF Generator (Matches image style)
  const handleGeneratePDF = (cert) => {
    if (!cert.isUnlocked) return;

    const certWindow = window.open("", "_blank");
    certWindow.document.write(`
      <html>
        <head>
          <title>${cert.title} - ${userName}</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              margin: 0;
              background-color: #ffffff;
            }
            .certificate-outer {
              width: 850px;
              padding: 16px;
              border: 8px solid #2563eb;
              border-radius: 16px;
              box-sizing: border-box;
            }
            .certificate-inner {
              border: 2px dashed #cbd5e1;
              padding: 40px;
              border-radius: 12px;
              text-align: center;
            }
            .logo {
              font-size: 26px;
              font-weight: 800;
              color: #0f172a;
              margin-bottom: 24px;
            }
            .logo span { color: #2563eb; }
            .title {
              font-size: 30px;
              color: #1e293b;
              text-transform: uppercase;
              letter-spacing: 2px;
              margin: 10px 0;
              font-weight: 600;
            }
            .subtitle {
              font-size: 15px;
              color: #475569;
              margin-bottom: 20px;
            }
            .user-name {
              font-size: 34px;
              color: #2563eb;
              font-weight: 700;
              margin: 20px 0;
              text-decoration: underline;
              text-underline-offset: 6px;
              text-transform: capitalize;
            }
            .description {
              font-size: 15px;
              color: #475569;
              line-height: 1.6;
              margin: 0 auto 40px;
              max-width: 620px;
            }
            .footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              margin-top: 30px;
              padding-top: 20px;
            }
            .issued {
              font-size: 14px;
              color: #0f172a;
              font-weight: 600;
            }
            .signature {
              font-size: 16px;
              font-weight: 700;
              color: #2563eb;
              border-top: 2px solid #2563eb;
              padding-top: 4px;
              width: 200px;
              text-align: center;
            }
            @media print {
              body { background: none; }
            }
          </style>
        </head>
        <body>
          <div class="certificate-outer">
            <div class="certificate-inner">
              <div class="logo">Voice<span>Learn</span> AI</div>
              <div class="title">Certificate of Completion</div>
              <p class="subtitle">This certificate is proudly awarded to</p>
              <div class="user-name">${userName}</div>
              <p class="description">
                For successfully demonstrating proficiency and completing all required modules in<br/>
                <strong>${cert.title} (${cert.level})</strong>.
              </p>
              <div class="footer">
                <div class="issued"><strong>Issued On:</strong> ${cert.issueDate}</div>
                <div class="signature">VoiceLearn AI Official</div>
              </div>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    certWindow.document.close();
  };

  return (
    <div className="certification-page">
      <div className="cert-header">
        <h1>🏅 My Certifications</h1>
        <p>Complete all lessons & revision in each level to unlock your certificates.</p>
      </div>

      <div className="certificate-container">
        {certificates.map((cert) => (
          <div
            className={`certificate-card ${!cert.isUnlocked ? "locked" : ""}`}
            key={cert.id}
          >
            <div className="certificate-icon">{cert.icon}</div>

            <h2>{cert.title}</h2>
            <p className="level">{cert.level}</p>

            <p className="status">
              {cert.isUnlocked ? "✅ Certificate Available" : "🔒 Complete all lessons & revision"}
            </p>

            <button
              disabled={!cert.isUnlocked}
              onClick={() => handleGeneratePDF(cert)}
              style={{
                cursor: cert.isUnlocked ? "pointer" : "not-allowed",
                opacity: cert.isUnlocked ? 1 : 0.6
              }}
            >
              {cert.isUnlocked ? "View Certificate" : "Locked"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certification;