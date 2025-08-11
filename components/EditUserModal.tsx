import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity } from 'react-native';

interface EditUser {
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

interface EditUserModalProps {
  visible: boolean;
  editUserData: EditUser | null;
  actionLoading: boolean;
  actionMessage: string | null;
  onSave: () => void;
  onCancel: () => void;
  onChange: (user: EditUser) => void;
  styles: { [key: string]: any };
}

const EditUserModal: React.FC<EditUserModalProps> = ({ visible, editUserData, actionLoading, actionMessage, onSave, onCancel, onChange, styles }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Edit User</Text>
          {editUserData && (
            <>
              <TextInput style={styles.input} placeholder="Email" value={editUserData.email} onChangeText={email => onChange({ ...editUserData, email })} autoCapitalize="none" />
              <TextInput style={styles.input} placeholder="Name" value={editUserData.name} onChangeText={name => onChange({ ...editUserData, name })} />
              <TextInput style={styles.input} placeholder="Avatar URL" value={editUserData.avatar} onChangeText={avatar => onChange({ ...editUserData, avatar })} />
              <TextInput style={styles.input} placeholder="Phone" value={editUserData.phone} onChangeText={phone => onChange({ ...editUserData, phone })} />
              <TextInput style={styles.input} placeholder="Department" value={editUserData.department} onChangeText={department => onChange({ ...editUserData, department })} />
              <Text style={styles.label}>Role</Text>
              <View style={styles.roleSelectRow}>
                {['student', 'mentor', 'admin'].map(role => (
                  <TouchableOpacity
                    key={role}
                    style={[styles.roleSelectBtn, editUserData.role === role && styles.roleSelectBtnActive]}
                    onPress={() => onChange({ ...editUserData, role })}
                    disabled={actionLoading}
                  >
                    <Text style={[styles.roleSelectText, editUserData.role === role && styles.roleSelectTextActive]}>{role}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.modalActions}>
                <TouchableOpacity style={styles.modalBtn} onPress={onSave} disabled={actionLoading}>
                  <Text style={styles.modalBtnText}>{actionLoading ? 'Saving...' : 'Save'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalBtn, styles.cancelBtn]} onPress={onCancel} disabled={actionLoading}>
                  <Text style={styles.modalBtnText}>Cancel</Text>
                </TouchableOpacity>
              </View>
              {actionMessage && (
                <Text style={{ color: actionMessage.includes('success') ? '#10B981' : '#EF4444', textAlign: 'center', marginVertical: 8 }}>{actionMessage}</Text>
              )}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

export default EditUserModal;
