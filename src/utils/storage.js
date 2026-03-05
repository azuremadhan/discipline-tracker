const STORAGE_KEY = 'discipline_tracker_data';

const defaultData = {
  hasOnboarded: false,
  discipline: '',
  startDate: null,
  checkIns: [], // Array of { date: string, completed: boolean }
  currentStreak: 0,
  longestStreak: 0,
};

export const initializeUser = () => {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  }
  return Promise.resolve();
};

export const getUserData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : defaultData;
};

export const saveUserData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const setOnboarded = (discipline) => {
  const data = getUserData();
  data.hasOnboarded = true;
  data.discipline = discipline;
  data.startDate = new Date().toISOString();
  saveUserData(data);
};

export const checkIn = () => {
  const data = getUserData();
  const today = new Date().toISOString().split('T')[0];
  
  const existingIndex = data.checkIns.findIndex(c => c.date === today);
  if (existingIndex === -1) {
    data.checkIns.push({ date: today, completed: true });
    
    // Calculate streak
    const sortedDates = data.checkIns
      .filter(c => c.completed)
      .map(c => c.date)
      .sort()
      .reverse();
    
    let streak = 0;
    const checkDate = new Date(today);
    
    for (let i = 0; i < sortedDates.length; i++) {
      const expectedDate = new Date(checkDate);
      expectedDate.setDate(expectedDate.getDate() - i);
      const expectedStr = expectedDate.toISOString().split('T')[0];
      
      if (sortedDates.includes(expectedStr)) {
        streak++;
      } else {
        break;
      }
    }
    
    data.currentStreak = streak;
    if (streak > data.longestStreak) {
      data.longestStreak = streak;
    }
    
    saveUserData(data);
  }
  
  return data;
};

export const getMascotStage = (dayNumber) => {
  if (dayNumber === 0) return 'struggle';
  if (dayNumber < 7) return 'early';
  if (dayNumber < 21) return 'stabilization';
  if (dayNumber < 60) return 'consistency';
  return 'transformation';
};

export const getDaysProgress = () => {
  const data = getUserData();
  if (!data.startDate) return { dayNumber: 0, totalDays: 60, progress: 0 };
  
  const start = new Date(data.startDate);
  const now = new Date();
  const diffTime = now - start;
  const dayNumber = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  return {
    dayNumber: Math.min(dayNumber, 60),
    totalDays: 60,
    progress: Math.min((dayNumber / 60) * 100, 100)
  };
};

export const resetData = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
};
