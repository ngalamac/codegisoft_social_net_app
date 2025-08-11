import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Search, Heart, MessageCircle, Share2, Award, Users, Briefcase } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

// interface MockPost {
//   id: Number,
//   user:String,
//   role:String,
//   avatar:String,
//   time:String,
//   content:String,
//   likes:Number,
//   comments:Number,
//   type:String
// }
const mockPosts = [
  {
    id: 1,
    user: 'Sarah Chen',
    role: 'Full Stack Developer',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '2h ago',
    content: 'Just completed my React Native certification at CODEGISOFT Academy! 🎉 Excited to start building mobile apps.',
    likes: 24,
    comments: 8,
    shares:30,
    type: 'achievement'
  },
  {
    id: 2,
    user: 'Mike Rodriguez',
    role: 'Mentor - Mobile Development',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '4h ago',
    content: 'Looking for talented React Native developers to join our startup. Great opportunity for fresh graduates from CODEGISOFT Academy!',
    likes: 18,
    comments: 12,
    shares:30,
    type: 'opportunity'
  },
  {
    id: 3,
    user: 'Alex Johnson',
    role: 'UI/UX Designer',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '6h ago',
    content: 'Just launched my portfolio website built with the skills I learned at CODEGISOFT Academy. Check it out and let me know what you think!',
    likes: 31,
    comments: 15,
    shares:30,
    type: 'project'
  }
];

export default function HomeScreen() {
  const { user } = useAuth();

  const getWelcomeMessage = () => {
    if (!user) return 'Welcome back!';
    
    switch (user.role) {
      case 'student':
        return `Welcome back, ${user.name.split(' ')[0]}! 🎓`;
      case 'mentor':
        return `Good day, ${user.name.split(' ')[0]}! 👨‍🏫`;
      case 'admin':
        return `Hello ${user.name.split(' ')[0]} 🔧`;
      default:
        return 'Welcome back!';
    }
  };

  const getRoleSpecificStats = () => {
    if (!user) return [
      { icon: Users, number: 248, label: 'Connections', color: '#2563EB' },
      { icon: Award, number: 12, label: 'Certificates', color: '#10B981' },
      { icon: Briefcase, number: 5, label: 'Projects', color: '#F59E0B' }
    ];

    switch (user.role) {
      case 'student':
        return [
          { icon: Award, number: 12, label: 'Certificates', color: '#10B981' },
          { icon: Users, number: 148, label: 'Connections', color: '#2563EB' },
          { icon: Briefcase, number: 3, label: 'Projects', color: '#F59E0B' }
        ];
      case 'mentor':
        return [
          { icon: Users, number: 24, label: 'Students', color: '#2563EB' },
          { icon: Award, number: 8, label: 'Courses Teaching', color: '#10B981' },
          { icon: Briefcase, number: 15, label: 'Sessions/Week', color: '#F59E0B' }
        ];
      case 'admin':
        return [
          { icon: Users, number: 1247, label: 'Total Users', color: '#2563EB' },
          { icon: Award, number: 24, label: 'Active Courses', color: '#10B981' },
          { icon: Briefcase, number: 8, label: 'Pending Approvals', color: '#EF4444' }
        ];
      default:
        return [];
    }
  };

  const stats = getRoleSpecificStats();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>{getWelcomeMessage()}</Text>
          <Text style={styles.academyName}>CODEGISOFT Academy</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Search size={24} color="#294274" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={24} color="#264581" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats Cards */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <stat.icon size={24} color={stat.color} />
            <Text style={styles.statNumber}>{stat.number}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Feed */}
      <ScrollView style={styles.feed} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>
          {
            user?.role == 'admin' && 'Recent Activity Admin'
          }
          {
            user?.role == 'mentor' && 'Recent Activity Mentor'
          }

            {
            user?.role == 'student' && 'Recent Activity Student'
          }
          </Text>
        
        {mockPosts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <Image source={{ uri: post.avatar }} style={styles.avatar} />
              <View style={styles.postInfo}>
                <Text style={styles.userName}>{post.user}</Text>
                <Text style={styles.userRole}>{post.role}</Text>
                <Text style={styles.postTime}>{post.time}</Text>
              </View>
              {post.type === 'achievement' && (
                <View style={styles.achievementBadge}>
                  <Award size={16} color="#10B981" />
                </View>
              )}
            </View>
            
            <Text style={styles.postContent}>{post.content}</Text>
            
            <View style={styles.postActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Heart size={20} color="#6B7280" />
                <Text style={styles.actionText}>{post.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <MessageCircle size={20} color="#6B7280" />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Share2 size={20} color="#6B7280" />
                 <Text style={styles.actionText}>{post.shares}</Text>
              </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#c5a3a3',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  welcomeText: {
    fontSize: 16,
    color: '#6B7280',
  },
  academyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    padding: 8,
  },
  statsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginRight: 12,
    height: 200,
    alignItems: 'center',
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  feed: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  postCard: {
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
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  postInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  userRole: {
    fontSize: 14,
    color: '#6B7280',
  },
  postTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  achievementBadge: {
    backgroundColor: '#ECFDF5',
    padding: 8,
    borderRadius: 20,
  },
  postContent: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginBottom: 16,
  },
  postActions: {
    flexDirection: 'row',
    gap: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#6B7280',
  },
});