import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';
import { ADMIN_STATS } from '../../constants/demoData';

export default function AnalyticsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
        <Text style={styles.headerSub}>Session 2025–26</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Attendance Weekly */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📈 Weekly Attendance Trend</Text>
          <View style={styles.chart}>
            {ADMIN_STATS.attendanceTrend.map((val, i) => {
              const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              return (
                <View key={i} style={styles.chartBar}>
                  <Text style={styles.chartPct}>{val}%</Text>
                  <View style={styles.chartBarBg}>
                    <View style={[styles.chartBarFill, { height: `${val}%`, backgroundColor: val >= 85 ? Colors.green : Colors.amber }]} />
                  </View>
                  <Text style={styles.chartDay}>{days[i]}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Class Performance */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🏆 Class Rankings</Text>
          {ADMIN_STATS.classPerformance
            .sort((a, b) => b.avg - a.avg)
            .map((cls, i) => (
              <View key={cls.class} style={styles.rankRow}>
                <Text style={styles.rankNo}>#{i + 1}</Text>
                <View style={[styles.rankClass, { backgroundColor: cls.color + '22' }]}>
                  <Text style={[styles.rankClassText, { color: cls.color }]}>{cls.class}</Text>
                </View>
                <View style={styles.rankBarBg}>
                  <View style={[styles.rankBarFill, { width: `${cls.avg}%`, backgroundColor: cls.color }]} />
                </View>
                <Text style={[styles.rankPct, { color: cls.color }]}>{cls.avg}%</Text>
              </View>
            ))}
        </View>

        {/* AI Insights */}
        <View style={styles.aiCard}>
          <Text style={styles.aiTitle}>🤖 AI Insights</Text>
          {[
            { icon: '📉', text: 'Attendance typically dips on Fridays. Consider student engagement activities.' },
            { icon: '📚', text: 'English scores are consistently high across all classes (avg 79%).' },
            { icon: '⚠️', text: 'Hindi requires attention — recommend additional tutor sessions.' },
            { icon: '🎯', text: '10th standard on track for good board exam results based on FA1 + SA1 trend.' },
          ].map((insight, i) => (
            <View key={i} style={styles.insight}>
              <Text style={{ fontSize: 18 }}>{insight.icon}</Text>
              <Text style={styles.insightText}>{insight.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  headerTitle: { ...Typography.h4, color: Colors.text },
  headerSub: { ...Typography.caption, color: Colors.textMuted },
  scroll: { padding: Spacing.md, gap: 12 },
  card: { backgroundColor: Colors.bgCard, borderRadius: Radius.xl, padding: 16, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { ...Typography.h5, color: Colors.text, marginBottom: 16 },
  chart: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120 },
  chartBar: { flex: 1, alignItems: 'center', gap: 4 },
  chartPct: { ...Typography.tiny, color: Colors.textMuted },
  chartBarBg: { flex: 1, width: 24, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden', justifyContent: 'flex-end' },
  chartBarFill: { width: '100%', borderRadius: 4 },
  chartDay: { ...Typography.tiny, color: Colors.textDim },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  rankNo: { ...Typography.caption, color: Colors.textDim, width: 20 },
  rankClass: { borderRadius: Radius.sm, paddingHorizontal: 8, paddingVertical: 4, minWidth: 44, alignItems: 'center' },
  rankClassText: { ...Typography.tiny, fontWeight: '700' },
  rankBarBg: { flex: 1, height: 8, backgroundColor: Colors.bgCardLight, borderRadius: 4, overflow: 'hidden' },
  rankBarFill: { height: 8, borderRadius: 4 },
  rankPct: { ...Typography.caption, fontWeight: '700', minWidth: 36, textAlign: 'right' },
  aiCard: { backgroundColor: Colors.bgCardAlt, borderRadius: Radius.xl, padding: 16, borderWidth: 1, borderColor: Colors.purple + '44' },
  aiTitle: { ...Typography.h5, color: Colors.text, marginBottom: 14 },
  insight: { flexDirection: 'row', gap: 10, marginBottom: 12, alignItems: 'flex-start' },
  insightText: { ...Typography.caption, color: Colors.textMuted, flex: 1, lineHeight: 18 },
});
