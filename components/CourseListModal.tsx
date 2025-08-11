import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, ActivityIndicator } from 'react-native';

interface CourseListModalProps {
  visible: boolean;
  loading: boolean;
  courses: any[];
  actionMessage: string | null;
  onClose: () => void;
  onEdit: (course: any) => void;
  onDelete: (id: string) => void;
}

const CourseListModal: React.FC<CourseListModalProps> = ({ 
  visible, 
  loading, 
  courses, 
  actionMessage, 
  onClose, 
  onEdit, 
  onDelete 
}) => {
  return (
    <Modal transparent visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Course List</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#0000ff" />
          ) : (
            courses.map(course => (
              <View key={course._id} style={styles.courseItem}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <View style={styles.courseActions}>
                  <TouchableOpacity onPress={() => onEdit(course)} style={styles.editButton}>
                    <Text style={styles.buttonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => onDelete(course._id)} style={styles.deleteButton}>
                    <Text style={styles.buttonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
          {actionMessage && <Text style={styles.actionMessage}>{actionMessage}</Text>}
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.buttonText}>Close</Text>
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
  courseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  courseTitle: {
    fontSize: 16,
    flex: 1,
  },
  courseActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#10B981',
    padding: 8,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    padding: 8,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  actionMessage: {
    marginTop: 12,
    textAlign: 'center',
    color: '#FF0000',
  },
  closeButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
  },
});

export default CourseListModal;