import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { 
  Users, 
  BookOpen, 
  Settings, 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Database,
  UserCheck,
  UserX,
  Activity,
  Bell,
  FileText
} from 'lucide-react-native';

interface AdminDashboardProps {
  user: any;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const adminStats = {
    totalUsers: 1247,
    activeStudents: 892,
    activeMentors: 45,
    totalCourses: 24,
    pendingApprovals: 8,
    systemHealth: 98.5,
    monthlyRevenue: 15750000, // in CFA
    newSignups: 67
  };

  const pendingApprovals = [
    { id: 1, type: 'Mentor Application', name: 'Dr. Jane Smith', department: 'Computer Science' },
    { id: 2, type: 'Course Content', name: 'Advanced React Patterns', mentor: 'John Doe' },
    { id: 3, type: 'Student Verification', name: 'Mary Johnson', status: 'Document Review' },
  ];

  const systemAlerts = [
    { id: 1, type: 'warning', message: 'High server load detected', time: '5 min ago' },
    { id: 2, type: 'info', message: 'Scheduled maintenance tonight', time: '2 hours ago' },
    { id: 3, type: 'success', message: 'Backup completed successfully', time: '1 day ago' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* System Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System Overview</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Users size={24} color="#2563EB" />
            <Text style={styles.statNumber}>{adminStats.totalUsers}</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </View>
          <View style={styles.statCard}>
            <BookOpen size={24} color="#10B981" />
            <Text style={styles.statNumber}>{adminStats.totalCourses}</Text>
            <Text style={styles.statLabel}>Active Courses</Text>
          </View>
          <View style={styles.statCard}>
            <TrendingUp size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{adminStats.systemHealth}%</Text>
            <Text style={styles.statLabel}>System Health</Text>
          </View>
        </View>
      </View>

      {/* Admin Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Administrative Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.adminActionButton}>
            <UserCheck size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>User Management</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.adminActionButton}>
            <BookOpen size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>Course Management</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.adminActionButton}>
            <Shield size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>Security Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.adminActionButton}>
            <Database size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>Database Admin</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.adminActionButton}>
            <Activity size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.adminActionButton}>
            <FileText size={20} color="#FFFFFF" />
            <Text style={styles.adminActionText}>Reports</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Pending Approvals */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pending Approvals</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{adminStats.pendingApprovals}</Text>
          </View>
        </View>
        {pendingApprovals.map((approval) => (
          <View key={approval.id} style={styles.approvalItem}>
            <View style={styles.approvalInfo}>
              <Text style={styles.approvalType}>{approval.type}</Text>
              <Text style={styles.approvalName}>{approval.name}</Text>
              <Text style={styles.approvalDetails}>
                {approval.department || approval.mentor || approval.status}
              </Text>
            </View>
            <View style={styles.approvalActions}>
              <TouchableOpacity style={styles.approveButton}>
                <Text style={styles.approveButtonText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.rejectButton}>
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {/* System Alerts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>System Alerts</Text>
        {systemAlerts.map((alert) => (
          <View key={alert.id} style={styles.alertItem}>
            <View style={styles.alertIcon}>
              {alert.type === 'warning' && <AlertTriangle size={16} color="#F59E0B" />}
              {alert.type === 'info' && <Bell size={16} color="#2563EB" />}
              {alert.type === 'success' && <UserCheck size={16} color="#10B981" />}
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Key Metrics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Key Metrics</Text>
        <View style={styles.metricsList}>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Active Students</Text>
            <Text style={styles.metricValue}>{adminStats.activeStudents}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Active Mentors</Text>
            <Text style={styles.metricValue}>{adminStats.activeMentors}</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>Monthly Revenue</Text>
            <Text style={styles.metricValue}>{adminStats.monthlyRevenue.toLocaleString()} CFA</Text>
          </View>
          <View style={styles.metricItem}>
            <Text style={styles.metricLabel}>New Signups (This Month)</Text>
            <Text style={styles.metricValue}>{adminStats.newSignups}</Text>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  badge: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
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
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  adminActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7C3AED',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
    width: '48%',
    justifyContent: 'center',
  },
  adminActionText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  approvalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  approvalInfo: {
    flex: 1,
  },
  approvalType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
  approvalName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginTop: 2,
  },
  approvalDetails: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  approvalActions: {
    flexDirection: 'row',
    gap: 8,
  },
  approveButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  approveButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  rejectButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  rejectButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  alertIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  alertContent: {
    flex: 1,
  },
  alertMessage: {
    fontSize: 14,
    color: '#374151',
  },
  alertTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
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
