import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { DEMO_USERS } from '../../constants/demoData';

const { width } = Dimensions.get('window');

const ROLES = [
  { key: 'student', label: 'Student', icon: '🎓', color: '#4F74FF', bg: '#1E3A8A' },
  { key: 'teacher', label: 'Teacher', icon: '👩‍🏫', color: '#22C55E', bg: '#14532D' },
  { key: 'admin', label: 'Admin', icon: '⚙️', color: '#F59E0B', bg: '#713F12' },
  { key: 'principal', label: 'Principal', icon: '🏫', color: '#A855F7', bg: '#581C87' },
] as const;

type RoleKey = (typeof ROLES)[number]['key'];

export default function LoginScreen() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const activeRole = ROLES.find((r) => r.key === selectedRole)!;

  const handleRoleSelect = (key: RoleKey) => {
    setSelectedRole(key);
    setUsername(DEMO_USERS[key].username);
    setPassword('1234');
  };

  const handleLogin = () => {
    const demo = DEMO_USERS[selectedRole];
    if (!username.trim() || !password.trim()) {
      Alert.alert('Missing Fields', 'Please enter username and password.');
      return;
    }
    if (username !== demo.username || password !== demo.password) {
      Alert.alert('Invalid Credentials', `Demo: ${demo.username} / 1234`);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace(demo.route as any);
    }, 600);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={[styles.logoCircle, { borderColor: activeRole.color }]}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.schoolName}>Ved Academy</Text>
          <Text style={styles.schoolTagline}>English Medium School, Vijaypur</Text>
          <View style={styles.demoTag}>
            <Text style={styles.demoTagText}>🎯 DEMO VERSION</Text>
          </View>
        </View>

        {/* Role Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Select Your Role</Text>
          <View style={styles.roleGrid}>
            {ROLES.map((role) => {
              const active = selectedRole === role.key;
              return (
                <TouchableOpacity
                  key={role.key}
                  style={[
                    styles.roleCard,
                    { backgroundColor: active ? role.bg : Colors.bgCard },
                    active && { borderColor: role.color, borderWidth: 1.5, ...Shadow.glow },
                  ]}
                  onPress={() => handleRoleSelect(role.key)}
                  activeOpacity={0.8}>
                  <Text style={styles.roleIcon}>{role.icon}</Text>
                  <Text style={[styles.roleLabel, active && { color: role.color }]}>{role.label}</Text>
                  {active && (
                    <View style={[styles.roleDot, { backgroundColor: role.color }]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Login Form */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Login as {activeRole.label}</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>👤</Text>
            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor={Colors.textDim}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={Colors.textDim}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
              <Text style={{ fontSize: 18 }}>{showPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.loginBtn, { backgroundColor: activeRole.color }, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}>
            <Text style={styles.loginBtnText}>{loading ? 'Logging in…' : `LOGIN AS ${activeRole.label.toUpperCase()}`}</Text>
          </TouchableOpacity>
        </View>

        {/* Demo Hint */}
        <View style={styles.demoHint}>
          <Text style={styles.demoHintTitle}>Demo Credentials</Text>
          {ROLES.map((r) => (
            <View key={r.key} style={styles.demoRow}>
              <Text style={[styles.demoRoleText, { color: r.color }]}>{r.icon} {r.label}</Text>
              <Text style={styles.demoCredText}>{DEMO_USERS[r.key].username} / 1234</Text>
            </View>
          ))}
        </View>

        {/* Footer */}
        <Text style={styles.footer}>DISE: 29030504821 · Vijaypur, Karnataka</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { flexGrow: 1, padding: Spacing.md, paddingBottom: Spacing.xl },

  logoSection: { alignItems: 'center', marginTop: Spacing.lg, marginBottom: Spacing.lg },
  logoCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: Colors.bgCard, borderWidth: 2,
    alignItems: 'center', justifyContent: 'center',
    ...Shadow.card,
  },
  logo: { width: 80, height: 80 },
  schoolName: { ...Typography.h2, color: Colors.text, marginTop: Spacing.sm, textAlign: 'center' },
  schoolTagline: { ...Typography.caption, color: Colors.textMuted, marginTop: 2, textAlign: 'center' },
  demoTag: {
    backgroundColor: '#713F12', borderRadius: Radius.round,
    paddingHorizontal: 12, paddingVertical: 4, marginTop: 8,
  },
  demoTagText: { ...Typography.small, color: '#F59E0B', fontWeight: '700' },

  section: { marginBottom: Spacing.lg },
  sectionLabel: { ...Typography.caption, color: Colors.textMuted, marginBottom: Spacing.sm, textTransform: 'uppercase', letterSpacing: 1 },

  roleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  roleCard: {
    width: Math.min((width - Spacing.md * 2 - 10) / 2 - 5, 180),
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.lg, padding: 16,
    alignItems: 'center', gap: 6,
    borderWidth: 1, borderColor: Colors.border,
    position: 'relative',
  },
  roleIcon: { fontSize: 28 },
  roleLabel: { ...Typography.bodyMd, color: Colors.text, fontWeight: '600' },
  roleDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4 },

  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.bgInput, borderRadius: Radius.md,
    borderWidth: 1, borderColor: Colors.border,
    marginBottom: 12, paddingHorizontal: 14,
  },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: { flex: 1, ...Typography.body, color: Colors.text, paddingVertical: 15 },
  eyeBtn: { padding: 4 },

  loginBtn: {
    borderRadius: Radius.md, paddingVertical: 16,
    alignItems: 'center', marginTop: 4, ...Shadow.glow,
  },
  loginBtnDisabled: { opacity: 0.6 },
  loginBtnText: { ...Typography.h5, color: Colors.white, letterSpacing: 0.5 },

  demoHint: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.lg,
    padding: Spacing.md, marginBottom: Spacing.md,
    borderWidth: 1, borderColor: Colors.border,
  },
  demoHintTitle: { ...Typography.captionMd, color: Colors.textMuted, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  demoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
  demoRoleText: { ...Typography.caption, fontWeight: '600' },
  demoCredText: { ...Typography.caption, color: Colors.textMuted, fontFamily: 'monospace' },

  footer: { ...Typography.small, color: Colors.textDim, textAlign: 'center', marginTop: Spacing.sm },
});