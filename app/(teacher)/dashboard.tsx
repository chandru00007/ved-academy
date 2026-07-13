import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { TEACHER, TIMETABLE } from '../../constants/demoData';

const today = (() => {
  const d = new Date().getDay();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const key = days[d];
  return { label: key === 'Sun' ? 'Mon' : key, periods: TIMETABLE[key === 'Sun' ? 'Mon' : key] ?? [] };
})();

const QUICK_ACTIONS = [
  { title: 'Mark Attendance', icon: 'how-to-reg', color: Colors.green, bg: '#14532D', route: '/(teacher)/mark-attendance' },
  { title: 'Upload Homework', icon: 'add-circle-outline', color: Colors.orange, bg: '#7C2D12', route: '/(teacher)/homework' },
  { title: 'Student List', icon: 'group', color: Colors.primary, bg: '#1E3A8A', route: '/(teacher)/students' },
  { title: 'Notices', icon: 'campaign', color: Colors.pink, bg: '#831843', route: '/(student)/notices' },
] as const;

export default function TeacherDashboard() {
  const todayClasses = today.periods.filter((p) => !p.subject.startsWith('🕐') && !p.subject.startsWith('🍽')).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>Good Morning 👋</Text>
              <Text style={styles.teacherName}>{TEACHER.name}</Text>
            </View>
            <TouchableOpacity
              style={styles.avatarCircle}
              onPress={() => router.replace('/(auth)/login' as any)}
              activeOpacity={0.8}>
              <MaterialIcons name="logout" size={20} color={Colors.white} />
            </TouchableOpacity>
          </View>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <MaterialIcons name="school" size={16} color={Colors.textMuted} />
              <Text style={styles.infoText}>{TEACHER.subject} Teacher</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcons name="badge" size={16} color={Colors.textMuted} />
              <Text style={styles.infoText}>{TEACHER.employeeId}</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcons name="class" size={16} color={Colors.textMuted} />
              <Text style={styles.infoText}>{TEACHER.classes.join(', ')}</Text>
            </View>
          </View>
        </View>

        {/* Today Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { borderLeftColor: Colors.green }]}>
            <Text style={styles.statValue}>{todayClasses}</Text>
            <Text style={styles.statLabel}>Classes{'\n'}Today</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: Colors.primary }]}>
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>Classes{'\n'}Assigned</Text>
          </View>
          <View style={[styles.statCard, { borderLeftColor: Colors.amber }]}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Pending{'\n'}HW Reviews</Text>
          </View>
        </View>

        {/* Attendance Alert */}
        <View style={styles.alertCard}>
          <MaterialIcons name="info-outline" size={18} color={Colors.amber} />
          <Text style={styles.alertText}>Attendance for 8A not yet marked today. <Text style={styles.alertLink}>Mark now →</Text></Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {QUICK_ACTIONS.map((a) => (
              <TouchableOpacity
                key={a.title}
                style={styles.actionCard}
                onPress={() => router.push(a.route as any)}
                activeOpacity={0.8}>
                <View style={[styles.actionIcon, { backgroundColor: a.bg }]}>
                  <MaterialIcons name={a.icon as any} size={28} color={a.color} />
                </View>
                <Text style={styles.actionLabel}>{a.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Schedule ({today.label})</Text>
          {today.periods.filter((p) => !p.subject.startsWith('🕐') && !p.subject.startsWith('🍽')).slice(0, 4).map((p, i) => (
            <View key={i} style={styles.periodRow}>
              <View style={styles.periodTime}>
                <Text style={styles.periodTimeText}>{p.time.split('–')[0]}</Text>
              </View>
              <View style={styles.periodInfo}>
                <Text style={styles.periodSubject}>{p.subject}</Text>
                <Text style={styles.periodRoom}>{p.room}</Text>
              </View>
              <View style={[styles.classBadge, { backgroundColor: Colors.green + '22' }]}>
                <Text style={[styles.classText, { color: Colors.green }]}>8A</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Classes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Classes</Text>
          <View style={styles.classesRow}>
            {TEACHER.classes.map((cls) => (
              <TouchableOpacity
                key={cls}
                style={styles.classCard}
                onPress={() => router.push('/(teacher)/students')}>
                <Text style={styles.classCardName}>{cls}</Text>
                <Text style={styles.classCardSub}>30 Students</Text>
                <MaterialIcons name="chevron-right" size={16} color={Colors.textMuted} />
              </TouchableOpacity>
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
    backgroundColor: Colors.bgCardAlt, paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md, paddingBottom: Spacing.lg,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24, ...Shadow.card,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  greeting: { ...Typography.caption, color: Colors.textMuted },
  teacherName: { ...Typography.h3, color: Colors.text, fontWeight: '700' },
  avatarCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.green, alignItems: 'center', justifyContent: 'center' },
  infoCard: { backgroundColor: Colors.bg, borderRadius: Radius.lg, padding: 14, gap: 8 },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoText: { ...Typography.caption, color: Colors.text },

  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginTop: 16 },
  statCard: { flex: 1, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, borderLeftWidth: 3, borderWidth: 1, borderColor: Colors.border },
  statValue: { ...Typography.h3, color: Colors.text, fontWeight: '700' },
  statLabel: { ...Typography.small, color: Colors.textMuted, marginTop: 4, lineHeight: 15 },

  alertCard: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.amber + '15', borderRadius: Radius.md,
    marginHorizontal: Spacing.md, marginTop: 12,
    padding: 12, borderWidth: 1, borderColor: Colors.amber + '44',
  },
  alertText: { ...Typography.caption, color: Colors.amber, flex: 1 },
  alertLink: { fontWeight: '700', textDecorationLine: 'underline' },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  actionCard: {
    width: '47%', backgroundColor: Colors.bgCard, borderRadius: Radius.lg,
    padding: 16, alignItems: 'center', gap: 10,
    borderWidth: 1, borderColor: Colors.border, ...Shadow.card,
  },
  actionIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { ...Typography.caption, color: Colors.text, fontWeight: '600', textAlign: 'center' },

  periodRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 12, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  periodTime: { backgroundColor: Colors.bgCardLight, borderRadius: Radius.sm, padding: 8, minWidth: 60, alignItems: 'center' },
  periodTimeText: { ...Typography.tiny, color: Colors.textMuted, fontWeight: '600' },
  periodInfo: { flex: 1 },
  periodSubject: { ...Typography.bodySemi, color: Colors.text },
  periodRoom: { ...Typography.caption, color: Colors.textMuted },
  classBadge: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  classText: { ...Typography.tiny, fontWeight: '700' },

  classesRow: { gap: 8 },
  classCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: Colors.border,
  },
  classCardName: { ...Typography.bodySemi, color: Colors.green, fontWeight: '700', minWidth: 36 },
  classCardSub: { ...Typography.caption, color: Colors.textMuted, flex: 1 },
});