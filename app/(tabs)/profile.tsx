import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Edit3, Award, Users, Briefcase, ExternalLink, Calendar, LogOut } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import StudentDashboard from '@/components/StudentDashboard';
import MentorDashboard from '@/components/MentorDashboard';
import AdminDashboard from '@/components/AdminDashboard';

const mockProfile = {
  name: 'Alex Johnson',
  role: 'Full Stack Developer',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
  coverImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  bio: 'Passionate full-stack developer with 3+ years of experience building web applications. CODEGISOFT Academy graduate specializing in React, Node.js, and cloud technologies.',
  location: 'Douala, Cameroon',
  joinDate: 'January 2023',
  connections: 248,
  courses: 12,
  projects: 8,
  skills: [
    { name: 'React', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'MongoDB', level: 75 },
    { name: 'AWS', level: 70 }
  ],
  achievements: [
    { title: 'Full Stack Certification', date: 'Dec 2023', icon: 'award' },
    { title: 'React Native Specialist', date: 'Nov 2023', icon: 'award' },
    { title: 'Top Performer', date: 'Oct 2023', icon: 'award' }
  ],
  featuredProjects: [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution built with React and Node.js',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: 'github.com/alexj/ecommerce'
    },
    {
      title: 'Task Management App',
      description: 'Mobile-first task management application',
      tech: ['React Native', 'Firebase'],
      link: 'github.com/alexj/taskapp'
    }
  ]
};

export default function ProfileScreen() {
  const { logout, user } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => logout()
        },
      ]
    );
  };

  // Use current user data or fallback to mock data
  const profileData = user ? {
    name: user.name,
    role: user.role,
    avatar: user.avatar || mockProfile.avatar,
    coverImage: mockProfile.coverImage,
    bio: `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} at CODEGISOFT Academy`,
    location: 'Douala, Cameroon',
    email: user.email,
    phone: user.phone,
    joinDate: 'January 2023',
    connections: user.role === 'student' ? 148 : user.role === 'mentor' ? 324 : 567,
    courses: user.courses?.length || (user.role === 'student' ? 5 : user.role === 'mentor' ? 8 : 12),
    projects: user.role === 'student' ? 3 : user.role === 'mentor' ? 15 : 25,
  } : mockProfile;

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'student': return '#2563EB';
      case 'mentor': return '#10B981';
      case 'admin': return '#7C3AED';
      default: return '#2563EB';
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'student': return '🎓 Student';
      case 'mentor': return '👨‍🏫 Mentor';
      case 'admin': return '🔧 Administrator';
      default: return role;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Image source={{ uri: profileData.coverImage }} style={styles.coverImage} />
          <View style={styles.headerContent}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: profileData.avatar }} style={styles.avatar} />
              <TouchableOpacity style={styles.editAvatarButton}>
                <Edit3 size={16} color="#FFFFFF" />
                
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.settingsButton}>
              <Settings size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{profileData.name}</Text>
          <View style={styles.roleContainer}>
            <Text style={[styles.profileRole, { color: getRoleColor(profileData.role) }]}>
              {getRoleBadge(profileData.role)}
            </Text>
          </View>
          <Text style={styles.profileLocation}>{profileData.location}</Text>
          <Text style={styles.profileBio}>{profileData.bio}</Text>
          
          <View style={styles.joinInfo}>
            <Calendar size={16} color="#6B7280" />
            <Text style={styles.joinText}>Joined {profileData.joinDate}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Users size={20} color="#2563EB" />
              <Text style={styles.statNumber}>{profileData.connections}</Text>
              <Text style={styles.statLabel}>Connections</Text>
            </View>
            <View style={styles.statItem}>
              <Award size={20} color="#10B981" />
              <Text style={styles.statNumber}>{profileData.courses}</Text>
              <Text style={styles.statLabel}>Courses</Text>
            </View>
            <View style={styles.statItem}>
              <Briefcase size={20} color="#F59E0B" />
              <Text style={styles.statNumber}>{profileData.projects}</Text>
              <Text style={styles.statLabel}>Projects</Text>
            </View>
          </View>
        </View>

        {/* Role-specific Dashboard */}
        {user?.role === 'student' && <StudentDashboard user={user} />}
        {user?.role === 'mentor' && <MentorDashboard user={user} />}
        {user?.role === 'admin' && <AdminDashboard user={user} />}

        {/* Skills - Only for students and mentors */}
        {user?.role !== 'admin' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {mockProfile.skills.map((skill, index) => (
              <View key={index} style={styles.skillItem}>
                <View style={styles.skillHeader}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillPercentage}>{skill.level}%</Text>
                </View>
                <View style={styles.skillBar}>
                  <View style={[styles.skillProgress, { width: `${skill.level}%` }]} />
                </View>
                
              </View>
            ))}
          </View>
        )}

        {/* Logout Section */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
          {user && (
            <Text style={styles.userInfo}>
              Logged in as {user.name} ({user.role})
            </Text>
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    position: 'relative',
    height: 200,
  },
  coverImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: 20,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    padding: 8,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  settingsButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 12,
    borderRadius: 24,
  },
  profileInfo: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginTop: -10,
    marginHorizontal: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 60,
  },
  profileRole: {
    fontSize: 18,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 4,
  },
  roleContainer: {
    marginTop: 4,
  },
  profileLocation: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  profileBio: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginTop: 16,
  },
  joinInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  },
  joinText: {
    fontSize: 14,
    color: '#6B7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: {
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  skillItem: {
    marginBottom: 16,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  skillPercentage: {
    fontSize: 14,
    color: '#6B7280',
  },
  skillBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  skillProgress: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 4,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  achievementIcon: {
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 24,
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  achievementDate: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  projectCard: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  projectLink: {
    padding: 4,
  },
  projectDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  projectTech: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techTag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  techText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 12,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },
  userInfo: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bottomSpacer: {
    height: 40,
  },
});