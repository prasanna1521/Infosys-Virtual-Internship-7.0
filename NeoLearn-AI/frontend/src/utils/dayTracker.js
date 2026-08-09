export const getStoredDay = () => {
  const day = localStorage.getItem('neo_current_day');
  return day ? parseInt(day, 10) : 1;
};

export const setStoredDay = (day) => {
  localStorage.setItem('neo_current_day', day);
};
