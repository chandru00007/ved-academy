import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';
import { ADMIN_STATS } from '../../constants/demoData';

export default function FeesReportScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fee Report</Text>
        <Text style={styles.headerSub}>July 2025</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Collection Summary</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Collected This Month</Text>
            <Text style={[styles.rowValue, { color: Colors.green }]}>₹{ADMIN_STATS.feeCollectedThisMonth.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Pending / Overdue</Text>
            <Text style={[styles.rowValue, { color: Colors.red }]}>₹{ADMIN_STATS.feePending.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Total Expected</Text>
            <Text style={styles.rowValue}>₹{(ADMIN_STATS.feeCollectedThisMonth + ADMIN_STATS.feePending).toLocaleString('en-IN')}</Text>
          </View>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Class-wise Defaulters (Demo)</Text>
          {['6th', '7th', '8th', '9th', '10th'].map((cls, i) => (
            <View key={cls} style={styles.row}>
              <Text style={styles.rowLabel}>Class {cls}</Text>
              <Text style={[styles.rowValue, { color: Colors.red }]}>{[8, 5, 3, 6, 4][i]} defaulters</Text>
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
  card: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: Colors.border },
  cardTitle: { ...Typography.h5, color: Colors.text, marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  divider: { height: 1, backgroundColor: Colors.border },
  rowLabel: { ...Typography.body, color: Colors.textMuted },
  rowValue: { ...Typography.bodySemi, color: Colors.text, fontWeight: '700' },
});
