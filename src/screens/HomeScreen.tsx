import React, { useMemo, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { HabitCard } from '../components/HabitCard';
import {
  calculateStreak,
  createDefaultHabits,
  getDailySummary,
  toggleHabitForDate,
} from '../engine/tracker';
import type { HabitTask } from '../engine/types';

export function HomeScreen() {
  const today = new Date().toISOString().slice(0, 10);
  const [habits, setHabits] = useState<HabitTask[]>(createDefaultHabits);

  const summary = useMemo(() => getDailySummary(habits, today), [habits, today]);

  const handleToggle = (id: string) => {
    setHabits((prev) => toggleHabitForDate(prev, id, today));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>PULSEFIT</Text>
        <Text style={styles.date}>{today}</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>PROGRESS</Text>
          <Text style={styles.statVal}>{summary.completionRate}%</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>ACTIVE</Text>
          <Text style={styles.statVal}>{summary.minutesActive}m</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>BURNED</Text>
          <Text style={styles.statVal}>{summary.caloriesBurned} kcal</Text>
        </View>
      </View>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            completed={item.completedDates.includes(today)}
            streak={calculateStreak(item.completedDates, today)}
            onToggle={handleToggle}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070b14', paddingHorizontal: 16, paddingTop: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  brand: { color: '#38bdf8', fontSize: 20, fontWeight: '800', letterSpacing: 1.5 },
  date: { color: '#94a3b8', fontSize: 13 },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  statBox: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  statLabel: { color: '#94a3b8', fontSize: 11, marginBottom: 4 },
  statVal: { color: '#f8fafc', fontSize: 17, fontWeight: '700' },
});
