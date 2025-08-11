import React from 'react';
import { Modal, View, Text, ScrollView, TouchableOpacity } from 'react-native';

interface User {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  phone?: string;
  department?: string;
  status?: string;
}

interface UserListModalProps {
  visible: boolean;
  loading: boolean;
  users: User[];
  actionMessage: string | null;
  onClose: () => void;
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  actionLoading: boolean;
  styles: { [key: string]: any };
}

const UserListModal: React.FC<UserListModalProps> = ({ visible, loading, users, actionMessage, onClose, onEdit, onDelete, actionLoading, styles }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { maxHeight: '80%' }]}> 
          <Text style={styles.modalTitle}>User List</Text>
          {loading ? (
            <Text style={{ textAlign: 'center', marginVertical: 12 }}>Loading users...</Text>
          ) : (
            <ScrollView style={{ maxHeight: 350 }}>
              {users.length === 0 ? (
                <Text style={{ textAlign: 'center', marginVertical: 12 }}>No users found.</Text>
              ) : (
                users.map((u) => (
                  <View key={u._id || u.id} style={styles.userItemRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.userName}>{u.name}</Text>
                      <Text style={styles.userEmail}>{u.email}</Text>
                      <Text style={styles.userRole}>{u.role}</Text>
                    </View>
                    <TouchableOpacity style={styles.userEditBtn} onPress={() => onEdit(u)} disabled={actionLoading}>
                      <Text style={styles.userEditText}>{actionLoading ? '...' : 'Edit'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.userDeleteBtn} onPress={() => onDelete((u._id || u.id) ?? '')} disabled={actionLoading}>
                      <Text style={styles.userDeleteText}>{actionLoading ? '...' : 'Delete'}</Text>
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </ScrollView>
          )}
          {actionMessage && (
            <Text style={{ color: actionMessage.includes('success') ? '#10B981' : '#EF4444', textAlign: 'center', marginVertical: 8 }}>{actionMessage}</Text>
          )}
          <TouchableOpacity style={[styles.modalBtn, styles.cancelBtn]} onPress={onClose}>
            <Text style={styles.modalBtnText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default UserListModal;
