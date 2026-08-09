import { BADGES } from '../data/badges';

export const getProgressData = () => {
  const completed = JSON.parse(localStorage.getItem('neo_completed_lessons') || '[]');
  const xp = parseInt(localStorage.getItem('neo_xp') || '0', 10);
  return { completed, xp };
};

export const saveLessonCompletion = (lessonId, xpReward) => {
  const { completed, xp } = getProgressData();
  
  if (!completed.includes(lessonId)) {
    const updatedCompleted = [...completed, lessonId];
    const updatedXP = xp + xpReward;
    
    localStorage.setItem('neo_completed_lessons', JSON.stringify(updatedCompleted));
    localStorage.setItem('neo_xp', updatedXP.toString());
    
    return { updatedCompleted, updatedXP };
  }
  return { completed, xp };
};

export const getUnlockedBadges = (currentXP) => {
  return BADGES.filter(badge => currentXP >= badge.reqXP);
};