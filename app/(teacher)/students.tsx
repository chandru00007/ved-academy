
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { STUDENTS_8A } from '../../constants/demoData';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';

const CLASSES = ['8A', '8B', '8C', '9A'];

export default function StudentsScreen() {
  const [selectedClass, setSelectedClass] = useState('8A');
  const [search, setSearch] = useState('');

  const filtered = STUDENTS_8A.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Students</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{filtered.length}</Text>
        </View>
      </View>

      {/* Class Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.classScroll} contentContainerStyle={styles.classScrollContent}>
        {CLASSES.map((cls) => (
          <TouchableOpacity
            key={cls}
            style={[styles.classChip, selectedClass === cls && styles.classChipActive]}
            onPress={() => { setSelectedClass(cls); setSearch(''); }}>
            <Text style={[styles.classChipText, selectedClass === cls && styles.classChipTextActive]}>{cls}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Search */}
      <View style={styles.searchRow}>
        <MaterialIcons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search student name..."
          placeholderTextColor={Colors.textDim}
          value={search}
          onChangeText={setSearch}
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <MaterialIcons name="close" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Stats bar */}
      <View style={styles.statsBar}>
        <Text style={styles.statsText}>
          <Text style={{ color: Colors.green }}>28 Present</Text>  ·  <Text style={{ color: Colors.red }}>2 Absent</Text>  ·  Total: {filtered.length}
        </Text>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(s) => s.rollNo.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.studentRow}>
            <View style={[styles.avatar, { backgroundColor: item.gender === 'M' ? Colors.primary + '33' : Colors.pink + '33' }]}>
              <Text style={styles.avatarText}>{item.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</Text>
            </View>
            <View style={styles.studentInfo}>
              <Text style={styles.studentName}>{item.name}</Text>
              <Text style={styles.studentMeta}>Roll No. {item.rollNo} · {item.gender === 'M' ? 'Male' : 'Female'}</Text>
            </View>
            <View style={[styles.presentBadge, { backgroundColor: Colors.green + '22' }]}>
              <Text style={[styles.presentText, { color: Colors.green }]}>P</Text>
            </View>
          </View>
        )}
      />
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
  headerTitle: { ...Typography.h4, color: Colors.text, flex: 1 },
  countBadge: { backgroundColor: Colors.primary + '22', borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  countText: { ...Typography.captionMd, color: Colors.primary, fontWeight: '700' },

  classScroll: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  classScrollContent: { flexDirection: 'row', paddingHorizontal: Spacing.md, paddingVertical: 10, gap: 8 },
  classChip: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: Radius.round, backgroundColor: Colors.bgCard, borderWidth: 1, borderColor: Colors.border },
  classChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  classChipText: { ...Typography.bodySemi, color: Colors.textMuted },
  classChipTextActive: { color: Colors.white },

  searchRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: Colors.bgCard, marginHorizontal: Spacing.md, marginVertical: 12,
    borderRadius: Radius.md, paddingHorizontal: 14, borderWidth: 1, borderColor: Colors.border,
  },
  searchInput: { flex: 1, ...Typography.body, color: Colors.text, paddingVertical: 12 },

  statsBar: { paddingHorizontal: Spacing.md, paddingBottom: 8 },
  statsText: { ...Typography.caption, color: Colors.textMuted },

  list: { paddingHorizontal: Spacing.md, paddingBottom: 16 },
  studentRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 12, marginBottom: 6,
    borderWidth: 1, borderColor: Colors.border,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...Typography.bodySemi, color: Colors.text, fontWeight: '700' },
  studentInfo: { flex: 1 },
  studentName: { ...Typography.bodyMd, color: Colors.text },
  studentMeta: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
  presentBadge: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  presentText: { ...Typography.bodySemi, fontWeight: '800' },
});
