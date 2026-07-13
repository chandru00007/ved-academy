
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EXAM_INFO, RESULTS } from '../../constants/demoData';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';

const { width } = Dimensions.get('window');

const SUBJECT_COLORS: Record<string, string> = {
  Mathematics: '#4F74FF', Science: '#22C55E', English: '#F97316',
  Kannada: '#F59E0B', 'Social Science': '#A855F7', Hindi: '#EC4899',
};

function getGrade(marks: number, max: number) {
  const pct = (marks / max) * 100;
  if (pct >= 90) return { grade: 'A+', color: Colors.green };
  if (pct >= 75) return { grade: 'A', color: Colors.green };
  if (pct >= 60) return { grade: 'B', color: Colors.primary };
  if (pct >= 50) return { grade: 'C', color: Colors.amber };
  if (pct >= 35) return { grade: 'D', color: Colors.orange };
  return { grade: 'F', color: Colors.red };
}

export default function ResultsScreen() {
  const [examIdx, setExamIdx] = useState(0);
  const exam = EXAM_INFO[examIdx];
  const examKey = exam.key as keyof typeof RESULTS[0];

  const marks = RESULTS.map((r) => ({ ...r, scored: r[examKey] as number }));
  const total = marks.reduce((sum, r) => sum + r.scored, 0);
  const maxTotal = exam.maxMarks * RESULTS.length;
  const pct = Math.round((total / maxTotal) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Results</Text>
          <View style={styles.sessionBadge}>
            <Text style={styles.sessionText}>2025–26</Text>
          </View>
        </View>

        {/* Exam Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.examScroll} contentContainerStyle={styles.examScrollContent}>
          {EXAM_INFO.map((e, i) => (
            <TouchableOpacity
              key={e.key}
              style={[styles.examChip, examIdx === i && styles.examChipActive]}
              onPress={() => setExamIdx(i)}>
              <Text style={[styles.examChipLabel, examIdx === i && styles.examChipLabelActive]}>{e.label}</Text>
              <Text style={[styles.examChipSub, examIdx === i && { color: Colors.primaryLight }]}>/{e.maxMarks}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Overall Score Card */}
        <View style={styles.overallCard}>
          <View style={styles.overallLeft}>
            <Text style={styles.overallExam}>{exam.label} — {exam.month}</Text>
            <Text style={styles.overallScore}>{total} / {maxTotal}</Text>
            <View style={styles.overallProgressBg}>
              <View style={[styles.overallProgressFill, { width: `${pct}%`, backgroundColor: pct >= 75 ? Colors.green : pct >= 50 ? Colors.amber : Colors.red }]} />
            </View>
            <Text style={[styles.overallPct, { color: pct >= 75 ? Colors.green : pct >= 50 ? Colors.amber : Colors.red }]}>{pct}% Overall</Text>
          </View>
          <View style={styles.overallRight}>
            <Text style={styles.overallGradeLabel}>Grade</Text>
            <Text style={[styles.overallGrade, { color: getGrade(total, maxTotal).color }]}>
              {getGrade(total, maxTotal).grade}
            </Text>
          </View>
        </View>

        {/* Subject-wise Marks */}
        <View style={styles.marksSection}>
          <Text style={styles.sectionTitle}>Subject-wise Marks</Text>
          {marks.map((subject) => {
            const color = SUBJECT_COLORS[subject.subject] ?? Colors.primary;
            const { grade, color: gradeColor } = getGrade(subject.scored, exam.maxMarks);
            const fillPct = (subject.scored / exam.maxMarks) * 100;
            return (
              <View key={subject.subject} style={styles.subjectCard}>
                <View style={styles.subjectCardHeader}>
                  <View style={[styles.subjectDot, { backgroundColor: color }]} />
                  <Text style={styles.subjectName}>{subject.subject}</Text>
                  <View style={[styles.gradeBadge, { backgroundColor: gradeColor + '22' }]}>
                    <Text style={[styles.gradeText, { color: gradeColor }]}>{grade}</Text>
                  </View>
                  <Text style={styles.marksText}>{subject.scored}<Text style={styles.maxText}>/{exam.maxMarks}</Text></Text>
                </View>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: `${fillPct}%`, backgroundColor: color }]} />
                </View>
              </View>
            );
          })}
        </View>

        {/* All Exams Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Full Year Summary</Text>
          <View style={styles.summaryTable}>
            <View style={[styles.tableRow, styles.tableHeader]}>
              <Text style={[styles.tableCell, styles.tableCellHeader]}>Subject</Text>
              {EXAM_INFO.map((e) => (
                <Text key={e.key} style={[styles.tableCell, styles.tableCellHeader, { color: examIdx === EXAM_INFO.indexOf(e) ? Colors.primary : Colors.textMuted }]}>{e.label}</Text>
              ))}
            </View>
            {RESULTS.map((r) => (
              <View key={r.subject} style={styles.tableRow}>
                <Text style={[styles.tableCell, { color: SUBJECT_COLORS[r.subject] ?? Colors.textMuted, fontWeight: '600', fontSize: 11 }]} numberOfLines={1}>{r.subject.split(' ')[0]}</Text>
                {EXAM_INFO.map((e) => {
                  const val = r[e.key as keyof typeof r] as number;
                  const { color: gc } = getGrade(val, e.maxMarks);
                  return <Text key={e.key} style={[styles.tableCell, { color: gc }]}>{val}</Text>;
                })}
              </View>
            ))}
          </View>
        </View>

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
  sessionBadge: { backgroundColor: Colors.primary + '22', borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  sessionText: { ...Typography.captionMd, color: Colors.primary },

  examScroll: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  examScrollContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 12, gap: 8 },
  examChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.round, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border, alignItems: 'center', flexDirection: 'row', gap: 2 },
  examChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  examChipLabel: { ...Typography.caption, color: Colors.textMuted, fontWeight: '700' },
  examChipLabelActive: { color: Colors.white },
  examChipSub: { ...Typography.tiny, color: Colors.textDim },

  overallCard: {
    backgroundColor: Colors.bgCardAlt, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: 20, flexDirection: 'row', borderWidth: 1, borderColor: Colors.borderLight,
    ...Shadow.card,
  },
  overallLeft: { flex: 1 },
  overallExam: { ...Typography.caption, color: Colors.textMuted, marginBottom: 6 },
  overallScore: { ...Typography.h2, color: Colors.text, marginBottom: 10 },
  overallProgressBg: { height: 8, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  overallProgressFill: { height: 8, borderRadius: 4 },
  overallPct: { ...Typography.bodySemi },
  overallRight: { alignItems: 'center', justifyContent: 'center', paddingLeft: 20 },
  overallGradeLabel: { ...Typography.tiny, color: Colors.textMuted, marginBottom: 4 },
  overallGrade: { fontSize: 42, fontWeight: '800' },

  marksSection: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  subjectCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  subjectCardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  subjectDot: { width: 10, height: 10, borderRadius: 5 },
  subjectName: { ...Typography.bodyMd, color: Colors.text, flex: 1, fontWeight: '600' },
  gradeBadge: { borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 2 },
  gradeText: { ...Typography.tiny, fontWeight: '700' },
  marksText: { ...Typography.bodySemi, color: Colors.text, fontWeight: '700', minWidth: 45, textAlign: 'right' },
  maxText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '400' },
  barBg: { height: 5, backgroundColor: Colors.bgCardLight, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: 5, borderRadius: 3 },

  summarySection: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  summaryTable: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.border },
  tableHeader: { backgroundColor: Colors.bgCardAlt },
  tableCell: { flex: 1, ...Typography.small, color: Colors.text, padding: 10, textAlign: 'center' },
  tableCellHeader: { fontWeight: '700', color: Colors.textMuted, fontSize: 10, textTransform: 'uppercase' },
});