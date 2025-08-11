import React from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

interface NewUser {
  email: string;
  password: string;
  name: string;
  role: string;
  avatar: string;
  phone: string;
  department: string;
  status?: string;
}

interface CreateUserModalProps {
  visible: boolean;
  newUser: NewUser;
  showPassword: boolean;
  isCreating: boolean;
  actionMessage: string | null;
  onChange: (user: NewUser) => void;
  onTogglePassword: () => void;
  onCreate: () => void;
  onCancel: () => void;
  styles: { [key: string]: any };
}

const CreateUserModal: React.FC<CreateUserModalProps> = ({ visible, newUser, showPassword, isCreating, actionMessage, onChange, onTogglePassword, onCreate, onCancel, styles }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Create New User</Text>
          <TextInput style={styles.input} placeholder="Email" value={newUser.email} onChangeText={email => onChange({ ...newUser, email })} autoCapitalize="none" />
          <View style={styles.passwordInputWrapper}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Password"
              value={newUser.password}
              onChangeText={password => onChange({ ...newUser, password })}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={onTogglePassword} style={styles.eyeIconAbsolute}>
              {showPassword ? <EyeOff size={22} color="#374151" /> : <Eye size={22} color="#374151" />}
            </TouchableOpacity>
          </View>
          <TextInput style={styles.input} placeholder="Name" value={newUser.name} onChangeText={name => onChange({ ...newUser, name })} />
          <TextInput style={styles.input} placeholder="Avatar URL" value={newUser.avatar} onChangeText={avatar => onChange({ ...newUser, avatar })} />
          <TextInput style={styles.input} placeholder="Phone" value={newUser.phone} onChangeText={phone => onChange({ ...newUser, phone })} />
          <TextInput style={styles.input} placeholder="Department" value={newUser.department} onChangeText={department => onChange({ ...newUser, department })} />
          <Text style={styles.label}>Role</Text>
          <View style={styles.roleSelectRow}>
            {['student', 'mentor', 'admin'].map(role => (
              <TouchableOpacity
                key={role}
                style={[styles.roleSelectBtn, newUser.role === role && styles.roleSelectBtnActive]}
                onPress={() => onChange({ ...newUser, role })}
              >
                <Text style={[styles.roleSelectText, newUser.role === role && styles.roleSelectTextActive]}>{role}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.modalBtn} onPress={onCreate} disabled={isCreating}>
              <Text style={styles.modalBtnText}>{isCreating ? 'Creating...' : 'Create User'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalBtn, styles.cancelBtn]} onPress={onCancel} disabled={isCreating}>
              <Text style={styles.modalBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
          {isCreating && (
            <Text style={{ textAlign: 'center', marginVertical: 8 }}>Creating user...</Text>
          )}
          {actionMessage && (
            <Text style={{ color: actionMessage.includes('success') ? '#10B981' : '#EF4444', textAlign: 'center', marginVertical: 8 }}>{actionMessage}</Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

export default CreateUserModal;
