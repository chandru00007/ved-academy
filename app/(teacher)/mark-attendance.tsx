import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { STUDENTS_8A, TEACHER } from '../../constants/demoData';

type StudentAttendance = { rollNo: number; name: string; present: boolean; gender: string };

const CLASSES = ['8A', '8B', '8C', '9A'];

export default function MarkAttendanceScreen() {
  const [selectedClass, setSelectedClass] = useState('8A');
  const [students, setStudents] = useState<StudentAttendance[]>(STUDENTS_8A.map((s) => ({ ...s, present: true })));
  const [submitted, setSubmitted] = useState(false);

  const toggle = (rollNo: number) => {
    if (submitted) return;
    setStudents((prev) => prev.map((s) => s.rollNo === rollNo ? { ...s, present: !s.present } : s));
  };

  const presentCount = students.filter((s) => s.present).length;
  const absentCount = students.filter((s) => !s.present).length;

  const handleSubmit = () => {
    Alert.alert('Confirm Submit', `Present: ${presentCount} | Absent: ${absentCount}\n\nSubmit attendance for ${selectedClass}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Submit', onPress: () => setSubmitted(true) },
    ]);
  };

  const markAll = (present: boolean) => setStudents((prev) => prev.map((s) => ({ ...s, present })));

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mark Attendance</Text>
        <Text style={styles.headerDate}>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
      </View>

      {/* Class Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classScroll} contentContainerStyle={styles.classScrollContent}>
        {CLASSES.map((cls) => (
          <TouchableOpacity
            key={cls}
            style={[styles.classChip, selectedClass === cls && styles.classChipActive]}
            onPress={() => { setSelectedClass(cls); setSubmitted(false); setStudents(STUDENTS_8A.map((s) => ({ ...s, present: true }))); }}>
            <Text style={[styles.classChipText, selectedClass === cls && styles.classChipTextActive]}>{cls}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Summary + Actions */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: Colors.green }]}>{presentCount}</Text>
          <Text style={styles.summaryLabel}>Present</Text>
        </View>
        <View style={styles.dividerV} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: Colors.red }]}>{absentCount}</Text>
          <Text style={styles.summaryLabel}>Absent</Text>
        </View>
        <View style={styles.dividerV} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{students.length}</Text>
          <Text style={styles.summaryLabel}>Total</Text>
        </View>
        {!submitted && (
          <View style={styles.markAllRow}>
            <TouchableOpacity style={[styles.markAllBtn, { backgroundColor: Colors.green + '22' }]} onPress={() => markAll(true)}>
              <Text style={[styles.markAllText, { color: Colors.green }]}>All P</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.markAllBtn, { backgroundColor: Colors.red + '22' }]} onPress={() => markAll(false)}>
              <Text style={[styles.markAllText, { color: Colors.red }]}>All A</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {submitted && (
        <View style={styles.successBar}>
          <MaterialIcons name="check-circle" size={18} color={Colors.green} />
          <Text style={styles.successText}>Attendance submitted successfully!</Text>
        </View>
      )}

      {/* Student List */}
      <FlatList
        data={students}
        keyExtractor={(s) => s.rollNo.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.studentRow, item.present ? styles.studentPresent : styles.studentAbsent]}
            onPress={() => toggle(item.rollNo)}
            activeOpacity={0.8}>
            <View style={[styles.rollBadge, { backgroundColor: item.present ? Colors.green + '22' : Colors.red + '22' }]}>
              <Text style={[styles.rollNo, { color: item.present ? Colors.green : Colors.red }]}>{item.rollNo}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{item.name}</Text>
              <Text style={styles.studentGender}>{item.gender === 'M' ? '👦 Male' : '👧 Female'}</Text>
            </View>
            <View style={[styles.toggleBtn, item.present ? styles.togglePresent : styles.toggleAbsent]}>
              <Text style={styles.toggleText}>{item.present ? 'P' : 'A'}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Submit Button */}
      {!submitted && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <MaterialIcons name="check" size={20} color={Colors.white} />
            <Text style={styles.submitBtnText}>Submit Attendance</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: {
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  headerTitle: { ...Typography.h4, color: Colors.text },
  headerDate: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },

  classScroll: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  classScrollContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 10, gap: 8 },
  classChip: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: Radius.round, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  classChipActive: { backgroundColor: Colors.green, borderColor: Colors.green },
  classChipText: { ...Typography.bodySemi, color: Colors.textMuted },
  classChipTextActive: { color: Colors.white },

  summaryBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.bgCard,
    paddingHorizontal: Spacing.md, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.border, gap: 12,
  },
  summaryItem: { alignItems: 'center', gap: 2 },
  summaryValue: { ...Typography.h4, color: Colors.text, fontWeight: '700' },
  summaryLabel: { ...Typography.tiny, color: Colors.textMuted },
  dividerV: { width: 1, height: 32, backgroundColor: Colors.border },
  markAllRow: { flex: 1, flexDirection: 'row', justifyContent: 'flex-end', gap: 6 },
  markAllBtn: { borderRadius: Radius.round, paddingHorizontal: 12, paddingVertical: 6 },
  markAllText: { ...Typography.tiny, fontWeight: '700' },

  successBar: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.green + '15', padding: 12, paddingHorizontal: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.green + '44' },
  successText: { ...Typography.caption, color: Colors.green, fontWeight: '600' },

  list: { paddingHorizontal: Spacing.md, paddingVertical: 8 },
  studentRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.bgCard,
    borderRadius: Radius.md, padding: 12, marginBottom: 6,
    borderWidth: 1, borderColor: Colors.border,
  },
  studentPresent: { borderLeftColor: Colors.green, borderLeftWidth: 3 },
  studentAbsent: { borderLeftColor: Colors.red, borderLeftWidth: 3, opacity: 0.7 },
  rollBadge: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rollNo: { ...Typography.bodySemi, fontWeight: '700' },
  studentInfo: { flex: 1 },
  studentName: { ...Typography.bodyMd, color: Colors.text },
  studentGender: { ...Typography.tiny, color: Colors.textMuted, marginTop: 2 },
  toggleBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  togglePresent: { backgroundColor: Colors.green },
  toggleAbsent: { backgroundColor: Colors.red },
  toggleText: { ...Typography.bodySemi, color: Colors.white, fontWeight: '800' },

  footer: { padding: Spacing.md, borderTopWidth: 1, borderTopColor: Colors.border },
  submitBtn: {
    backgroundColor: Colors.green, borderRadius: Radius.md,
    paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  submitBtnText: { ...Typography.bodySemi, color: Colors.white, fontWeight: '700' },
});
