import React from 'react';
import lessonsData from '../data/lessons.json'; // The 55 lessons dataset
import { useDailyProgress } from '../hooks/useDailyProgress';

function LessonSelection() {
  const { progress, completeLesson } = useDailyProgress();
  const { currentDay, completedLessons } = progress;

  return (
    <div className="lesson-selection-container">
      <h2>Welcome to Day {currentDay}!</h2>
      <p>Complete your daily lessons to progress further.</p>
      
      <div className="lessons-grid">
        {lessonsData.map((lesson, index) => {
          // Rule: Day 1 unlocks Lesson 1 (index 0). Day 2 unlocks Lessons 1 and 2, etc.
          const isUnlocked = index < currentDay; 
          const isCompleted = completedLessons.includes(lesson.id);

          return (
            <div 
              key={lesson.id} 
              className={`lesson-card ${isUnlocked ? 'active' : 'locked'} ${isCompleted ? 'completed' : ''}`}
            >
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              
              {isUnlocked ? (
                <div>
                  <span className="badge open">Available</span>
                  {!isCompleted ? (
                    <button onClick={() => completeLesson(lesson.id)}>
                      Mark Complete
                    </button>
                  ) : (
                    <span className="badge done">✓ Completed</span>
                  )}
                </div>
              ) : (
                <div className="locked-message">
                  <span>🔒 Locks until Day {index + 1}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LessonSelection;
