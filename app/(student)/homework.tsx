import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { HOMEWORK } from '../../constants/demoData';

const TABS = ['Today', 'This Week', 'All'];

export default function HomeworkScreen() {
  const [tab, setTab] = useState(0);

  const filtered = tab === 0
    ? HOMEWORK.filter((h) => h.dueDate === 'Today')
    : tab === 1
    ? HOMEWORK.filter((h) => ['Today', 'Tomorrow', 'Thu'].includes(h.dueDate))
    : HOMEWORK;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Homework</Text>
        <View style={[styles.badge, { backgroundColor: Colors.orange + '22' }]}>
          <Text style={[styles.badgeText, { color: Colors.orange }]}>{HOMEWORK.length}</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t, i) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === i && styles.tabActive]}
            onPress={() => setTab(i)}>
            <Text style={[styles.tabText, tab === i && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 48 }}>🎉</Text>
            <Text style={styles.emptyText}>No homework for today!</Text>
          </View>
        )}
        {filtered.map((hw) => (
          <View key={hw.id} style={styles.card}>
            {hw.urgent && (
              <View style={styles.urgentBanner}>
                <Text style={styles.urgentText}>⚡ Due Today</Text>
              </View>
            )}
            <View style={styles.cardHeader}>
              <View style={[styles.subjectIcon, { backgroundColor: hw.color + '22' }]}>
                <Text style={{ fontSize: 22 }}>{hw.icon}</Text>
              </View>
              <View style={styles.cardHeaderText}>
                <Text style={[styles.subjectName, { color: hw.color }]}>{hw.subject}</Text>
                <Text style={styles.teacherName}>by {hw.teacher}</Text>
              </View>
              <View style={[styles.dueBadge, { backgroundColor: hw.urgent ? '#7C2D12' : Colors.bgCardLight }]}>
                <Text style={[styles.dueText, { color: hw.urgent ? Colors.orange : Colors.textMuted }]}>{hw.dueDateRaw}</Text>
              </View>
            </View>
            <Text style={styles.hwTitle}>{hw.title}</Text>
            <Text style={styles.hwDesc}>{hw.description}</Text>
            {hw.hasAttachment && (
              <View style={styles.attachRow}>
                <MaterialIcons name="attach-file" size={16} color={Colors.textMuted} />
                <Text style={styles.attachText}>Attachment available</Text>
              </View>
            )}
            <View style={styles.cardFooter}>
              <TouchableOpacity style={styles.markDoneBtn}>
                <MaterialIcons name="check-circle-outline" size={16} color={Colors.green} />
                <Text style={styles.markDoneText}>Mark Done</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.viewBtn}>
                <Text style={styles.viewBtnText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  badge: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { ...Typography.captionMd, fontWeight: '700' },

  tabRow: { flexDirection: 'row', padding: Spacing.md, gap: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.round, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  tabActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  tabText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },
  tabTextActive: { color: Colors.white },

  list: { flex: 1, paddingHorizontal: Spacing.md },
  emptyState: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { ...Typography.h5, color: Colors.textMuted },

  card: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border, ...Shadow.card },
  urgentBanner: { backgroundColor: '#7C2D12', paddingHorizontal: Spacing.md, paddingVertical: 5 },
  urgentText: { ...Typography.small, color: Colors.orange, fontWeight: '700' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, paddingBottom: 8 },
  subjectIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardHeaderText: { flex: 1 },
  subjectName: { ...Typography.bodySemi, fontWeight: '700' },
  teacherName: { ...Typography.caption, color: Colors.textMuted },
  dueBadge: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  dueText: { ...Typography.tiny, fontWeight: '600' },
  hwTitle: { ...Typography.bodySemi, color: Colors.text, paddingHorizontal: 14, marginBottom: 6 },
  hwDesc: { ...Typography.caption, color: Colors.textMuted, paddingHorizontal: 14, lineHeight: 18, marginBottom: 8 },
  attachRow: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 14, marginBottom: 8 },
  attachText: { ...Typography.caption, color: Colors.textMuted },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, paddingTop: 10, borderTopWidth: 1, borderTopColor: Colors.border },
  markDoneBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  markDoneText: { ...Typography.caption, color: Colors.green, fontWeight: '600' },
  viewBtn: { backgroundColor: Colors.primary + '22', borderRadius: Radius.round, paddingHorizontal: 14, paddingVertical: 6 },
  viewBtnText: { ...Typography.caption, color: Colors.primary, fontWeight: '600' },
});