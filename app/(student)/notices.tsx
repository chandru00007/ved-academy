import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { NOTICES } from '../../constants/demoData';

const FILTER_TAGS = ['All', 'Circular', 'Holiday', 'Exam', 'Event'];

export default function NoticesScreen() {
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = filter === 'All' ? NOTICES : NOTICES.filter((n) => n.tag === filter);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notices & Circulars</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{NOTICES.length}</Text>
        </View>
      </View>

      {/* Filter Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {FILTER_TAGS.map((tag) => (
          <TouchableOpacity
            key={tag}
            style={[styles.filterChip, filter === tag && styles.filterChipActive]}
            onPress={() => setFilter(tag)}>
            <Text style={[styles.filterChipText, filter === tag && styles.filterChipTextActive]}>{tag}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((notice) => {
          const isExpanded = expanded === notice.id;
          return (
            <TouchableOpacity
              key={notice.id}
              style={styles.card}
              onPress={() => setExpanded(isExpanded ? null : notice.id)}
              activeOpacity={0.8}>
              <View style={styles.cardHeader}>
                <View style={[styles.tag, { backgroundColor: notice.tagColor + '25' }]}>
                  <Text style={[styles.tagText, { color: notice.tagColor }]}>{notice.tag}</Text>
                </View>
                <Text style={styles.noticeDate}>{notice.date}</Text>
                <MaterialIcons
                  name={isExpanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                  size={20} color={Colors.textMuted} />
              </View>

              <Text style={styles.noticeTitle}>{notice.title}</Text>

              {isExpanded && (
                <View style={styles.noticeBody}>
                  <View style={styles.divider} />
                  <Text style={styles.noticeText}>{notice.body}</Text>
                  {notice.hasAttachment && (
                    <View style={styles.attachmentRow}>
                      <MaterialIcons name="picture-as-pdf" size={18} color={Colors.red} />
                      <Text style={styles.attachmentText}>Attachment.pdf</Text>
                      <TouchableOpacity style={styles.downloadBtn}>
                        <Text style={styles.downloadText}>Download</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              )}

              <View style={[styles.cardAccent, { backgroundColor: notice.tagColor }]} />
            </TouchableOpacity>
          );
        })}

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>📭</Text>
            <Text style={styles.emptyText}>No {filter} notices</Text>
          </View>
        )}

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
  countBadge: { backgroundColor: Colors.primary + '22', borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  countText: { ...Typography.captionMd, color: Colors.primary, fontWeight: '700' },

  filterScroll: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  filterContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 12, gap: 8 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: Radius.round, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterChipText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },
  filterChipTextActive: { color: Colors.white },

  list: { flex: 1, paddingHorizontal: Spacing.md, paddingTop: 12 },
  card: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.lg, marginBottom: 10,
    padding: 16, borderWidth: 1, borderColor: Colors.border,
    overflow: 'hidden', position: 'relative',
    ...Shadow.card,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  tag: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 3 },
  tagText: { ...Typography.tiny, fontWeight: '700' },
  noticeDate: { ...Typography.caption, color: Colors.textMuted, flex: 1 },
  noticeTitle: { ...Typography.bodySemi, color: Colors.text },
  noticeBody: { marginTop: 4 },
  divider: { height: 1, backgroundColor: Colors.border, marginVertical: 10 },
  noticeText: { ...Typography.caption, color: Colors.textMuted, lineHeight: 20 },
  attachmentRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, backgroundColor: Colors.bgCardLight, borderRadius: Radius.md, padding: 10 },
  attachmentText: { ...Typography.caption, color: Colors.text, flex: 1 },
  downloadBtn: { backgroundColor: Colors.primary + '22', borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  downloadText: { ...Typography.tiny, color: Colors.primary, fontWeight: '600' },
  cardAccent: { position: 'absolute', top: 0, right: 0, width: 4, height: '100%', opacity: 0.6 },
  empty: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { ...Typography.body, color: Colors.textMuted },
});