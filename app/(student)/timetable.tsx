import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { TIMETABLE } from '../../constants/demoData';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const today = new Date().getDay(); // 0=Sun
const DEFAULT_DAY = today >= 1 && today <= 6 ? DAYS[today - 1] : 'Mon';

const SUBJECT_COLORS: Record<string, string> = {
  'Mathematics': '#4F74FF',
  'Science': '#22C55E',
  'English': '#F97316',
  'Kannada': '#F59E0B',
  'Social Science': '#A855F7',
  'Hindi': '#EC4899',
  'Computer Science': '#06B6D4',
  'Drawing / Activity': '#14B8A6',
  'PT / Games': '#84CC16',
  'Library / Reading': '#6366F1',
  'Assembly / Social': '#EF4444',
};

export default function TimetableScreen() {
  const [selectedDay, setSelectedDay] = useState(DEFAULT_DAY);
  const periods = TIMETABLE[selectedDay] ?? [];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Timetable</Text>
        <View style={[styles.badge, { backgroundColor: Colors.primary + '22' }]}>
          <Text style={[styles.badgeText, { color: Colors.primary }]}>8A</Text>
        </View>
      </View>

      {/* Day Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayScroll} contentContainerStyle={styles.dayScrollContent}>
        {DAYS.map((day) => (
          <TouchableOpacity
            key={day}
            style={[styles.dayChip, selectedDay === day && styles.dayChipActive]}
            onPress={() => setSelectedDay(day)}>
            <Text style={[styles.dayChipText, selectedDay === day && styles.dayChipTextActive]}>
              {day}
            </Text>
            {day === DEFAULT_DAY && <View style={styles.todayDot} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* School info bar */}
      <View style={styles.infoBar}>
        <MaterialIcons name="access-time" size={14} color={Colors.textMuted} />
        <Text style={styles.infoBarText}>
          {selectedDay === 'Sat' ? '10:00 AM – 2:10 PM (Half Day)' : '10:00 AM – 4:25 PM'}
        </Text>
      </View>

      {/* Periods List */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {periods.map((period, i) => {
          const isBreak = period.subject.startsWith('🕐') || period.subject.startsWith('🍽');
          const color = SUBJECT_COLORS[period.subject] ?? Colors.textMuted;

          if (isBreak) {
            return (
              <View key={i} style={styles.breakRow}>
                <View style={styles.breakLine} />
                <Text style={styles.breakText}>{period.subject} · {period.time}</Text>
                <View style={styles.breakLine} />
              </View>
            );
          }

          return (
            <View key={i} style={[styles.periodCard, { borderLeftColor: color }]}>
              <View style={styles.periodLeft}>
                <Text style={styles.periodTime}>{period.time}</Text>
                <View style={[styles.periodNo, { backgroundColor: color + '22' }]}>
                  <Text style={[styles.periodNoText, { color }]}>P{i + 1}</Text>
                </View>
              </View>
              <View style={styles.periodRight}>
                <Text style={styles.periodSubject}>{period.subject}</Text>
                {period.teacher ? <Text style={styles.periodTeacher}>👩‍🏫 {period.teacher}</Text> : null}
                {period.room ? <Text style={styles.periodRoom}>📍 {period.room}</Text> : null}
              </View>
              <View style={[styles.subjectDot, { backgroundColor: color }]} />
            </View>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgCard, borderRadius: Radius.sm },
  headerTitle: { ...Typography.h4, color: Colors.text, flex: 1 },
  badge: { borderRadius: Radius.round, paddingHorizontal: 12, paddingVertical: 4 },
  badgeText: { ...Typography.captionMd, fontWeight: '700' },

  dayScroll: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  dayScrollContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 12, gap: 8 },
  dayChip: {
    paddingHorizontal: 18, paddingVertical: 8,
    borderRadius: Radius.round, backgroundColor: Colors.bgCard,
    borderWidth: 1, borderColor: Colors.border,
    alignItems: 'center', gap: 4, position: 'relative',
  },
  dayChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  dayChipText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '700' },
  dayChipTextActive: { color: Colors.white },
  todayDot: {
    position: 'absolute', bottom: 3, width: 4, height: 4,
    borderRadius: 2, backgroundColor: Colors.amber,
  },

  infoBar: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: Spacing.md, paddingVertical: 8, backgroundColor: Colors.bgCard, borderBottomWidth: 1, borderBottomColor: Colors.border },
  infoBarText: { ...Typography.caption, color: Colors.textMuted },

  list: { flex: 1, paddingHorizontal: Spacing.md, paddingTop: 12 },

  breakRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 },
  breakLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  breakText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },

  periodCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.md,
    borderLeftWidth: 3, marginBottom: 10,
    flexDirection: 'row', gap: 12, padding: 14,
    alignItems: 'flex-start', borderWidth: 1, borderColor: Colors.border,
    position: 'relative', overflow: 'hidden',
    ...Shadow.card,
  },
  periodLeft: { alignItems: 'center', gap: 6, minWidth: 60 },
  periodTime: { ...Typography.tiny, color: Colors.textMuted, textAlign: 'center' },
  periodNo: { borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 2 },
  periodNoText: { ...Typography.tiny, fontWeight: '700' },
  periodRight: { flex: 1, gap: 3 },
  periodSubject: { ...Typography.bodySemi, color: Colors.text },
  periodTeacher: { ...Typography.caption, color: Colors.textMuted },
  periodRoom: { ...Typography.caption, color: Colors.textDim },
  subjectDot: { position: 'absolute', top: 0, right: 0, width: 4, height: '100%', opacity: 0.4 },
});