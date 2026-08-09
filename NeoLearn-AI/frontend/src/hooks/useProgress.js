import { useState, useEffect } from 'react';

export function useDailyProgress() {
  const [progress, setProgress] = useState({
    startDate: null,
    currentDay: 1,
    completedLessons: [], // Array of lesson IDs (e.g., ["L01", "L02"])
  });

  useEffect(() => {
    // 1. Load existing progress from localStorage
    const savedProgress = localStorage.getItem('user_daily_progress');
    const todayStr = new Date().toDateString(); // e.g., "Wed Jul 15 2026"

    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      
      // Calculate how many days have passed since the start date
      const start = new Date(parsed.startDate);
      const today = new Date(todayStr);
      
      // Calculate difference in days
      const diffTime = Math.abs(today - start);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

      const updatedProgress = {
        ...parsed,
        currentDay: diffDays, // If they registered 3 days ago, today is Day 3
      };

      setProgress(updatedProgress);
      localStorage.setItem('user_daily_progress', JSON.stringify(updatedProgress));
    } else {
      // 2. First-time login: Initialize Day 1
      const initialProgress = {
        startDate: todayStr,
        currentDay: 1,
        completedLessons: [],
      };
      setProgress(initialProgress);
      localStorage.setItem('user_daily_progress', JSON.stringify(initialProgress));
    }
  }, []);

  // Function to mark a lesson as completed
  const completeLesson = (lessonId) => {
    const updatedCompleted = [...progress.completedLessons];
    if (!updatedCompleted.includes(lessonId)) {
      updatedCompleted.push(lessonId);
    }

    const updatedProgress = {
      ...progress,
      completedLessons: updatedCompleted,
    };

    setProgress(updatedProgress);
    localStorage.setItem('user_daily_progress', JSON.stringify(updatedProgress));
  };

  return { progress, completeLesson };
}
