import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Users, BookOpen, MessageCircle, Calendar, Award, TrendingUp, AlertCircle } from 'lucide-react-native';

interface MentorDashboardProps {
  user: any;
}

export default function MentorDashboard({ user }: MentorDashboardProps) {
  const mentorStats = {
    studentsCount: 24,
    coursesTeaching: user.courses?.length || 0,
    sessionsThisWeek: 12,
    averageRating: 4.8,
    totalHoursTaught: 320,
    pendingReviews: 5
  };

  const upcomingSessions = [
    { id: 1, student: 'Alex Johnson', course: 'React Native', time: '10:00 AM', date: 'Today' },
    { id: 2, student: 'Sarah Chen', course: 'Full Stack', time: '2:00 PM', date: 'Today' },
    { id: 3, student: 'Mike Rodriguez', course: 'UI/UX', time: '9:00 AM', date: 'Tomorrow' },
  ];

  const pendingTasks = [
    { id: 1, task: 'Review React Native assignments', count: 8, priority: 'high' },
    { id: 2, task: 'Grade JavaScript quizzes', count: 12, priority: 'medium' },
    { id: 3, task: 'Update course materials', count: 3, priority: 'low' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Mentor Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Teaching Overview</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Users size={24} color="#2563EB" />
            <Text style={styles.statNumber}>{mentorStats.studentsCount}</Text>
            <Text style={styles.statLabel}>Active Students</Text>
          </View>
          <View style={styles.statCard}>
            <BookOpen size={24} color="#10B981" />
            <Text style={styles.statNumber}>{mentorStats.coursesTeaching}</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statCard}>
            <TrendingUp size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{mentorStats.averageRating}</Text>
            <Text style={styles.statLabel}>Avg Rating</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mentor Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Users size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>View Students</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <BookOpen size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Manage Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Messages</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Calendar size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Schedule Session</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pending Tasks */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pending Tasks</Text>
        {pendingTasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <View style={styles.taskInfo}>
              <Text style={styles.taskTitle}>{task.task}</Text>
              <Text style={styles.taskCount}>{task.count} items</Text>
            </View>
            <View style={[
              styles.priorityBadge,
              task.priority === 'high' && styles.highPriority,
              task.priority === 'medium' && styles.mediumPriority,
              task.priority === 'low' && styles.lowPriority,
            ]}>
              <Text style={styles.priorityText}>{task.priority}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Upcoming Sessions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Sessions</Text>
        {upcomingSessions.map((session) => (
          <View key={session.id} style={styles.sessionItem}>
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionStudent}>{session.student}</Text>
              <Text style={styles.sessionCourse}>{session.course}</Text>
              <Text style={styles.sessionTime}>{session.time} • {session.date}</Text>
            </View>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinButtonText}>Join</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Performance Metrics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>This Week's Performance</Text>
        <View style={styles.metricsList}>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Sessions Conducted</Text>
            <Text style={styles.metricValue}>{mentorStats.sessionsThisWeek}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Total Teaching Hours</Text>
            <Text style={styles.metricValue}>{mentorStats.totalHoursTaught}h</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Student Satisfaction</Text>
            <Text style={styles.metricValue}>{mentorStats.averageRating}/5.0</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    gap: 6,
    flex: 1,
    minWidth: '45%',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  taskCount: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  highPriority: {
    backgroundColor: '#EF4444',
  },
  mediumPriority: {
    backgroundColor: '#F59E0B',
  },
  lowPriority: {
    backgroundColor: '#10B981',
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  sessionInfo: {
    flex: 1,
  },
  sessionStudent: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  sessionCourse: {
    fontSize: 14,
    color: '#2563EB',
    marginTop: 2,
  },
  sessionTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  joinButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  metricsList: {
    gap: 12,
  },
  metricItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 16,
    color: '#374151',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});
