import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';

const LEAVE_TYPES = ['Sick Leave', 'Family Function', 'Personal', 'Medical'];

const PAST_LEAVES = [
  { id: '1', from: 'Jun 9', to: 'Jun 9', reason: 'Fever', type: 'Sick Leave', status: 'Approved', days: 1 },
  { id: '2', from: 'May 22', to: 'May 23', reason: 'Family function', type: 'Family Function', status: 'Approved', days: 2 },
  { id: '3', from: 'Apr 15', to: 'Apr 15', reason: 'Doctor visit', type: 'Medical', status: 'Rejected', days: 1 },
];

const STATUS_COLORS: Record<string, string> = {
  Approved: Colors.green,
  Rejected: Colors.red,
  Pending: Colors.amber,
};

export default function LeaveScreen() {
  const [leaveType, setLeaveType] = useState(LEAVE_TYPES[0]);
  const [reason, setReason] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleSubmit = () => {
    if (!fromDate || !toDate || !reason.trim()) {
      Alert.alert('Incomplete', 'Please fill all fields.');
      return;
    }
    Alert.alert('Leave Requested ✓', 'Your leave request has been submitted to the class teacher. You will be notified once it is approved.');
    setReason(''); setFromDate(''); setToDate('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Leave Request</Text>
        </View>

        {/* Leave Balance */}
        <View style={styles.balanceRow}>
          {[
            { label: 'Total Leaves', value: 12, color: Colors.primary },
            { label: 'Used', value: 3, color: Colors.orange },
            { label: 'Remaining', value: 9, color: Colors.green },
          ].map((b) => (
            <View key={b.label} style={styles.balanceCard}>
              <Text style={[styles.balanceValue, { color: b.color }]}>{b.value}</Text>
              <Text style={styles.balanceLabel}>{b.label}</Text>
            </View>
          ))}
        </View>

        {/* Request Form */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>New Leave Request</Text>

          {/* Leave Type */}
          <Text style={styles.fieldLabel}>Leave Type</Text>
          <View style={styles.typeRow}>
            {LEAVE_TYPES.map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.typeChip, leaveType === t && styles.typeChipActive]}
                onPress={() => setLeaveType(t)}>
                <Text style={[styles.typeChipText, leaveType === t && styles.typeChipTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Date Range */}
          <View style={styles.dateRow}>
            <View style={styles.dateField}>
              <Text style={styles.fieldLabel}>From Date</Text>
              <TextInput
                style={styles.input}
                placeholder="DD / MM / YYYY"
                placeholderTextColor={Colors.textDim}
                value={fromDate}
                onChangeText={setFromDate}
              />
            </View>
            <View style={styles.dateField}>
              <Text style={styles.fieldLabel}>To Date</Text>
              <TextInput
                style={styles.input}
                placeholder="DD / MM / YYYY"
                placeholderTextColor={Colors.textDim}
                value={toDate}
                onChangeText={setToDate}
              />
            </View>
          </View>

          {/* Reason */}
          <Text style={styles.fieldLabel}>Reason</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Write the reason for leave..."
            placeholderTextColor={Colors.textDim}
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.noteText}>
            📝 Leave requests are sent to your class teacher for approval. You'll get a notification once reviewed.
          </Text>

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.85}>
            <MaterialIcons name="send" size={18} color={Colors.white} />
            <Text style={styles.submitBtnText}>Submit Request</Text>
          </TouchableOpacity>
        </View>

        {/* Past Leaves */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Leave History</Text>
          {PAST_LEAVES.map((leave) => (
            <View key={leave.id} style={styles.leaveCard}>
              <View style={[styles.leaveDaysBadge, { backgroundColor: STATUS_COLORS[leave.status] + '22' }]}>
                <Text style={[styles.leaveDaysValue, { color: STATUS_COLORS[leave.status] }]}>{leave.days}</Text>
                <Text style={[styles.leaveDaysLabel, { color: STATUS_COLORS[leave.status] }]}>day{leave.days > 1 ? 's' : ''}</Text>
              </View>
              <View style={styles.leaveInfo}>
                <Text style={styles.leaveDateRange}>{leave.from} → {leave.to}</Text>
                <Text style={styles.leaveReason}>{leave.reason}</Text>
                <View style={[styles.leaveTypeTag, { backgroundColor: Colors.bgCardLight }]}>
                  <Text style={styles.leaveTypeText}>{leave.type}</Text>
                </View>
              </View>
              <View style={[styles.statusChip, { backgroundColor: STATUS_COLORS[leave.status] + '22' }]}>
                <Text style={[styles.statusText, { color: STATUS_COLORS[leave.status] }]}>{leave.status}</Text>
              </View>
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
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgCard, borderRadius: Radius.sm },
  headerTitle: { ...Typography.h4, color: Colors.text },

  balanceRow: { flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginTop: Spacing.md },
  balanceCard: { flex: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  balanceValue: { ...Typography.h2, fontWeight: '700' },
  balanceLabel: { ...Typography.tiny, color: Colors.textMuted, marginTop: 2, textAlign: 'center' },

  formCard: {
    backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.card,
  },
  formTitle: { ...Typography.h4, color: Colors.text, marginBottom: 16 },
  fieldLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  typeChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: Radius.round, backgroundColor: Colors.bgCardLight, borderWidth: 1, borderColor: Colors.border },
  typeChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  typeChipText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },
  typeChipTextActive: { color: Colors.white },
  dateRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  dateField: { flex: 1 },
  input: {
    backgroundColor: Colors.bgInput, borderRadius: Radius.md,
    borderWidth: 1, borderColor: Colors.border,
    padding: 12, ...Typography.body, color: Colors.text,
  },
  textArea: {
    backgroundColor: Colors.bgInput, borderRadius: Radius.md,
    borderWidth: 1, borderColor: Colors.border,
    padding: 12, ...Typography.body, color: Colors.text,
    height: 100, textAlignVertical: 'top', marginBottom: 12,
  },
  noteText: { ...Typography.caption, color: Colors.textMuted, lineHeight: 18, marginBottom: 16 },
  submitBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.md,
    paddingVertical: 14, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8,
  },
  submitBtnText: { ...Typography.bodySemi, color: Colors.white, fontWeight: '700' },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  leaveCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, marginBottom: 8,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: Colors.border,
  },
  leaveDaysBadge: { width: 52, height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  leaveDaysValue: { fontSize: 22, fontWeight: '800' },
  leaveDaysLabel: { fontSize: 10, fontWeight: '600' },
  leaveInfo: { flex: 1, gap: 3 },
  leaveDateRange: { ...Typography.bodySemi, color: Colors.text },
  leaveReason: { ...Typography.caption, color: Colors.textMuted },
  leaveTypeTag: { borderRadius: Radius.round, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginTop: 4 },
  leaveTypeText: { ...Typography.tiny, color: Colors.textMuted },
  statusChip: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 5 },
  statusText: { ...Typography.tiny, fontWeight: '700' },
});
