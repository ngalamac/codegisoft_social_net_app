import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, UserPlus, MessageCircle, Award, Users, Shield, UserCheck, UserX } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const mockUsers = [
  {
    id: 1,
    name: 'Emma Watson',
    role: 'Senior Frontend Developer',
    company: 'Tech Innovators Inc.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['React', 'TypeScript', 'Node.js'],
    connections: 342,
    type: 'mentor'
  },
  {
    id: 2,
    name: 'David Kim',
    role: 'Mobile App Developer',
    company: 'StartupTech',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['React Native', 'Flutter', 'iOS'],
    connections: 189,
    type: 'student'
  },
  {
    id: 3,
    name: 'Lisa Chen',
    role: 'UX Designer',
    company: 'Design Studio Pro',
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['Figma', 'Adobe XD', 'Prototyping'],
    connections: 256,
    type: 'mentor'
  },
  {
    id: 4,
    name: 'John Martinez',
    role: 'Full Stack Developer',
    company: 'Web Solutions LLC',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    skills: ['Python', 'Django', 'PostgreSQL'],
    connections: 167,
    type: 'student'
  }
];

export default function NetworkScreen() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const getHeaderContent = () => {
    switch (user?.role) {
      case 'admin':
        return {
          title: 'User Management',
          subtitle: 'Manage students, mentors, and system users'
        };
      case 'mentor':
        return {
          title: 'My Students & Network',
          subtitle: 'Connect with students and other mentors'
        };
      case 'student':
        return {
          title: 'Academy Network',
          subtitle: 'Connect with mentors and fellow students'
        };
      default:
        return {
          title: 'Network',
          subtitle: 'Connect with peers and mentors'
        };
    }
  };

  const headerContent = getHeaderContent();

  const filteredUsers = mockUsers.filter(mockUser => 
    (activeTab === 'all' || mockUser.type === activeTab) &&
    mockUser.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{headerContent.title}</Text>
        <Text style={styles.headerSubtitle}>{headerContent.subtitle}</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search members..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'student' && styles.activeTab]}
          onPress={() => setActiveTab('student')}
        >
          <Text style={[styles.tabText, activeTab === 'student' && styles.activeTabText]}>Students</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'mentor' && styles.activeTab]}
          onPress={() => setActiveTab('mentor')}
        >
          <Text style={[styles.tabText, activeTab === 'mentor' && styles.activeTabText]}>Mentors</Text>
        </TouchableOpacity>
      </View>

      {/* Members List */}
      <ScrollView style={styles.membersList} showsVerticalScrollIndicator={false}>
        {filteredUsers.map((user) => (
          <View key={user.id} style={styles.memberCard}>
            <View style={styles.memberHeader}>
              <Image source={{ uri: user.avatar }} style={styles.memberAvatar} />
              <View style={styles.memberInfo}>
                <View style={styles.memberNameRow}>
                  <Text style={styles.memberName}>{user.name}</Text>
                  {user.type === 'mentor' && (
                    <View style={styles.mentorBadge}>
                      <Award size={12} color="#10B981" />
                    </View>
                  )}
                </View>
                <Text style={styles.memberRole}>{user.role}</Text>
                <Text style={styles.memberCompany}>{user.company}</Text>
                <View style={styles.connectionsRow}>
                  <Users size={14} color="#6B7280" />
                  <Text style={styles.connectionsText}>{user.connections} connections</Text>
                </View>
              </View>
            </View>

            <View style={styles.skillsContainer}>
              {user.skills.map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>

            <View style={styles.memberActions}>
              {user?.role === 'admin' ? (
                <>
                  <TouchableOpacity style={styles.adminButton}>
                    <UserCheck size={16} color="#FFFFFF" />
                    <Text style={styles.adminButtonText}>Manage</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.suspendButton}>
                    <UserX size={16} color="#FFFFFF" />
                    <Text style={styles.suspendButtonText}>Suspend</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity style={styles.connectButton}>
                    <UserPlus size={16} color="#FFFFFF" />
                    <Text style={styles.connectButtonText}>Connect</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.messageButton}>
                    <MessageCircle size={16} color="#2563EB" />
                    <Text style={styles.messageButtonText}>Message</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        ))}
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
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  activeTab: {
    backgroundColor: '#2563EB',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  membersList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  memberHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  memberAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  memberInfo: {
    flex: 1,
    marginLeft: 12,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  memberName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  mentorBadge: {
    backgroundColor: '#ECFDF5',
    padding: 4,
    borderRadius: 12,
  },
  memberRole: {
    fontSize: 16,
    color: '#374151',
    marginTop: 2,
  },
  memberCompany: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  connectionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  connectionsText: {
    fontSize: 12,
    color: '#6B7280',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  skillTag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  skillText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
  },
  memberActions: {
    flexDirection: 'row',
    gap: 12,
  },
  connectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  connectButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  messageButtonText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 14,
  },
  adminButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C3AED',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  adminButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  suspendButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  suspendButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});