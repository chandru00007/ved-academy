import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { ATTENDANCE_JULY } from '../../constants/demoData';

const MONTHS = ['July 2025', 'June 2025', 'May 2025'];
const DAYS_HEADER = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// July 2025 starts on Tuesday (index 2)
const START_DAY = 2;

function StatusBadge({ status }: { status: number }) {
  if (status === -2) return <View style={styles.dayEmpty} />;
  if (status === -1) return <View style={[styles.dayDot, { backgroundColor: '#334155' }]}><Text style={styles.dayDotText}>H</Text></View>;
  if (status === 1) return <View style={[styles.dayDot, { backgroundColor: '#14532D' }]}><Text style={[styles.dayDotText, { color: '#22C55E' }]}>P</Text></View>;
  return <View style={[styles.dayDot, { backgroundColor: '#7F1D1D' }]}><Text style={[styles.dayDotText, { color: '#EF4444' }]}>A</Text></View>;
}

export default function AttendanceScreen() {
  const [monthIdx, setMonthIdx] = useState(0);

  const workingDays = ATTENDANCE_JULY.filter((d) => d.status !== -2 && d.status !== -1);
  const present = workingDays.filter((d) => d.status === 1).length;
  const absent = workingDays.filter((d) => d.status === 0).length;
  const holidays = ATTENDANCE_JULY.filter((d) => d.status === -1).length;
  const pct = Math.round((present / workingDays.length) * 100);

  // Build calendar grid (42 cells for 6 rows × 7 cols)
  const cells: (number | null)[] = [];
  for (let i = 0; i < START_DAY; i++) cells.push(null);
  for (let d = 1; d <= 31; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Attendance</Text>
          <View style={{ width: 36 }} />
        </View>

        {/* Month Selector */}
        <View style={styles.monthRow}>
          <TouchableOpacity onPress={() => setMonthIdx((p) => Math.min(p + 1, MONTHS.length - 1))} disabled={monthIdx >= MONTHS.length - 1}>
            <MaterialIcons name="chevron-left" size={28} color={monthIdx < MONTHS.length - 1 ? Colors.text : Colors.textDim} />
          </TouchableOpacity>
          <Text style={styles.monthText}>{MONTHS[monthIdx]}</Text>
          <TouchableOpacity onPress={() => setMonthIdx((p) => Math.max(p - 1, 0))} disabled={monthIdx === 0}>
            <MaterialIcons name="chevron-right" size={28} color={monthIdx > 0 ? Colors.text : Colors.textDim} />
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          {[
            { label: 'Present', value: present, color: Colors.green },
            { label: 'Absent', value: absent, color: Colors.red },
            { label: 'Holidays', value: holidays, color: Colors.textMuted },
            { label: '%', value: `${pct}%`, color: pct >= 75 ? Colors.green : Colors.red },
          ].map((s) => (
            <View key={s.label} style={styles.summaryCard}>
              <Text style={[styles.summaryValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.summaryLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${pct}%`, backgroundColor: pct >= 75 ? Colors.green : Colors.red }]} />
          </View>
          <Text style={[styles.progressText, { color: pct >= 75 ? Colors.green : Colors.red }]}>
            {pct}% — {pct >= 75 ? 'Good Standing ✓' : 'Below 75% ⚠️'}
          </Text>
        </View>

        {/* Calendar */}
        <View style={styles.calendar}>
          {/* Day headers */}
          <View style={styles.calRow}>
            {DAYS_HEADER.map((d) => (
              <Text key={d} style={styles.calDayHeader}>{d}</Text>
            ))}
          </View>

          {/* Weeks */}
          {Array.from({ length: cells.length / 7 }, (_, wi) => (
            <View key={wi} style={styles.calRow}>
              {cells.slice(wi * 7, wi * 7 + 7).map((day, ci) => {
                if (!day) return <View key={ci} style={styles.calCell} />;
                const entry = ATTENDANCE_JULY.find((d) => d.date === day);
                return (
                  <View key={ci} style={styles.calCell}>
                    <Text style={styles.calDate}>{day}</Text>
                    <StatusBadge status={entry?.status ?? -2} />
                  </View>
                );
              })}
            </View>
          ))}
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          {[
            { label: 'Present', color: Colors.green, bg: '#14532D' },
            { label: 'Absent', color: Colors.red, bg: '#7F1D1D' },
            { label: 'Holiday', color: Colors.textMuted, bg: '#334155' },
          ].map((l) => (
            <View key={l.label} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: l.bg, borderColor: l.color }]} />
              <Text style={styles.legendLabel}>{l.label}</Text>
            </View>
          ))}
        </View>

        {/* Detailed List */}
        <View style={styles.listSection}>
          <Text style={styles.listTitle}>Absence Record</Text>
          {ATTENDANCE_JULY.filter((d) => d.status === 0).map((d) => (
            <View key={d.date} style={styles.absenceRow}>
              <View style={styles.absenceBadge}>
                <Text style={styles.absenceBadgeText}>A</Text>
              </View>
              <Text style={styles.absenceDate}>{d.day}, {d.date} July 2025</Text>
              <Text style={styles.absenceNote}>Leave / Unattended</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgCard, borderRadius: Radius.sm },
  headerTitle: { ...Typography.h4, color: Colors.text },

  monthRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20, padding: Spacing.md },
  monthText: { ...Typography.h4, color: Colors.text, minWidth: 130, textAlign: 'center' },

  summaryRow: { flexDirection: 'row', paddingHorizontal: Spacing.md, gap: 8, marginBottom: 12 },
  summaryCard: { flex: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  summaryValue: { ...Typography.h3, fontWeight: '700' },
  summaryLabel: { ...Typography.tiny, color: Colors.textMuted, marginTop: 2 },

  progressSection: { paddingHorizontal: Spacing.md, marginBottom: 16 },
  progressBg: { height: 8, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  progressText: { ...Typography.caption, fontWeight: '600', marginTop: 6, textAlign: 'right' },

  calendar: { backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, borderRadius: Radius.lg, padding: 12, borderWidth: 1, borderColor: Colors.border },
  calRow: { flexDirection: 'row' },
  calDayHeader: { flex: 1, ...Typography.tiny, color: Colors.textMuted, textAlign: 'center', paddingVertical: 8, fontWeight: '700' },
  calCell: { flex: 1, alignItems: 'center', paddingVertical: 6, gap: 3 },
  calDate: { ...Typography.tiny, color: Colors.textMuted },
  dayDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  dayDotText: { fontSize: 9, fontWeight: '700', color: Colors.textMuted },
  dayEmpty: { width: 22, height: 22 },

  legend: { flexDirection: 'row', justifyContent: 'center', gap: 20, padding: Spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5 },
  legendLabel: { ...Typography.caption, color: Colors.textMuted },

  listSection: { paddingHorizontal: Spacing.md },
  listTitle: { ...Typography.h5, color: Colors.text, marginBottom: 10 },
  absenceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  absenceBadge: { width: 28, height: 28, borderRadius: 8, backgroundColor: '#7F1D1D', alignItems: 'center', justifyContent: 'center' },
  absenceBadgeText: { fontSize: 12, fontWeight: '700', color: Colors.red },
  absenceDate: { ...Typography.bodySemi, color: Colors.text, flex: 1 },
  absenceNote: { ...Typography.caption, color: Colors.textMuted },
});