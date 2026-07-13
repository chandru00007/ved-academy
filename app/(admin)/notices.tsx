import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';
import { NOTICES } from '../../constants/demoData';

export default function AdminNoticesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notices & Circulars</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Post New</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {NOTICES.map((n) => (
          <View key={n.id} style={styles.card}>
            <View style={[styles.tag, { backgroundColor: n.tagColor + '22' }]}>
              <Text style={[styles.tagText, { color: n.tagColor }]}>{n.tag}</Text>
            </View>
            <Text style={styles.title}>{n.title}</Text>
            <Text style={styles.date}>{n.date}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  headerTitle: { ...Typography.h4, color: Colors.text, flex: 1 },
  addBtn: { backgroundColor: Colors.amber, borderRadius: Radius.md, paddingHorizontal: 14, paddingVertical: 8 },
  addBtnText: { ...Typography.caption, color: Colors.white, fontWeight: '700' },
  list: { padding: Spacing.md, gap: 8 },
  card: { backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 14, borderWidth: 1, borderColor: Colors.border, gap: 6 },
  tag: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' },
  tagText: { ...Typography.tiny, fontWeight: '700' },
  title: { ...Typography.bodySemi, color: Colors.text },
  date: { ...Typography.caption, color: Colors.textMuted },
});
