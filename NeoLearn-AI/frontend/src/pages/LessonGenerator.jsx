import React, { useState } from 'react';
import axios from 'axios';
import "../styles/LessonGenerator.css"; // Pure CSS File Import

const LessonGenerator = () => {
  const [topic, setTopic] = useState('');
  const [difficultyLevel, setDifficultyLevel] = useState('Beginner');
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateLesson = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');
    setLesson(null);

    try {
      const response = await axios.post('http://localhost:8080/api/v1/lessons/generate', {
        topic,
        difficultyLevel
      });
      setLesson(response.data);
    } catch (err) {
      console.error(err);
      setError('Something went wrong! Check if Spring Boot backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="neo-container">
      <div className="neo-wrapper">
        
        {/* Header */}
        <header className="neo-header">
          <h1 className="neo-title">NeoLearn-AI</h1>
          <p className="neo-subtitle">Instant AI-Powered Dynamic Tech Lessons</p>
        </header>

        {/* Input Form */}
        <form onSubmit={handleGenerateLesson} className="neo-form">
          <div className="neo-form-group">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Python Inheritance, React Hooks, Graph Algorithms"
              className="neo-input"
              required
            />
            <select
              value={difficultyLevel}
              onChange={(e) => setDifficultyLevel(e.target.value)}
              className="neo-select"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="neo-btn">
            {loading ? 'AI Content Generating...' : 'Generate AI Lesson 🚀'}
          </button>
        </form>

        {/* Error Handling */}
        {error && <div className="neo-error">{error}</div>}

        {/* Lesson Display Card */}
        {lesson && (
          <div className="neo-lesson-card">
            <div style={{ borderBottom: '1px solid #334155', paddingBottom: '1rem' }}>
              <span className="neo-badge">{lesson.topic}</span>
              <p className="neo-summary">{lesson.summary}</p>
            </div>

            {/* Sub-sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lesson.sections?.map((section, index) => (
                <div key={index} className="neo-section-item">
                  <h3 className="neo-section-title">{section.heading}</h3>
                  <p className="neo-section-desc">{section.explanation}</p>
                  
                  {section.codeSnippet && (
                    <pre className="neo-code-block">
                      <code>{section.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            {lesson.keyTakeaways && (
              <div className="neo-takeaways">
                <h4 className="neo-takeaways-title">📌 Key Takeaways</h4>
                <ul className="neo-takeaways-list">
                  {lesson.keyTakeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default LessonGenerator;
