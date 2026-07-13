import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { FEES } from '../../constants/demoData';

export default function FeesScreen() {
  const paidPct = (FEES.paid / FEES.annual) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fees</Text>
          <TouchableOpacity
            style={styles.payBtn}
            onPress={() => Alert.alert('Pay Fees', 'Online payment will be enabled soon.\nContact school office for payment.')}>
            <Text style={styles.payBtnText}>Pay Now</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryYear}>Academic Year 2025–26</Text>
          <Text style={styles.summaryAmount}>₹{FEES.annual.toLocaleString('en-IN')}</Text>
          <Text style={styles.summaryLabel}>Total Annual Fee</Text>

          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${paidPct}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.paidLabel}>Paid: ₹{FEES.paid.toLocaleString('en-IN')}</Text>
            <Text style={styles.dueLabel}>Due: ₹{FEES.due.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        {/* Halves */}
        <View style={styles.halvesRow}>
          <View style={[styles.halfCard, { borderTopColor: Colors.green }]}>
            <MaterialIcons name="check-circle" size={24} color={Colors.green} />
            <Text style={styles.halfAmount}>₹9,000</Text>
            <Text style={styles.halfLabel}>1st Half Paid</Text>
            <Text style={styles.halfDate}>Jun 5, 2025</Text>
          </View>
          <View style={[styles.halfCard, { borderTopColor: Colors.red }]}>
            <MaterialIcons name="error-outline" size={24} color={Colors.red} />
            <Text style={[styles.halfAmount, { color: Colors.red }]}>₹9,000</Text>
            <Text style={styles.halfLabel}>2nd Half Due</Text>
            <Text style={[styles.halfDate, { color: Colors.red }]}>Due: {FEES.dueDate}</Text>
          </View>
        </View>

        {/* Fee Breakup */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fee Breakup</Text>
          <View style={styles.breakupCard}>
            {FEES.feeBreakup.map((item, i) => (
              <View key={i} style={[styles.breakupRow, i === FEES.feeBreakup.length - 1 && styles.breakupRowLast]}>
                <Text style={styles.breakupLabel}>{item.label}</Text>
                <Text style={styles.breakupAmount}>₹{item.amount.toLocaleString('en-IN')}</Text>
              </View>
            ))}
            <View style={styles.breakupTotal}>
              <Text style={styles.breakupTotalLabel}>Total Annual Fee</Text>
              <Text style={styles.breakupTotalAmount}>₹{FEES.annual.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment History</Text>
          {FEES.transactions.map((txn) => (
            <View key={txn.id} style={styles.txnCard}>
              <View style={styles.txnIcon}>
                <MaterialIcons name="receipt-long" size={22} color={Colors.green} />
              </View>
              <View style={styles.txnInfo}>
                <Text style={styles.txnType}>{txn.type}</Text>
                <Text style={styles.txnDate}>{txn.date} · {txn.mode}</Text>
                <Text style={styles.txnReceipt}>Receipt: {txn.receipt}</Text>
              </View>
              <View style={styles.txnRight}>
                <Text style={styles.txnAmount}>₹{txn.amount.toLocaleString('en-IN')}</Text>
                <View style={styles.paidTag}>
                  <Text style={styles.paidTagText}>Paid ✓</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Notice */}
        <View style={styles.noticeBox}>
          <MaterialIcons name="info-outline" size={16} color={Colors.amber} />
          <Text style={styles.noticeText}>
            2nd half fee of ₹9,000 is due by {FEES.dueDate}. Pay via UPI/NEFT and submit receipt to school office.
          </Text>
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
  payBtn: { backgroundColor: Colors.green, borderRadius: Radius.md, paddingHorizontal: 16, paddingVertical: 8 },
  payBtnText: { ...Typography.caption, color: Colors.white, fontWeight: '700' },

  summaryCard: {
    backgroundColor: Colors.bgCardAlt, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: 24, alignItems: 'center',
    borderWidth: 1, borderColor: Colors.borderLight, ...Shadow.card,
  },
  summaryYear: { ...Typography.caption, color: Colors.textMuted, marginBottom: 4 },
  summaryAmount: { ...Typography.h1, color: Colors.text, fontWeight: '800' },
  summaryLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: 16 },
  progressBg: { width: '100%', height: 10, backgroundColor: Colors.bgCardLight, borderRadius: 5, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: 10, backgroundColor: Colors.green, borderRadius: 5 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  paidLabel: { ...Typography.caption, color: Colors.green, fontWeight: '600' },
  dueLabel: { ...Typography.caption, color: Colors.red, fontWeight: '600' },

  halvesRow: { flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginTop: Spacing.md },
  halfCard: {
    flex: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 16,
    alignItems: 'center', gap: 6, borderTopWidth: 3,
    borderWidth: 1, borderColor: Colors.border, ...Shadow.card,
  },
  halfAmount: { ...Typography.h3, color: Colors.text, fontWeight: '700' },
  halfLabel: { ...Typography.caption, color: Colors.textMuted },
  halfDate: { ...Typography.tiny, color: Colors.textMuted },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },

  breakupCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  breakupRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  breakupRowLast: { borderBottomWidth: 0 },
  breakupLabel: { ...Typography.body, color: Colors.textMuted },
  breakupAmount: { ...Typography.bodySemi, color: Colors.text },
  breakupTotal: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, backgroundColor: Colors.bgCardAlt, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  breakupTotalLabel: { ...Typography.bodySemi, color: Colors.text, fontWeight: '700' },
  breakupTotalAmount: { ...Typography.bodySemi, color: Colors.primary, fontWeight: '700' },

  txnCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: Colors.border },
  txnIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.green + '22', alignItems: 'center', justifyContent: 'center' },
  txnInfo: { flex: 1, gap: 2 },
  txnType: { ...Typography.bodySemi, color: Colors.text },
  txnDate: { ...Typography.caption, color: Colors.textMuted },
  txnReceipt: { ...Typography.tiny, color: Colors.textDim },
  txnRight: { alignItems: 'flex-end', gap: 4 },
  txnAmount: { ...Typography.bodySemi, color: Colors.green, fontWeight: '700' },
  paidTag: { backgroundColor: Colors.green + '22', borderRadius: Radius.round, paddingHorizontal: 8, paddingVertical: 2 },
  paidTagText: { ...Typography.tiny, color: Colors.green, fontWeight: '600' },

  noticeBox: { flexDirection: 'row', gap: 8, backgroundColor: Colors.amber + '15', borderRadius: Radius.md, marginHorizontal: Spacing.md, marginTop: Spacing.md, padding: 14, borderWidth: 1, borderColor: Colors.amber + '44', alignItems: 'flex-start' },
  noticeText: { ...Typography.caption, color: Colors.amber, flex: 1, lineHeight: 18 },
});