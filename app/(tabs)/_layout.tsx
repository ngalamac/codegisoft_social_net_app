import { Tabs } from 'expo-router';
import { Chrome as Home, Users, Briefcase, User, Gift, Settings } from 'lucide-react-native';
import { StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function TabLayout() {
  const { user } = useAuth();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#6B7280',
        tabBarLabelStyle: styles.tabBarLabel,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ size, color }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      
      {/* Network tab - Available for all users */}
      <Tabs.Screen
        name="network"
        options={{
          title: user?.role === 'admin' ? 'Users' : 'Network',
          tabBarIcon: ({ size, color }) => (
            <Users size={size} color={color} />
          ),
        }}
      />
      
      {/* Jobs tab - Only for students and mentors */}
      {user?.role !== 'admin' && (
        <Tabs.Screen
          name="jobs"
          options={{
            title: user?.role === 'mentor' ? 'Opportunities' : 'Jobs',
            tabBarIcon: ({ size, color }) => (
              <Briefcase size={size} color={color} />
            ),
          }}
        />
      )}
      
      {/* Admin tab - Only for admins */}
      {user?.role === 'admin' && (
        <Tabs.Screen
          name="jobs"
          options={{
            title: 'System',
            tabBarIcon: ({ size, color }) => (
              <Settings size={size} color={color} />
            ),
          }}
        />
      )}
      
      {/* Referrals tab - Only for students */}
      {user?.role === 'student' && (
        <Tabs.Screen
          name="referrals"
          options={{
            title: 'Referrals',
            tabBarIcon: ({ size, color }) => (
              <Gift size={size} color={color} />
            ),
          }}
        />
      )}
      
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <User size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: 8,
    paddingTop: 8,
    height: 70,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
});