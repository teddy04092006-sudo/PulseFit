import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  addHabit,
  calculateStreak,
  createDefaultHabits,
  filterHabitsByCategory,
  getDailySummary,
  toggleHabitForDate,
} from '../src/engine/tracker.ts';

describe('PulseFit tracker engine', () => {
  it('toggles habit completion and computes daily summary metrics', () => {
    const today = '2026-12-26';
    let habits = createDefaultHabits();
    habits = toggleHabitForDate(habits, 'badminton-session', today);
    habits = toggleHabitForDate(habits, 'core-strength', today);

    const summary = getDailySummary(habits, today);
    assert.equal(summary.completedCount, 2);
    assert.equal(summary.totalCount, 4);
    assert.equal(summary.completionRate, 50);
    assert.equal(summary.minutesActive, 65);
    assert.equal(summary.caloriesBurned, 460);

    // Toggling again unchecks the habit
    habits = toggleHabitForDate(habits, 'core-strength', today);
    const updated = getDailySummary(habits, today);
    assert.equal(updated.completedCount, 1);
    assert.equal(updated.caloriesBurned, 320);
  });

  it('calculates consecutive-day streaks accurately', () => {
    const dates = ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26'];
    assert.equal(calculateStreak(dates, '2026-12-26'), 4);
    assert.equal(calculateStreak(['2026-12-24', '2026-12-26'], '2026-12-26'), 1);
    assert.equal(calculateStreak(['2026-12-25'], '2026-12-26'), 0);
  });

  it('adds custom habits and filters by workout category', () => {
    const initial = createDefaultHabits();
    const updated = addHabit(initial, 'Morning Run', 'cardio', 30, 260);
    assert.equal(updated.length, initial.length + 1);

    const cardioOnly = filterHabitsByCategory(updated, 'cardio');
    assert.equal(cardioOnly.length, 2);
    assert.equal(filterHabitsByCategory(updated, 'all').length, updated.length);
  });
});
