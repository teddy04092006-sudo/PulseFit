export type WorkoutCategory = 'cardio' | 'strength' | 'mobility' | 'hydration';

export interface HabitTask {
  id: string;
  title: string;
  category: WorkoutCategory;
  targetMinutes: number;
  caloriesEstimate: number;
  completedDates: string[];
}

export interface DailySummary {
  date: string;
  completedCount: number;
  totalCount: number;
  completionRate: number;
  caloriesBurned: number;
  minutesActive: number;
}

export interface WeeklySummary {
  endDate: string;
  totalCheckins: number;
  totalCaloriesBurned: number;
  totalMinutesActive: number;
  averageCompletionRate: number;
}
