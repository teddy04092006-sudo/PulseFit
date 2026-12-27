import type { DailySummary, HabitTask, WeeklySummary, WorkoutCategory } from './types';

export function createDefaultHabits(): HabitTask[] {
  return [
    {
      id: 'badminton-session',
      title: 'Afternoon Badminton',
      category: 'cardio',
      targetMinutes: 45,
      caloriesEstimate: 320,
      completedDates: [],
    },
    {
      id: 'core-strength',
      title: 'Core & Push-ups',
      category: 'strength',
      targetMinutes: 20,
      caloriesEstimate: 140,
      completedDates: [],
    },
    {
      id: 'stretch-mobility',
      title: 'Evening Mobility Stretch',
      category: 'mobility',
      targetMinutes: 15,
      caloriesEstimate: 55,
      completedDates: [],
    },
    {
      id: 'daily-hydration',
      title: '2.5L Water Intake',
      category: 'hydration',
      targetMinutes: 5,
      caloriesEstimate: 0,
      completedDates: [],
    },
  ];
}

export function toggleHabitForDate(habits: HabitTask[], habitId: string, date: string): HabitTask[] {
  return habits.map((habit) => {
    if (habit.id !== habitId) return habit;
    const exists = habit.completedDates.includes(date);
    return {
      ...habit,
      completedDates: exists
        ? habit.completedDates.filter((d) => d !== date)
        : [...habit.completedDates, date],
    };
  });
}

export function getDailySummary(habits: HabitTask[], date: string): DailySummary {
  const completed = habits.filter((h) => h.completedDates.includes(date));
  const totalCount = habits.length;
  const completedCount = completed.length;
  return {
    date,
    completedCount,
    totalCount,
    completionRate: totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100),
    caloriesBurned: completed.reduce((sum, h) => sum + h.caloriesEstimate, 0),
    minutesActive: completed.reduce((sum, h) => sum + h.targetMinutes, 0),
  };
}

/** Calculate consecutive-day streak ending at `referenceDate` (YYYY-MM-DD). */
export function calculateStreak(completedDates: string[], referenceDate: string): number {
  const set = new Set(completedDates);
  let streak = 0;
  const cursor = new Date(`${referenceDate}T00:00:00Z`);

  while (true) {
    const iso = cursor.toISOString().slice(0, 10);
    if (!set.has(iso)) break;
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

/** Aggregate workout metrics across the 7-day window ending at `endDate` (YYYY-MM-DD). */
export function getWeeklySummary(habits: HabitTask[], endDate: string): WeeklySummary {
  const cursor = new Date(`${endDate}T00:00:00Z`);
  let totalCheckins = 0;
  let totalCaloriesBurned = 0;
  let totalMinutesActive = 0;
  let rateSum = 0;

  for (let i = 0; i < 7; i++) {
    const iso = cursor.toISOString().slice(0, 10);
    const day = getDailySummary(habits, iso);
    totalCheckins += day.completedCount;
    totalCaloriesBurned += day.caloriesBurned;
    totalMinutesActive += day.minutesActive;
    rateSum += day.completionRate;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return {
    endDate,
    totalCheckins,
    totalCaloriesBurned,
    totalMinutesActive,
    averageCompletionRate: Math.round(rateSum / 7),
  };
export function addHabit(
  habits: HabitTask[],
  title: string,
  category: WorkoutCategory,
  targetMinutes: number,
  caloriesEstimate: number
): HabitTask[] {
  const id = `${category}-${Date.now()}-${habits.length + 1}`;
  return [
    ...habits,
    {
      id,
      title: title.trim(),
      category,
      targetMinutes: Math.max(1, targetMinutes),
      caloriesEstimate: Math.max(0, caloriesEstimate),
      completedDates: [],
    },
  ];
}

export function filterHabitsByCategory(
  habits: HabitTask[],
  category: WorkoutCategory | 'all'
): HabitTask[] {
  if (category === 'all') return habits;
  return habits.filter((h) => h.category === category);
}
