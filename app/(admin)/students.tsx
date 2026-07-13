import { MaterialIcons } from '@expo/vector-icons';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';
import { STUDENTS_8A } from '../../constants/demoData';

export default function AdminStudentsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Students</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>438 Total</Text></View>
      </View>
      <FlatList
        data={STUDENTS_8A}
        keyExtractor={(s) => s.rollNo.toString()}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={styles.classLabel}>Showing: Class 8A (Demo) · 30 Students</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={[styles.avatar, { backgroundColor: item.gender === 'M' ? Colors.primary + '33' : Colors.pink + '33' }]}>
              <Text style={styles.avatarText}>{item.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>Roll No. {item.rollNo} · Class 8A</Text>
            </View>
            <MaterialIcons name="chevron-right" size={18} color={Colors.textDim} />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  headerTitle: { ...Typography.h4, color: Colors.text, flex: 1 },
  badge: { backgroundColor: Colors.amber + '22', borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { ...Typography.captionMd, color: Colors.amber },
  list: { paddingHorizontal: Spacing.md, paddingTop: 8 },
  classLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 12, marginBottom: 6, borderWidth: 1, borderColor: Colors.border },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...Typography.bodySemi, color: Colors.text, fontWeight: '700' },
  name: { ...Typography.bodyMd, color: Colors.text },
  meta: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
});
