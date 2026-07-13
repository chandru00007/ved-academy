import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { ADMIN_STATS, CLASSES_INFO, SCHOOL_INFO } from '../../constants/demoData';

const { width } = Dimensions.get('window');

const KPI = [
  { label: 'Total Students', value: ADMIN_STATS.totalStudents, icon: 'group', color: Colors.primary, bg: '#1E3A8A' },
  { label: 'Teachers', value: ADMIN_STATS.totalTeachers, icon: 'school', color: Colors.green, bg: '#14532D' },
  { label: 'Present Today', value: ADMIN_STATS.presentToday, icon: 'check-circle', color: Colors.teal, bg: '#134E4A' },
  { label: 'Absent Today', value: ADMIN_STATS.absentToday, icon: 'cancel', color: Colors.red, bg: '#7F1D1D' },
];

const QUICK = [
  { title: 'Post Notice', icon: 'campaign', color: Colors.pink, bg: '#831843', route: '/(student)/notices' },
  { title: 'Fee Report', icon: 'payments', color: Colors.amber, bg: '#713F12', route: '/(admin)/fees-report' },
  { title: 'Student List', icon: 'group', color: Colors.primary, bg: '#1E3A8A', route: '/(admin)/students' },
  { title: 'Transport', icon: 'directions-bus', color: Colors.teal, bg: '#134E4A', route: '/(student)/transport' },
] as const;

export default function AdminDashboard() {
  const attendancePct = Math.round((ADMIN_STATS.presentToday / ADMIN_STATS.totalStudents) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.schoolName}>Admin Panel</Text>
              <Text style={styles.schoolFull}>{SCHOOL_INFO.name}</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.adminBadge}>
                <Text style={styles.adminText}>ADMIN</Text>
              </View>
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => router.replace('/(auth)/login' as any)}
                activeOpacity={0.8}>
                <MaterialIcons name="logout" size={20} color={Colors.amber} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Attendance Overview */}
          <View style={styles.attendanceCard}>
            <View style={styles.attendanceCardLeft}>
              <Text style={styles.attendancePct}>{attendancePct}%</Text>
              <Text style={styles.attendanceLabel}>Today's Attendance</Text>
              <View style={styles.attendanceBarBg}>
                <View style={[styles.attendanceBarFill, { width: `${attendancePct}%` }]} />
              </View>
            </View>
            <View style={styles.attendanceCardRight}>
              <Text style={styles.dateText}>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</Text>
              <Text style={styles.boardText}>{SCHOOL_INFO.board}</Text>
            </View>
          </View>
        </View>

        {/* KPI Grid */}
        <View style={styles.kpiGrid}>
          {KPI.map((k) => (
            <View key={k.label} style={styles.kpiCard}>
              <View style={[styles.kpiIcon, { backgroundColor: k.bg }]}>
                <MaterialIcons name={k.icon as any} size={24} color={k.color} />
              </View>
              <Text style={[styles.kpiValue, { color: k.color }]}>{k.value}</Text>
              <Text style={styles.kpiLabel}>{k.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            {QUICK.map((q) => (
              <TouchableOpacity key={q.title} style={styles.quickCard} onPress={() => router.push(q.route as any)} activeOpacity={0.8}>
                <View style={[styles.quickIcon, { backgroundColor: q.bg }]}>
                  <MaterialIcons name={q.icon as any} size={26} color={q.color} />
                </View>
                <Text style={styles.quickLabel}>{q.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Class-wise Attendance Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Class-wise Avg. Performance</Text>
          <View style={styles.chartCard}>
            {ADMIN_STATS.classPerformance.map((cls) => (
              <View key={cls.class} style={styles.barRow}>
                <Text style={styles.barLabel}>{cls.class}</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: `${cls.avg}%`, backgroundColor: cls.color }]} />
                </View>
                <Text style={[styles.barValue, { color: cls.color }]}>{cls.avg}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Fees Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fee Collection — July 2025</Text>
          <View style={styles.feesCard}>
            <View style={styles.feesRow}>
              <Text style={styles.feesLabel}>Collected This Month</Text>
              <Text style={[styles.feesValue, { color: Colors.green }]}>₹{ADMIN_STATS.feeCollectedThisMonth.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.feesDivider} />
            <View style={styles.feesRow}>
              <Text style={styles.feesLabel}>Pending / Overdue</Text>
              <Text style={[styles.feesValue, { color: Colors.red }]}>₹{ADMIN_STATS.feePending.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.feesBarBg}>
              <View style={[styles.feesBarFill, { width: `${Math.round((ADMIN_STATS.feeCollectedThisMonth / (ADMIN_STATS.feeCollectedThisMonth + ADMIN_STATS.feePending)) * 100)}%` }]} />
            </View>
          </View>
        </View>

        {/* Class List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Classes Overview</Text>
          {CLASSES_INFO.map((cls) => (
            <View key={cls.std} style={styles.classRow}>
              <View style={[styles.classStd, { backgroundColor: Colors.primary + '22' }]}>
                <Text style={[styles.classStdText, { color: Colors.primary }]}>{cls.std}th</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.classSections}>Sections: {cls.sections.join(', ')}</Text>
                <Text style={styles.classStudents}>{cls.students} students</Text>
              </View>
              <Text style={styles.classSectionCount}>{cls.sections.length} Sec</Text>
            </View>
          ))}
        </View>

        {/* School Info */}
        <View style={styles.schoolInfoCard}>
          <Text style={styles.schoolInfoTitle}>School Information</Text>
          <View style={styles.schoolInfoRow}>
            <MaterialIcons name="location-on" size={15} color={Colors.textMuted} />
            <Text style={styles.schoolInfoText}>{SCHOOL_INFO.address}</Text>
          </View>
          <View style={styles.schoolInfoRow}>
            <MaterialIcons name="numbers" size={15} color={Colors.textMuted} />
            <Text style={styles.schoolInfoText}>DISE: {SCHOOL_INFO.dise}</Text>
          </View>
          <View style={styles.schoolInfoRow}>
            <MaterialIcons name="access-time" size={15} color={Colors.textMuted} />
            <Text style={styles.schoolInfoText}>Timing: {SCHOOL_INFO.timing} | Sat: {SCHOOL_INFO.saturdayTiming}</Text>
          </View>
          <View style={styles.schoolInfoRow}>
            <MaterialIcons name="directions-bus" size={15} color={Colors.textMuted} />
            <Text style={styles.schoolInfoText}>{SCHOOL_INFO.totalBuses} Buses operational</Text>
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
    backgroundColor: Colors.bgCardAlt, paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md, paddingBottom: Spacing.lg,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24, ...Shadow.card,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  schoolName: { ...Typography.h3, color: Colors.amber, fontWeight: '700' },
  schoolFull: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  adminBadge: { backgroundColor: Colors.amber + '22', borderRadius: Radius.round, paddingHorizontal: 12, paddingVertical: 5 },
  adminText: { ...Typography.tiny, color: Colors.amber, fontWeight: '800' },
  logoutBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.amber + '22', alignItems: 'center', justifyContent: 'center' },
  attendanceCard: { backgroundColor: Colors.bg, borderRadius: Radius.lg, padding: 16, flexDirection: 'row', gap: 12 },
  attendanceCardLeft: { flex: 1 },
  attendancePct: { ...Typography.h2, color: Colors.text, fontWeight: '800' },
  attendanceLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: 8 },
  attendanceBarBg: { height: 6, backgroundColor: Colors.bgCardLight, borderRadius: 3, overflow: 'hidden' },
  attendanceBarFill: { height: 6, backgroundColor: Colors.green, borderRadius: 3 },
  attendanceCardRight: { alignItems: 'flex-end', justifyContent: 'center', gap: 6 },
  dateText: { ...Typography.captionMd, color: Colors.text },
  boardText: { ...Typography.tiny, color: Colors.textMuted },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: Spacing.md, marginTop: Spacing.md },
  kpiCard: {
    width: (width - Spacing.md * 2 - 10) / 2,
    backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16,
    alignItems: 'flex-start', gap: 8, borderWidth: 1, borderColor: Colors.border, ...Shadow.card,
  },
  kpiIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  kpiValue: { ...Typography.h2, fontWeight: '800' },
  kpiLabel: { ...Typography.caption, color: Colors.textMuted },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  quickCard: { width: '47%', backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, alignItems: 'center', gap: 10, borderWidth: 1, borderColor: Colors.border, ...Shadow.card },
  quickIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { ...Typography.caption, color: Colors.text, fontWeight: '600', textAlign: 'center' },

  chartCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border, gap: 12 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  barLabel: { ...Typography.caption, color: Colors.textMuted, width: 30, fontWeight: '600' },
  barBg: { flex: 1, height: 10, backgroundColor: Colors.bgCardLight, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5 },
  barValue: { ...Typography.caption, fontWeight: '700', minWidth: 36, textAlign: 'right' },

  feesCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border },
  feesRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  feesLabel: { ...Typography.body, color: Colors.textMuted },
  feesValue: { ...Typography.h4, fontWeight: '700' },
  feesDivider: { height: 1, backgroundColor: Colors.border, marginVertical: 8 },
  feesBarBg: { height: 8, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden', marginTop: 8 },
  feesBarFill: { height: 8, backgroundColor: Colors.green, borderRadius: 4 },

  classRow: { backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, marginBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: Colors.border },
  classStd: { width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  classStdText: { ...Typography.bodySemi, fontWeight: '800' },
  classSections: { ...Typography.bodyMd, color: Colors.text },
  classStudents: { ...Typography.caption, color: Colors.textMuted, marginTop: 3 },
  classSectionCount: { ...Typography.caption, color: Colors.textDim },

  schoolInfoCard: {
    backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border,
  },
  schoolInfoTitle: { ...Typography.h5, color: Colors.text, marginBottom: 12 },
  schoolInfoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 8 },
  schoolInfoText: { ...Typography.caption, color: Colors.textMuted, flex: 1, lineHeight: 18 },
});