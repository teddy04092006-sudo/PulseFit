import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { HabitTask } from '../engine/types';

interface HabitCardProps {
  habit: HabitTask;
  completed: boolean;
  streak: number;
  onToggle: (id: string) => void;
}

export function HabitCard({ habit, completed, streak, onToggle }: HabitCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onToggle(habit.id)}
      style={[styles.card, completed && styles.cardDone]}
    >
      <View style={styles.left}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.meta}>
          {habit.category.toUpperCase()} · {habit.targetMinutes} min · {habit.caloriesEstimate} kcal
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.streak}>{streak}d streak</Text>
        <View style={[styles.badge, completed && styles.badgeDone]}>
          <Text style={styles.badgeText}>{completed ? 'DONE' : 'CHECK'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 14,
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  cardDone: {
    borderColor: '#38bdf8',
    backgroundColor: '#0c1f38',
  },
  left: { flex: 1, paddingRight: 12 },
  title: { color: '#f8fafc', fontSize: 16, fontWeight: '600', marginBottom: 4 },
  meta: { color: '#94a3b8', fontSize: 12 },
  right: { alignItems: 'flex-end', gap: 6 },
  streak: { color: '#38bdf8', fontSize: 12, fontWeight: '600' },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#1e293b',
  },
  badgeDone: { backgroundColor: '#0284c7' },
  badgeText: { color: '#f8fafc', fontSize: 11, fontWeight: '700' },
});
