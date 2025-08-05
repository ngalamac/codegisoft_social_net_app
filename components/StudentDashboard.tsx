import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BookOpen, Award, Users, Calendar, MessageCircle, Star } from 'lucide-react-native';

interface StudentDashboardProps {
  user: any;
}

export default function StudentDashboard({ user }: StudentDashboardProps) {
  const studentStats = {
    coursesEnrolled: user.courses?.length || 0,
    coursesCompleted: 8,
    certificatesEarned: 5,
    studyHours: 240,
    currentGPA: 3.8,
    upcomingAssignments: 3
  };

  return (
    <View style={styles.container}>
      {/* Student Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Learning Progress</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <BookOpen size={24} color="#2563EB" />
            <Text style={styles.statNumber}>{studentStats.coursesEnrolled}</Text>
            <Text style={styles.statLabel}>Active Courses</Text>
          </View>
          <View style={styles.statCard}>
            <Award size={24} color="#10B981" />
            <Text style={styles.statNumber}>{studentStats.certificatesEarned}</Text>
            <Text style={styles.statLabel}>Certificates</Text>
          </View>
          <View style={styles.statCard}>
            <Star size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{studentStats.currentGPA}</Text>
            <Text style={styles.statLabel}>Current GPA</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <BookOpen size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Continue Learning</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Calendar size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>View Schedule</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Users size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Study Groups</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Upcoming Assignments */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Assignments</Text>
        <View style={styles.assignmentItem}>
          <View style={styles.assignmentInfo}>
            <Text style={styles.assignmentTitle}>React Native Final Project</Text>
            <Text style={styles.assignmentCourse}>Mobile Development</Text>
            <Text style={styles.assignmentDue}>Due: August 15, 2025</Text>
          </View>
          <View style={styles.priorityBadge}>
            <Text style={styles.priorityText}>High</Text>
          </View>
        </View>
        <View style={styles.assignmentItem}>
          <View style={styles.assignmentInfo}>
            <Text style={styles.assignmentTitle}>Database Design Quiz</Text>
            <Text style={styles.assignmentCourse}>Backend Development</Text>
            <Text style={styles.assignmentDue}>Due: August 12, 2025</Text>
          </View>
          <View style={[styles.priorityBadge, styles.mediumPriority]}>
            <Text style={styles.priorityText}>Medium</Text>
          </View>
        </View>
      </View>

      {/* Recent Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Achievements</Text>
        <View style={styles.achievementsList}>
          <View style={styles.achievementItem}>
            <Award size={20} color="#10B981" />
            <Text style={styles.achievementText}>Completed JavaScript Fundamentals</Text>
            <Text style={styles.achievementDate}>Aug 3</Text>
          </View>
          <View style={styles.achievementItem}>
            <Star size={20} color="#F59E0B" />
            <Text style={styles.achievementText}>Perfect Score on React Quiz</Text>
            <Text style={styles.achievementDate}>Aug 1</Text>
          </View>
        </View>
      </View>
    </View>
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
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  assignmentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  assignmentCourse: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  assignmentDue: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 2,
  },
  priorityBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mediumPriority: {
    backgroundColor: '#F59E0B',
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  achievementsList: {
    gap: 12,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  achievementText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  achievementDate: {
    fontSize: 12,
    color: '#6B7280',
  },
});
