import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';

const SUBJECTS = ['Mathematics', 'Science', 'English', 'Kannada', 'Social Science', 'Hindi'];
const CLASSES = ['8A', '8B', '8C', '9A'];

const POSTED = [
  { id: '1', subject: 'Mathematics', class: '8A', title: 'Exercise 5.3', date: 'Today', status: 'Active' },
  { id: '2', subject: 'Mathematics', class: '8B', title: 'Algebraic Expressions — Q1–10', date: 'Yesterday', status: 'Active' },
  { id: '3', subject: 'Mathematics', class: '9A', title: 'Polynomials Chapter Review', date: 'Jul 8', status: 'Active' },
];

export default function TeacherHomeworkScreen() {
  const [subject, setSubject] = useState('Mathematics');
  const [targetClass, setTargetClass] = useState('8A');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [tab, setTab] = useState<'post' | 'history'>('post');

  const handlePost = () => {
    if (!title.trim() || !description.trim() || !dueDate.trim()) {
      Alert.alert('Incomplete', 'Please fill all fields.'); return;
    }
    Alert.alert('Homework Posted ✓', `Homework assigned to ${targetClass} students.`);
    setTitle(''); setDescription(''); setDueDate('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Homework</Text>
        <View style={styles.tabSwitch}>
          <TouchableOpacity style={[styles.switchBtn, tab === 'post' && styles.switchBtnActive]} onPress={() => setTab('post')}>
            <Text style={[styles.switchText, tab === 'post' && styles.switchTextActive]}>Post New</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.switchBtn, tab === 'history' && styles.switchBtnActive]} onPress={() => setTab('history')}>
            <Text style={[styles.switchText, tab === 'history' && styles.switchTextActive]}>History</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {tab === 'post' ? (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Post New Homework</Text>

            <Text style={styles.fieldLabel}>Subject</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.chipRow}>
                {SUBJECTS.map((s) => (
                  <TouchableOpacity key={s} style={[styles.chip, subject === s && styles.chipActive]} onPress={() => setSubject(s)}>
                    <Text style={[styles.chipText, subject === s && styles.chipTextActive]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <Text style={styles.fieldLabel}>Assign to Class</Text>
            <View style={styles.chipRow}>
              {CLASSES.map((c) => (
                <TouchableOpacity key={c} style={[styles.chip, targetClass === c && styles.chipActive]} onPress={() => setTargetClass(c)}>
                  <Text style={[styles.chipText, targetClass === c && styles.chipTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Title</Text>
            <TextInput style={styles.input} placeholder="e.g. Exercise 5.3 — Algebraic Expressions" placeholderTextColor={Colors.textDim} value={title} onChangeText={setTitle} />

            <Text style={styles.fieldLabel}>Description / Instructions</Text>
            <TextInput style={styles.textArea} placeholder="Write homework instructions here..." placeholderTextColor={Colors.textDim} value={description} onChangeText={setDescription} multiline numberOfLines={4} />

            <Text style={styles.fieldLabel}>Due Date</Text>
            <TextInput style={styles.input} placeholder="DD / MM / YYYY" placeholderTextColor={Colors.textDim} value={dueDate} onChangeText={setDueDate} />

            {/* Attachment Placeholder */}
            <TouchableOpacity style={styles.attachBtn} onPress={() => Alert.alert('Attach File', 'File picker will open for PDF/Photo upload.')}>
              <MaterialIcons name="attach-file" size={20} color={Colors.textMuted} />
              <Text style={styles.attachText}>Add Attachment (PDF / Photo)</Text>
              <MaterialIcons name="add-circle-outline" size={20} color={Colors.primary} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.postBtn} onPress={handlePost}>
              <MaterialIcons name="send" size={18} color={Colors.white} />
              <Text style={styles.postBtnText}>Post Homework</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Posted Homework</Text>
            {POSTED.map((hw) => (
              <View key={hw.id} style={styles.hwCard}>
                <View style={[styles.hwSubjectDot, { backgroundColor: Colors.primary + '22' }]}>
                  <Text style={[styles.hwSubjectText, { color: Colors.primary }]}>{hw.subject[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.hwTitle}>{hw.title}</Text>
                  <Text style={styles.hwMeta}>Class {hw.class} · {hw.date}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: Colors.green + '22' }]}>
                  <Text style={[styles.statusText, { color: Colors.green }]}>{hw.status}</Text>
                </View>
              </View>
            ))}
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
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  headerTitle: { ...Typography.h4, color: Colors.text },
  tabSwitch: { flexDirection: 'row', backgroundColor: Colors.bgCard, borderRadius: Radius.round, padding: 3, borderWidth: 1, borderColor: Colors.border },
  switchBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: Radius.round },
  switchBtnActive: { backgroundColor: Colors.orange },
  switchText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },
  switchTextActive: { color: Colors.white },

  scroll: { flex: 1 },
  formCard: { backgroundColor: Colors.bgCard, margin: Spacing.md, borderRadius: Radius.xl, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border, ...Shadow.card },
  formTitle: { ...Typography.h4, color: Colors.text, marginBottom: 16 },
  fieldLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: 8, marginTop: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: Radius.round, backgroundColor: Colors.bgCardLight, borderWidth: 1, borderColor: Colors.border },
  chipActive: { backgroundColor: Colors.orange, borderColor: Colors.orange },
  chipText: { ...Typography.caption, color: Colors.textMuted, fontWeight: '600' },
  chipTextActive: { color: Colors.white },
  input: { backgroundColor: Colors.bgInput, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, ...Typography.body, color: Colors.text },
  textArea: { backgroundColor: Colors.bgInput, borderRadius: Radius.md, borderWidth: 1, borderColor: Colors.border, padding: 12, ...Typography.body, color: Colors.text, height: 100, textAlignVertical: 'top' },
  attachBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.bgCardLight, borderRadius: Radius.md, padding: 12, marginTop: 14, borderWidth: 1, borderColor: Colors.border, borderStyle: 'dashed' },
  attachText: { ...Typography.caption, color: Colors.textMuted, flex: 1 },
  postBtn: { backgroundColor: Colors.orange, borderRadius: Radius.md, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 },
  postBtnText: { ...Typography.bodySemi, color: Colors.white, fontWeight: '700' },

  historySection: { padding: Spacing.md },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },
  hwCard: { backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8, borderWidth: 1, borderColor: Colors.border },
  hwSubjectDot: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  hwSubjectText: { fontSize: 18, fontWeight: '800' },
  hwTitle: { ...Typography.bodySemi, color: Colors.text },
  hwMeta: { ...Typography.caption, color: Colors.textMuted, marginTop: 3 },
  statusBadge: { borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { ...Typography.tiny, fontWeight: '700' },
});
