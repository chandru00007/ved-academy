import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Radius, Shadow, Spacing, Typography } from '../../constants/theme';
import { TRANSPORT } from '../../constants/demoData';

export default function TransportScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transport</Text>
          <View style={[styles.statusBadge, { backgroundColor: Colors.green + '22' }]}>
            <View style={[styles.statusDot, { backgroundColor: Colors.green }]} />
            <Text style={[styles.statusText, { color: Colors.green }]}>Active</Text>
          </View>
        </View>

        {/* Bus Pass Card */}
        <View style={styles.passCard}>
          <View style={styles.passHeader}>
            <MaterialIcons name="directions-bus" size={28} color={Colors.teal} />
            <View>
              <Text style={styles.passTitle}>Bus Pass</Text>
              <Text style={styles.passNo}>Pass No: {TRANSPORT.passNo}</Text>
            </View>
            <View style={[styles.routeBadge, { backgroundColor: Colors.teal + '22' }]}>
              <Text style={[styles.routeNo, { color: Colors.teal }]}>{TRANSPORT.route}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailGrid}>
            <View style={styles.detailItem}>
              <MaterialIcons name="location-on" size={18} color={Colors.textMuted} />
              <View>
                <Text style={styles.detailLabel}>Area</Text>
                <Text style={styles.detailValue}>{TRANSPORT.area}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <MaterialIcons name="directions-bus" size={18} color={Colors.textMuted} />
              <View>
                <Text style={styles.detailLabel}>Bus No.</Text>
                <Text style={styles.detailValue}>{TRANSPORT.busNo}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <MaterialIcons name="access-time" size={18} color={Colors.textMuted} />
              <View>
                <Text style={styles.detailLabel}>Pickup</Text>
                <Text style={styles.detailValue}>{TRANSPORT.pickupTime}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <MaterialIcons name="access-time" size={18} color={Colors.textMuted} />
              <View>
                <Text style={styles.detailLabel}>Drop</Text>
                <Text style={styles.detailValue}>{TRANSPORT.dropTime}</Text>
              </View>
            </View>
          </View>

          <View style={[styles.pickupBox]}>
            <MaterialIcons name="place" size={16} color={Colors.primary} />
            <View>
              <Text style={styles.pickupLabel}>Pickup Point</Text>
              <Text style={styles.pickupValue}>{TRANSPORT.pickupPoint}</Text>
            </View>
          </View>
        </View>

        {/* Staff Cards */}
        <View style={styles.staffRow}>
          <TouchableOpacity
            style={styles.staffCard}
            onPress={() => Alert.alert('Call Driver', `${TRANSPORT.driver.name}\n${TRANSPORT.driver.phone}`)}>
            <View style={[styles.staffIcon, { backgroundColor: Colors.primary + '22' }]}>
              <MaterialIcons name="person" size={24} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.staffRole}>Driver</Text>
              <Text style={styles.staffName}>{TRANSPORT.driver.name}</Text>
            </View>
            <MaterialIcons name="call" size={20} color={Colors.green} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.staffCard}
            onPress={() => Alert.alert('Call Conductor', `${TRANSPORT.conductor.name}\n${TRANSPORT.conductor.phone}`)}>
            <View style={[styles.staffIcon, { backgroundColor: Colors.teal + '22' }]}>
              <MaterialIcons name="badge" size={24} color={Colors.teal} />
            </View>
            <View>
              <Text style={styles.staffRole}>Conductor</Text>
              <Text style={styles.staffName}>{TRANSPORT.conductor.name}</Text>
            </View>
            <MaterialIcons name="call" size={20} color={Colors.green} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        </View>

        {/* All Routes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Bus Routes ({TRANSPORT.routes.length} of 14)</Text>
          {TRANSPORT.routes.map((route) => (
            <View
              key={route.no}
              style={[styles.routeCard, route.no === 3 && { borderColor: Colors.teal, borderWidth: 1.5 }]}>
              <View style={[styles.routeNoCircle, route.no === 3 ? { backgroundColor: Colors.teal } : { backgroundColor: Colors.bgCardLight }]}>
                <Text style={[styles.routeNoText, route.no === 3 && { color: Colors.white }]}>{route.no}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.routeArea}>{route.area}</Text>
                <Text style={styles.routeBusNo}>{route.busNo}</Text>
              </View>
              <View style={styles.routeStudentsBadge}>
                <MaterialIcons name="group" size={14} color={Colors.textMuted} />
                <Text style={styles.routeStudentsText}>{route.students}</Text>
              </View>
              {route.no === 3 && (
                <View style={[styles.myRouteBadge, { backgroundColor: Colors.teal + '22' }]}>
                  <Text style={[styles.myRouteText, { color: Colors.teal }]}>My Route</Text>
                </View>
              )}
            </View>
          ))}
          <Text style={styles.moreRoutes}>+ 9 more routes · Total 14 buses serving ~400 students</Text>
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
  headerTitle: { ...Typography.h4, color: Colors.text, flex: 1 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: Radius.round, paddingHorizontal: 10, paddingVertical: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { ...Typography.tiny, fontWeight: '700' },

  passCard: {
    backgroundColor: Colors.bgCardAlt, marginHorizontal: Spacing.md, marginTop: Spacing.md,
    borderRadius: Radius.xl, padding: 20, borderWidth: 1, borderColor: Colors.teal + '44', ...Shadow.card,
  },
  passHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  passTitle: { ...Typography.h4, color: Colors.text },
  passNo: { ...Typography.caption, color: Colors.textMuted },
  routeBadge: { marginLeft: 'auto', borderRadius: Radius.round, paddingHorizontal: 14, paddingVertical: 6 },
  routeNo: { ...Typography.bodySemi, fontWeight: '700' },
  divider: { height: 1, backgroundColor: Colors.border, marginBottom: 16 },
  detailGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginBottom: 14 },
  detailItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, width: '45%' },
  detailLabel: { ...Typography.tiny, color: Colors.textMuted },
  detailValue: { ...Typography.captionMd, color: Colors.text },
  pickupBox: { flexDirection: 'row', gap: 8, backgroundColor: Colors.bgCardLight, borderRadius: Radius.md, padding: 12, alignItems: 'flex-start' },
  pickupLabel: { ...Typography.tiny, color: Colors.textMuted },
  pickupValue: { ...Typography.caption, color: Colors.text },

  staffRow: { paddingHorizontal: Spacing.md, marginTop: Spacing.md, gap: 10 },
  staffCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.lg, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderColor: Colors.border, ...Shadow.card, marginBottom: 2,
  },
  staffIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  staffRole: { ...Typography.tiny, color: Colors.textMuted },
  staffName: { ...Typography.bodyMd, color: Colors.text, fontWeight: '600' },

  section: { paddingHorizontal: Spacing.md, marginTop: Spacing.lg },
  sectionTitle: { ...Typography.h4, color: Colors.text, marginBottom: 12 },

  routeCard: {
    backgroundColor: Colors.bgCard, borderRadius: Radius.md, padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  routeNoCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  routeNoText: { ...Typography.bodySemi, color: Colors.textMuted, fontWeight: '700' },
  routeArea: { ...Typography.bodySemi, color: Colors.text },
  routeBusNo: { ...Typography.caption, color: Colors.textMuted },
  routeStudentsBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.bgCardLight, borderRadius: Radius.round, paddingHorizontal: 8, paddingVertical: 4 },
  routeStudentsText: { ...Typography.tiny, color: Colors.textMuted },
  myRouteBadge: { borderRadius: Radius.round, paddingHorizontal: 8, paddingVertical: 3 },
  myRouteText: { ...Typography.tiny, fontWeight: '700' },
  moreRoutes: { ...Typography.caption, color: Colors.textDim, textAlign: 'center', marginTop: 8 },
});