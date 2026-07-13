import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { HOMEWORK, NOTICES, STUDENT } from '../../constants/demoData';

const { width } = Dimensions.get('window');
const TILE_SIZE = (width - Spacing.md * 2 - Spacing.sm * 2) / 3;

const MENU_ITEMS = [
  { title: 'Attendance',  icon: 'fact-check',      route: '/(student)/attendance',   iconColor: '#22C55E', bg: '#14532D' },
  { title: 'Homework',    icon: 'menu-book',        route: '/(student)/homework',     iconColor: '#F97316', bg: '#7C2D12' },
  { title: 'Timetable',  icon: 'schedule',         route: '/(student)/timetable',    iconColor: '#4F74FF', bg: '#1E3A8A' },
  { title: 'Results',    icon: 'emoji-events',     route: '/(student)/results',      iconColor: '#A855F7', bg: '#581C87' },
  { title: 'Fees',       icon: 'payments',         route: '/(student)/fees',         iconColor: '#F59E0B', bg: '#713F12' },
  { title: 'Transport',  icon: 'directions-bus',   route: '/(student)/transport',    iconColor: '#14B8A6', bg: '#134E4A' },
  { title: 'Notices',    icon: 'campaign',         route: '/(student)/notices',      iconColor: '#EC4899', bg: '#831843' },
  { title: 'Leave',      icon: 'event-busy',       route: '/(student)/leave',        iconColor: '#EF4444', bg: '#7F1D1D' },
  { title: 'AI Assist',  icon: 'smart-toy',        route: '/(student)/ai-assistant', iconColor: '#06B6D4', bg: '#164E63' },
] as const;

export default function StudentDashboard() {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
  const todayHW = HOMEWORK.filter((h) => h.dueDate === 'Today').length;
  const latestNotice = NOTICES[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerSchool}>Ved Academy</Text>
              <Text style={styles.headerDate}>{today}</Text>
            </View>
            <TouchableOpacity
              style={styles.avatarCircle}
              onPress={() => router.replace('/(auth)/login' as any)}
              activeOpacity={0.8}>
              <MaterialIcons name="logout" size={20} color={Colors.white} />
            </TouchableOpacity>
          </View>

          {/* Student Info Card */}
          <View style={styles.infoCard}>
            <View style={styles.infoLeft}>
              <Text style={styles.infoName}>{STUDENT.name}</Text>
              <Text style={styles.infoSub}>Class {STUDENT.class}{STUDENT.section} · Roll No. {STUDENT.rollNo}</Text>
              <Text style={styles.infoSub}>{STUDENT.admissionNo}</Text>
            </View>
            <View style={styles.attendanceBadge}>
              <Text style={styles.attendancePct}>{STUDENT.attendance}%</Text>
              <Text style={styles.attendanceLabel}>Attendance</Text>
            </View>
          </View>
        </View>

        {/* ── Quick Stats ── */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: '#F97316' }]}>
            <Text style={styles.statValue}>{todayHW}</Text>
            <Text style={styles.statLabel}>HW Due{'\n'}Today</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#EF4444' }]}>
            <Text style={[styles.statValue, { color: '#EF4444' }]}>₹9,000</Text>
            <Text style={styles.statLabel}>Fee{'\n'}Due</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: '#A855F7' }]}>
            <Text style={[styles.statValue, { color: '#A855F7' }]}>FA 1</Text>
            <Text style={styles.statLabel}>Next{'\n'}Exam</Text>
          </View>
        </View>

        {/* ── Service Menu Grid ── */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Student Services</Text>
          <View style={styles.menuGrid}>
            {MENU_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.title}
                style={styles.menuTile}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.75}>
                <View style={[styles.tileIcon, { backgroundColor: item.bg }]}>
                  <MaterialIcons name={item.icon as any} size={28} color={item.iconColor} />
                </View>
                <Text style={styles.tileLabel}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Latest Notice ── */}
        <View style={styles.noticeSection}>
          <Text style={styles.sectionTitle}>Latest Announcement</Text>
          <TouchableOpacity
            style={styles.noticeCard}
            onPress={() => router.push('/(student)/notices')}
            activeOpacity={0.85}>
            <View style={styles.noticeTagRow}>
              <View style={[styles.noticeTag, { backgroundColor: latestNotice.tagColor + '30' }]}>
                <Text style={[styles.noticeTagText, { color: latestNotice.tagColor }]}>{latestNotice.tag}</Text>
              </View>
              <Text style={styles.noticeDate}>{latestNotice.date}</Text>
            </View>
            <Text style={styles.noticeTitle}>{latestNotice.title}</Text>
            <Text style={styles.noticeBody} numberOfLines={2}>{latestNotice.body}</Text>
            <Text style={styles.noticeSeeMore}>View all notices →</Text>
          </TouchableOpacity>
        </View>

        {/* ── Hostel & Bus ── */}
        <View style={styles.infoRow}>
          <View style={styles.infoSmallCard}>
            <MaterialIcons name="directions-bus" size={22} color={Colors.teal} />
            <View>
              <Text style={styles.infoSmallLabel}>My Bus</Text>
              <Text style={styles.infoSmallValue}>{STUDENT.busRoute}</Text>
            </View>
          </View>
          <View style={styles.infoSmallCard}>
            <MaterialIcons name="hotel" size={22} color={Colors.amber} />
            <View>
              <Text style={styles.infoSmallLabel}>Hostel</Text>
              <Text style={styles.infoSmallValue}>Room {STUDENT.hostelRoom}</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flex: 1 },

  header: {
    backgroundColor: Colors.bgCardAlt,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Shadow.card,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  headerSchool: { ...Typography.h3, color: Colors.primary, fontWeight: '700' },
  headerDate: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
  avatarCircle: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },

  infoCard: {
    backgroundColor: Colors.bg, borderRadius: Radius.lg,
    padding: 16, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
  },
  infoLeft: { flex: 1 },
  infoName: { ...Typography.h4, color: Colors.text },
  infoSub: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
  attendanceBadge: {
    backgroundColor: Colors.bgCardLight, borderRadius: Radius.md,
    padding: 12, alignItems: 'center', minWidth: 70,
  },
  attendancePct: { ...Typography.h3, color: Colors.green, fontWeight: '700' },
  attendanceLabel: { ...Typography.tiny, color: Colors.textMuted, marginTop: 2 },

  statsRow: {
    flexDirection: 'row', gap: 10,
    paddingHorizontal: Spacing.md, marginTop: 16,
  },
  statCard: {
    flex: 1, backgroundColor: Colors.bgCard,
    borderRadius: Radius.md, padding: 14,
    borderLeftWidth: 3,
    ...Shadow.card,
  },
  statValue: { ...Typography.h3, color: Colors.text, fontWeight: '700' },
  statLabel: { ...Typography.small, color: Colors.textMuted, marginTop: 4, lineHeight: 15 },

  menuSection: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 14 },
  menuGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  menuTile: {
    width: TILE_SIZE, backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg, padding: 14,
    alignItems: 'center', gap: 10,
    borderWidth: 1, borderColor: Colors.border,
    ...Shadow.card,
  },
  tileIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tileLabel: { ...Typography.small, color: Colors.text, textAlign: 'center', fontWeight: '600' },

  noticeSection: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  noticeCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.lg,
    padding: 16, borderWidth: 1, borderColor: Colors.border, ...Shadow.card,
  },
  noticeTagRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  noticeTag: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 3 },
  noticeTagText: { ...Typography.tiny, fontWeight: '700' },
  noticeDate: { ...Typography.caption, color: Colors.textMuted },
  noticeTitle: { ...Typography.bodySemi, color: Colors.text, marginBottom: 6 },
  noticeBody: { ...Typography.caption, color: Colors.textMuted, lineHeight: 18 },
  noticeSeeMore: { ...Typography.caption, color: Colors.primary, marginTop: 10, fontWeight: '600' },

  infoRow: { flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginTop: 12 },
  infoSmallCard: {
    flex: 1, backgroundColor: Colors.bgCard,
    borderRadius: Radius.md, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderWidth: 1, borderColor: Colors.border,
  },
  infoSmallLabel: { ...Typography.tiny, color: Colors.textMuted },
  infoSmallValue: { ...Typography.captionMd, color: Colors.text, marginTop: 2 },
});