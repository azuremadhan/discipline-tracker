import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'discipline_tracker_data';
const TOTAL_DAYS = 60;

const getInitialData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    startDate: null,
    streak: 0,
    completedDays: [],
    lastCheckIn: null,
    disciplineName: '',
  };
};

export const useStreak = () => {
  const [data, setData] = useState(getInitialData);
  const [isLoading, setIsLoading] = useState(true);

  // Persist to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isLoading]);

  // Check if user has started
  const hasStarted = data.startDate !== null;

  // Calculate current day (1-60)
  const getCurrentDay = useCallback(() => {
    if (!data.startDate) return 0;
    const start = new Date(data.startDate);
    const now = new Date();
    const diffTime = now - start;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.min(diffDays + 1, TOTAL_DAYS);
  }, [data.startDate]);

  // Check if today is already checked in
  const isTodayCheckedIn = useCallback(() => {
    if (!data.lastCheckIn) return false;
    const today = new Date().toDateString();
    const lastCheckInDate = new Date(data.lastCheckIn).toDateString();
    return today === lastCheckInDate;
  }, [data.lastCheckIn]);

  // Start the 60-day discipline
  const startDiscipline = (disciplineName) => {
    const now = new Date().toISOString();
    setData({
      startDate: now,
      streak: 0,
      completedDays: [],
      lastCheckIn: null,
      disciplineName,
    });
    setIsLoading(false);
  };

  // Check in for today
  const checkIn = useCallback(() => {
    if (isTodayCheckedIn()) return false;
    
    const today = new Date().toDateString();
    const currentDay = getCurrentDay();
    
    setData(prev => ({
      ...prev,
      streak: prev.streak + 1,
      completedDays: [...prev.completedDays, currentDay],
      lastCheckIn: new Date().toISOString(),
    }));
    
    return true;
  }, [isTodayCheckedIn, getCurrentDay]);

  // Get streak status
  const getStreakStatus = useCallback(() => {
    if (!data.startDate) return 'not_started';
    if (getCurrentDay() >= TOTAL_DAYS) return 'completed';
    if (isTodayCheckedIn()) return 'checked_in';
    return 'pending';
  }, [data.startDate, getCurrentDay, isTodayCheckedIn]);

  // Get progress percentage
  const getProgress = useCallback(() => {
    if (!data.startDate) return 0;
    const currentDay = getCurrentDay();
    return Math.min((currentDay / TOTAL_DAYS) * 100, 100);
  }, [data.startDate, getCurrentDay]);

  // Reset (for testing/debugging)
  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData({
      startDate: null,
      streak: 0,
      completedDays: [],
      lastCheckIn: null,
      disciplineName: '',
    });
  }, []);

  // Get motivational message based on streak
  const getMotivationalMessage = useCallback(() => {
    const day = getCurrentDay();
    const streak = data.streak;
    
    if (day === 1) return "The journey of 60 days begins with a single step. Let's go!";
    if (streak === 0) return "Don't worry about the past. Today is a fresh start!";
    if (streak === 7) return "One week down! You're building something powerful.";
    if (streak === 14) return "Two weeks strong! Discipline is becoming your nature.";
    if (streak === 30) return "Halfway there! You've proven you're different.";
    if (streak === 45) return "Fifteen more days to forever change your life.";
    if (streak === 59) return "Tomorrow marks a new you. Finish strong!";
    if (streak === 60) return "You did it! 60 days of discipline. You're unstoppable!";
    
    return "Keep showing up. You're building your future.";
  }, [getCurrentDay, data.streak]);

  return {
    // State
    hasStarted,
    streak: data.streak,
    disciplineName: data.disciplineName,
    completedDays: data.completedDays,
    lastCheckIn: data.lastCheckIn,
    currentDay: getCurrentDay(),
    totalDays: TOTAL_DAYS,
    progress: getProgress(),
    status: getStreakStatus(),
    isTodayCheckedIn: isTodayCheckedIn(),
    
    // Actions
    startDiscipline,
    checkIn,
    reset,
    getMotivationalMessage,
  };
};

export default useStreak;
