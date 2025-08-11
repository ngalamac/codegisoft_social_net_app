// src/components/admin/AdminActionGrid.tsx
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { UserCheck, UserX, BookOpen,Database,Shield, Activity, FileText } from 'lucide-react-native';

interface AdminActionGridProps {
  onOpenUserList: () => void;
  onOpenCreateUser: () => void;
  onOpenCourseList: () => void;
  onOpenCreateCourse: () => void;
  styles: { [key: string]: any };
}

const AdminActionGrid: React.FC<AdminActionGridProps> = ({ 
  onOpenUserList, 
  onOpenCreateUser,
  onOpenCourseList,
  onOpenCreateCourse,
  styles 
}) => {
  return (
    <View style={styles.actionGrid}>
      {/* User Management */}
      <TouchableOpacity style={styles.adminActionButton} onPress={onOpenUserList}>
        <UserCheck size={20} color="#FFFFFF" />
        <Text style={styles.adminActionText}>User Management</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.adminActionButton} onPress={onOpenCreateUser}>
        <UserX size={20} color="#FFFFFF" />
        <Text style={styles.adminActionText}>Create User</Text>
      </TouchableOpacity>
      
      {/* Course Management */}
      <TouchableOpacity style={styles.adminActionButton} onPress={onOpenCourseList}>
        <BookOpen size={20} color="#FFFFFF" />
        <Text style={styles.adminActionText}>Course List</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.adminActionButton} onPress={onOpenCreateCourse}>
        <BookOpen size={20} color="#FFFFFF" />
        <Text style={styles.adminActionText}>Create Course</Text>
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
  );
};

export default AdminActionGrid;

 

