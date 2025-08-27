import React, { useState } from 'react';
import AdminActionGrid from './AdminActionGrid';
import UserListModal from './UserListModal';
import EditUserModal from './EditUserModal';
import CreateUserModal from './CreateUserModal';
import CourseListModal from './CourseListModal';
import EditCourseModal from './EditCourseModal';
import axios from 'axios';
import { IPADDRESS } from './ipConfig';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, TextInput, Alert } from 'react-native';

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
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUserListModal, setShowUserListModal] = useState(false);
  const [showCourseListModal, setShowCourseListModal] = useState(false);
  const [showCreateCourseModal, setShowCreateCourseModal] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [editUser, setEditUser] = useState<any | null>(null);
  const [editCourse, setEditCourse] = useState<any | null>(null);
  const [editUserModal, setEditUserModal] = useState(false);
  const [editUserData, setEditUserData] = useState<any | null>(null);
  const [editCourseModal, setEditCourseModal] = useState(false);
  const [editCourseData, setEditCourseData] = useState<any | null>(null);
  const [newCourseData, setNewCourseData] = useState<any | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  // Fetch users from backend
  const fetchUsers = async () => {
    setLoadingUsers(true);
    setActionMessage(null);
    try {
      const response = await axios.get(`http://${IPADDRESS}/users`); // GET /users
      const data = response.data;
      if (Array.isArray(data)) {
        setUsers(data);
      } else if (Array.isArray(data.users)) {
        setUsers(data.users);
      } else {
        setUsers([]);
      }
    } catch (error) {
      setUsers([]);
      setActionMessage('Failed to load users.');
    }
    setLoadingUsers(false);
  };


  const fetchCourses = async () => {
    setLoadingCourses(true);
    setActionMessage(null);
    try {
      const response = await axios.get(`http://${IPADDRESS}/courses`); // GET /courses
      const data = response.data;
      if (Array.isArray(data)) {
        setCourses(data);
      } else if (Array.isArray(data.courses)) {
        setCourses(data.courses);
      } else {
        setCourses([]);
      }
    } catch (error) {
      setCourses([]);
      setActionMessage('Failed to load Courses.');
    }
    setLoadingCourses(false);
  };

  // Open user list modal and fetch users
  const handleOpenUserList = () => {
    setShowUserListModal(true);
    fetchUsers();
  };

  // Open course list modal and fetch courses
  const handleOpenCourseList = () => {
    setShowCourseListModal(true);
    fetchCourses();
  };

  // Open create course modal
  const handleOpenCreateCourse = () => {
    setNewCourseData({
      title: '',
      instructors: [],
      duration: '',
      level: 'Beginner',
      price: 0,
      rating: 0,
      students: [],
      description: '',
      image: '',
      topics: [],
      startDate: '',
      endDate: '',
    });
    setShowCreateCourseModal(true);
  };

  // Delete user
  const handleDeleteUser = async (id: string) => {
    setActionMessage(null);
    setActionLoading(true);
    Alert.alert('Confirm', 'Delete this user?', [
      { text: 'Cancel', style: 'cancel', onPress: () => setActionLoading(false) },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          const response = await axios.delete(`http://${IPADDRESS}/users/${id}`); // DELETE /users/:_id
          const data = response.data;
          if (data.success) {
            setActionMessage('User deleted successfully.');
            fetchUsers();
          } else {
            setActionMessage(data.message || 'Delete failed.');
          }
        } catch (error) {
          setActionMessage('Network error.');
        }
        setActionLoading(false);
      }},
    ]);
  };

  // Delete course
  const handleDeleteCourse = async (id: string) => {
    setActionMessage(null);
    setActionLoading(true);
    Alert.alert('Confirm', 'Delete this course?', [
      { text: 'Cancel', style: 'cancel', onPress: () => setActionLoading(false) },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          const response = await axios.delete(`http://${IPADDRESS}/courses/${id}`); // DELETE /courses/:_id
          const data = response.data;
          if (data.success) {
            setActionMessage('Course deleted successfully.');
            fetchCourses();
          } else {
            setActionMessage(data.message || 'Delete failed.');
          }
        } catch (error) {
          setActionMessage('Network error.');
        }
        setActionLoading(false);
      }},
    ]);
  };

  // Edit user
  const handleEditUser = (user: any) => {
    setEditUser(user);
    setEditUserData({ ...user });
    setEditUserModal(true);
  };

  // Edit course
  const handleEditCourse = (course: any) => {
    setEditCourse(course);
    setEditCourseData({ ...course });
    setEditCourseModal(true);
  };

  // Save edited user
  const handleSaveEditUser = async () => {
    if (!editUserData) return;
    setActionLoading(true);
    setActionMessage(null);
    try {
      const response = await axios.put(`http://${IPADDRESS}/users/${editUserData._id || editUserData.id}`, editUserData); // PUT /users/:_id
      const data = response.data;
      if (data.success) {
        setActionMessage('User updated successfully.');
        setEditUserModal(false);
        fetchUsers();
      } else {
        setActionMessage(data.message || 'Update failed.');
      }
    } catch (error) {
      setActionMessage('Network error.');
    }
    setActionLoading(false);
  };

  
  // Save edited course
  const handleSaveEditCourse = async () => {
    if (!editCourseData) return;
    setActionLoading(true);
    setActionMessage(null);
    try {
      const response = await axios.put(`http://${IPADDRESS}/courses/${editCourseData._id || editCourseData.id}`, editCourseData); // PUT /courses/:_id
      const data = response.data;
      if (data.success) {
        setActionMessage('Course updated successfully.');
        setEditCourseModal(false);
        fetchCourses();
      } else {
        setActionMessage(data.message || 'Update failed.');
      }
    } catch (error) {
      setActionMessage('Network error.');
    }
    setActionLoading(false);
  };

  // Create course
  const handleCreateCourse = async () => {
    if (!newCourseData) return;
    setActionLoading(true);
    setActionMessage(null);
    try {
      const response = await axios.post(`http://${IPADDRESS}/courses`, newCourseData); // POST /courses
      const data = response.data;
      if (data.success) {
        setActionMessage('Course created successfully.');
        setShowCreateCourseModal(false);
        setNewCourseData(null);
        fetchCourses();
      } else {
        setActionMessage(data.message || 'Failed to create course.');
      }
    } catch (error) {
      setActionMessage('Network error.');
    }
    setActionLoading(false);
  };


  const [newUser, setNewUser] = useState({
    email: '',
    password: '',
    name: '',
    role: 'student',
    avatar: '',
    phone: '',
    department: '',
    status: 'active',
  });

const [newCourse, setNewCourse] = useState({
    tittle: '',
    instructors: '',
    level: 'Biginner',
    price: 0,
    rating: 0,
    students: '',
    description: '',
    status: 'active',
  });

  const [isCreating, setIsCreating] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleCreateUser = async () => {
    setIsCreating(true);
    setActionMessage(null);
    // Check for duplicate email before sending request
    const emailExists = users.some(u => u.email?.toLowerCase() === newUser.email.trim().toLowerCase());
    if (emailExists) {
      setActionMessage('This email is already registered. Please use a different email.');
      Alert.alert('Error', 'This email is already registered. Please use a different email.');
      setIsCreating(false);
      return;
    }
    try {
      const response = await axios.post(`http://${IPADDRESS}/users/register`, newUser); // POST /users/register
      const data = response.data;
      if (data.success) {
        setActionMessage('User created successfully and saved in the database.');
        setShowCreateModal(false);
        setNewUser({
          email: '', password: '', name: '', role: 'student', avatar: '', phone: '', department: '', status: 'active'
        });
        fetchUsers();
        // Show popup message
        Alert.alert('Success', 'User created successfully and saved in the database.');
      } else {
        setActionMessage(data.message || 'Failed to create user.');
        Alert.alert('Error', data.message || 'Failed to create user.');
      }
    } catch (error) {
      setActionMessage('Network error.');
      Alert.alert('Error', 'Network error.');
    }
    setIsCreating(false);
  };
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
        <AdminActionGrid
          onOpenUserList={handleOpenUserList}
          onOpenCreateUser={() => setShowCreateModal(true)}
          onOpenCourseList={handleOpenCourseList}
          onOpenCreateCourse={handleOpenCreateCourse}
          styles={styles}
        />
        <UserListModal
          visible={showUserListModal}
          loading={loadingUsers}
          users={users}
          actionMessage={actionMessage}
          onClose={() => setShowUserListModal(false)}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          actionLoading={actionLoading}
          styles={styles}
        />
        <EditUserModal
          visible={editUserModal}
          editUserData={editUserData}
          actionLoading={actionLoading}
          actionMessage={actionMessage}
          onSave={handleSaveEditUser}
          onCancel={() => setEditUserModal(false)}
          onChange={setEditUserData}
          styles={styles}
        />
        <CreateUserModal
          visible={showCreateModal}
          newUser={newUser}
          showPassword={showPassword}
          isCreating={isCreating}
          actionMessage={actionMessage}
          onChange={user => setNewUser({ ...user, status: user.status || 'active' })}
          onTogglePassword={() => setShowPassword(!showPassword)}
          onCreate={handleCreateUser}
          onCancel={() => setShowCreateModal(false)}
          styles={styles}
        />
        {/* Course CRUD Modals */}
        <CourseListModal
          visible={showCourseListModal}
          loading={loadingCourses}
          courses={courses}
          actionMessage={actionMessage}
          onClose={() => setShowCourseListModal(false)}
          onEdit={handleEditCourse}
          onDelete={handleDeleteCourse}
        />
        <EditCourseModal
          visible={editCourseModal}
          courseData={editCourseData}
          actionLoading={actionLoading}
          actionMessage={actionMessage}
          onSave={handleSaveEditCourse}
          onCancel={() => setEditCourseModal(false)}
          onChange={setEditCourseData}
          users={users}
        />
        <EditCourseModal
          visible={showCreateCourseModal}
          courseData={newCourseData}
          actionLoading={actionLoading}
          actionMessage={actionMessage}
          onSave={handleCreateCourse}
          onCancel={() => setShowCreateCourseModal(false)}
          onChange={setNewCourseData}
          users={users}
        />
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
    {/* ...existing code for other sections... */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  passwordInputWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  passwordInput: {
    paddingRight: 40, // space for the icon
  },
  eyeIconAbsolute: {
    position: 'absolute',
    right: 12,
    top: 12,
    padding: 4,
  },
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
    justifyContent: 'space-between',
    marginHorizontal: -4,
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
    margin: 4,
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
  userItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  userEmail: {
    fontSize: 14,
    color: '#374151',
  },
  userRole: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
  },
  userEditBtn: {
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  userEditText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  userDeleteBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 8,
  },
  userDeleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100%',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    width: '90%',
    elevation: 4,
    alignSelf: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
  },
  roleSelectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  roleSelectBtn: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  roleSelectBtnActive: {
    backgroundColor: '#2563EB',
  },
  roleSelectText: {
    color: '#374151',
    fontWeight: '600',
  },
  roleSelectTextActive: {
    color: '#fff',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  modalBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  modalBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelBtn: {
    backgroundColor: '#EF4444',
  },
});
