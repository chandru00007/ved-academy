import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Colors } from '../../constants/theme';

export default function TeacherLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.tabBg,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarActiveTintColor: Colors.green,
        tabBarInactiveTintColor: Colors.tabInactive,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginTop: -2 },
      }}>
      <Tabs.Screen
        name="dashboard"
        options={{ title: 'Home', tabBarIcon: ({ color, size }) => <MaterialIcons name="home" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="mark-attendance"
        options={{ title: 'Attendance', tabBarIcon: ({ color, size }) => <MaterialIcons name="how-to-reg" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="students"
        options={{ title: 'Students', tabBarIcon: ({ color, size }) => <MaterialIcons name="group" size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="homework"
        options={{ title: 'Homework', tabBarIcon: ({ color, size }) => <MaterialIcons name="menu-book" size={size} color={color} /> }}
      />
    </Tabs>
  );
}
