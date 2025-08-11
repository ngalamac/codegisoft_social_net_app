import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from 'react-native';

interface EditCourseModalProps {
  visible: boolean;
  courseData: any | null;
  actionLoading: boolean;
  actionMessage: string | null;
  onSave: () => void;
  onCancel: () => void;
  onChange: (data: any) => void;
}

const EditCourseModal: React.FC<EditCourseModalProps> = ({ 
  visible, 
  courseData, 
  actionLoading, 
  actionMessage, 
  onSave, 
  onCancel, 
  onChange 
}) => {
  return (
    <Modal transparent visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Edit Course</Text>
          <TextInput
            style={styles.input}
            placeholder="Title"
            value={courseData?.title}
            onChangeText={(text) => onChange({ ...courseData, title: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Duration"
            value={courseData?.duration}
            onChangeText={(text) => onChange({ ...courseData, duration: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Price"
            value={courseData?.price?.toString()}
            keyboardType="numeric"
            onChangeText={(text) => onChange({ ...courseData, price: parseFloat(text) })}
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            value={courseData?.description}
            onChangeText={(text) => onChange({ ...courseData, description: text })}
          />
          {actionMessage && <Text style={styles.actionMessage}>{actionMessage}</Text>}
          <TouchableOpacity onPress={onSave} disabled={actionLoading} style={styles.saveButton}>
            <Text style={styles.buttonText}>{actionLoading ? 'Saving...' : 'Save'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onCancel} style={styles.closeButton}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    width: '90%',
    elevation: 2,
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
  actionMessage: {
    color: '#FF0000',
    textAlign: 'center',
    marginVertical: 12,
  },
  closeButton: {
    backgroundColor: '#EF4444',
    padding: 12,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default EditCourseModal;