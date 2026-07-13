import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { ADMIN_STATS, CLASSES_INFO, SCHOOL_INFO } from '../../constants/demoData';

const { width } = Dimensions.get('window');

export default function PrincipalDashboard() {
  const totalStudents = CLASSES_INFO.reduce((sum, c) => sum + c.students, 0);
  const attendancePct = Math.round((ADMIN_STATS.presentToday / ADMIN_STATS.totalStudents) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>Principal's Dashboard</Text>
              <Text style={styles.school}>{SCHOOL_INFO.name}</Text>
              <Text style={styles.date}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.principalBadge}>
                <Text style={styles.principalBadgeText}>🏫</Text>
              </View>
              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={() => router.replace('/(auth)/login' as any)}
                activeOpacity={0.8}>
                <MaterialIcons name="logout" size={20} color={Colors.purple} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Executive KPIs */}
        <View style={styles.kpiRow}>
          {[
            { label: 'Students', value: totalStudents, icon: 'group', color: Colors.primary },
            { label: 'Teachers', value: ADMIN_STATS.totalTeachers, icon: 'school', color: Colors.green },
            { label: 'Attendance', value: `${attendancePct}%`, icon: 'fact-check', color: Colors.teal },
            { label: 'Buses', value: SCHOOL_INFO.totalBuses, icon: 'directions-bus', color: Colors.amber },
          ].map((k) => (
            <View key={k.label} style={styles.kpiCard}>
              <MaterialIcons name={k.icon as any} size={22} color={k.color} />
              <Text style={[styles.kpiValue, { color: k.color }]}>{k.value}</Text>
              <Text style={styles.kpiLabel}>{k.label}</Text>
            </View>
          ))}
        </View>

        {/* AI Attendance Analysis */}
        <View style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Text style={{ fontSize: 24 }}>🤖</Text>
            <View>
              <Text style={styles.aiTitle}>AI Attendance Analysis</Text>
              <Text style={styles.aiSub}>Powered by Machine Learning</Text>
            </View>
          </View>
          <View style={styles.aiInsight}>
            <MaterialIcons name="trending-up" size={16} color={Colors.green} />
            <Text style={styles.aiText}>Attendance is <Text style={{ color: Colors.green }}>up 3%</Text> compared to last month. Best performing class: <Text style={{ color: Colors.primary }}>8th Std</Text>.</Text>
          </View>
          <View style={styles.aiInsight}>
            <MaterialIcons name="warning-amber" size={16} color={Colors.amber} />
            <Text style={styles.aiText}><Text style={{ color: Colors.amber }}>7th Std</Text> shows lowest attendance at 68%. Recommend immediate parent outreach.</Text>
          </View>
          <View style={styles.aiInsight}>
            <MaterialIcons name="insights" size={16} color={Colors.purple} />
            <Text style={styles.aiText}>Predicted next week attendance: <Text style={{ color: Colors.purple }}>91%</Text> based on historical trends.</Text>
          </View>
        </View>

        {/* Performance Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Academic Performance</Text>
          <View style={styles.perfCard}>
            {ADMIN_STATS.classPerformance.map((cls) => (
              <View key={cls.class} style={styles.perfRow}>
                <View style={[styles.classBadge, { backgroundColor: cls.color + '22' }]}>
                  <Text style={[styles.classBadgeText, { color: cls.color }]}>{cls.class}</Text>
                </View>
                <View style={styles.perfBarBg}>
                  <View style={[styles.perfBarFill, { width: `${cls.avg}%`, backgroundColor: cls.color }]} />
                </View>
                <Text style={[styles.perfPct, { color: cls.color }]}>{cls.avg}%</Text>
              </View>
            ))}
            <View style={styles.perfNote}>
              <MaterialIcons name="info-outline" size={14} color={Colors.textMuted} />
              <Text style={styles.perfNoteText}>Based on FA1 + SA1 average · Session 2025–26</Text>
            </View>
          </View>
        </View>

        {/* Fee Collection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fee Collection Health</Text>
          <View style={styles.feeCard}>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Collected (July)</Text>
              <Text style={[styles.feeValue, { color: Colors.green }]}>₹2,45,000</Text>
            </View>
            <View style={styles.feeBarBg}>
              <View style={[styles.feeBarFill, { width: '58%' }]} />
            </View>
            <Text style={styles.feePct}>58% of monthly target · ₹1,80,000 pending</Text>
          </View>
        </View>

        {/* AI Report Card Summary */}
        <View style={styles.aiCard2}>
          <Text style={styles.aiCard2Title}>📊 AI Report Card Summary</Text>
          <Text style={styles.aiCard2Text}>
            Overall school performance for 2025–26 (FA1 + SA1):
            {'\n\n'}• Top Subject: <Text style={{ color: Colors.green }}>English (avg 82%)</Text>
            {'\n'}• Weakest Subject: <Text style={{ color: Colors.red }}>Hindi (avg 61%)</Text>
            {'\n'}• Top Class: <Text style={{ color: Colors.primary }}>10th Std (avg 78%)</Text>
            {'\n'}• Needs Attention: <Text style={{ color: Colors.amber }}>7th Std (avg 68%)</Text>
            {'\n\n'}Recommendation: Conduct extra remedial classes for Hindi and Social Science in 7th and 9th std.
          </Text>
        </View>

        {/* School Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>School Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>DISE Code</Text>
            <Text style={styles.infoVal}>{SCHOOL_INFO.dise}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Board</Text>
            <Text style={styles.infoVal}>{SCHOOL_INFO.board}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Contact</Text>
            <Text style={styles.infoVal}>{SCHOOL_INFO.contact}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoVal}>{SCHOOL_INFO.address}</Text>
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
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { ...Typography.h3, color: Colors.purple, fontWeight: '700' },
  school: { ...Typography.caption, color: Colors.text, marginTop: 2 },
  date: { ...Typography.caption, color: Colors.textMuted, marginTop: 4 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  principalBadge: { width: 50, height: 50, borderRadius: 25, backgroundColor: Colors.purple + '22', alignItems: 'center', justifyContent: 'center' },
  principalBadgeText: { fontSize: 26 },
  logoutBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.purple + '22', alignItems: 'center', justifyContent: 'center' },

  kpiRow: { flexDirection: 'row', gap: 8, paddingHorizontal: Spacing.md, marginTop: Spacing.md },
  kpiCard: { flex: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 12, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: Colors.border, ...Shadow.card },
  kpiValue: { ...Typography.h4, fontWeight: '800' },
  kpiLabel: { ...Typography.tiny, color: Colors.textMuted, textAlign: 'center' },

  aiCard: {
    backgroundColor: Colors.bgCardAlt, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: 16, borderWidth: 1, borderColor: Colors.purple + '44',
  },
  aiHeader: { flexDirection: 'row', gap: 10, alignItems: 'center', marginBottom: 14 },
  aiTitle: { ...Typography.h5, color: Colors.text },
  aiSub: { ...Typography.tiny, color: Colors.purple },
  aiInsight: { flexDirection: 'row', gap: 8, marginBottom: 10, alignItems: 'flex-start' },
  aiText: { ...Typography.caption, color: Colors.textMuted, flex: 1, lineHeight: 18 },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  perfCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border, gap: 10 },
  perfRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  classBadge: { width: 44, borderRadius: Radius.sm, paddingHorizontal: 6, paddingVertical: 4, alignItems: 'center' },
  classBadgeText: { ...Typography.tiny, fontWeight: '700' },
  perfBarBg: { flex: 1, height: 10, backgroundColor: Colors.bgCardLight, borderRadius: 5, overflow: 'hidden' },
  perfBarFill: { height: 10, borderRadius: 5 },
  perfPct: { ...Typography.caption, fontWeight: '700', minWidth: 36, textAlign: 'right' },
  perfNote: { flexDirection: 'row', gap: 6, alignItems: 'center', marginTop: 4 },
  perfNoteText: { ...Typography.tiny, color: Colors.textDim },

  feeCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  feeLabel: { ...Typography.body, color: Colors.textMuted },
  feeValue: { ...Typography.h4, fontWeight: '700' },
  feeBarBg: { height: 8, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden', marginBottom: 6 },
  feeBarFill: { height: 8, backgroundColor: Colors.green, borderRadius: 4 },
  feePct: { ...Typography.caption, color: Colors.textMuted },

  aiCard2: {
    backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: 16, borderWidth: 1, borderColor: Colors.borderLight,
  },
  aiCard2Title: { ...Typography.h5, color: Colors.text, marginBottom: 12 },
  aiCard2Text: { ...Typography.body, color: Colors.textMuted, lineHeight: 22 },

  infoCard: { backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, marginTop: Spacing.md, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border },
  infoTitle: { ...Typography.h5, color: Colors.text, marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.border },
  infoLabel: { ...Typography.caption, color: Colors.textMuted },
  infoVal: { ...Typography.captionMd, color: Colors.text, flex: 1, textAlign: 'right' },
});