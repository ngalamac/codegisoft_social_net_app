import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, StyleSheet } from 'react-native';

import { ScrollView } from 'react-native';

interface User {
  id?: string;
  _id?: string;
  name: string;
  role: 'student' | 'mentor' | 'admin';
}

interface EditCourseModalProps {
  visible: boolean;
  courseData: any | null;
  actionLoading: boolean;
  actionMessage: string | null;
  onSave: () => void;
  onCancel: () => void;
  onChange: (data: any) => void;
  users?: User[];
}

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const EditCourseModal: React.FC<EditCourseModalProps> = ({
  visible,
  courseData,
  actionLoading,
  actionMessage,
  onSave,
  onCancel,
  onChange,
  users = [],
}) => {
  // Filter mentors and students from users
  const mentors = users.filter(u => u.role === 'mentor');
  const students = users.filter(u => u.role === 'student');

  // Multi-select logic for instructors and students
  const toggleId = (arr: string[], id: string) =>
    arr.includes(id) ? arr.filter(i => i !== id) : [...arr, id];

  return (
    <Modal transparent visible={visible}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView>
            <Text style={styles.modalTitle}>Edit Course</Text>
            <TextInput
              style={styles.input}
              placeholder="Title"
              value={courseData?.title}
              onChangeText={text => onChange({ ...courseData, title: text })}
            />
            <Text style={styles.label}>Instructors (Mentors)</Text>
            <View style={styles.multiSelectContainer}>
              {mentors.map(m => (
                <TouchableOpacity
                  key={m._id || m.id}
                  style={[
                    styles.multiSelectItem,
                    (courseData?.instructors || []).includes(m._id || m.id) && styles.multiSelectItemSelected,
                  ]}
                  onPress={() =>
                    onChange({
                      ...courseData,
                      instructors: toggleId(courseData?.instructors || [], m._id || m.id),
                    })
                  }
                >
                  <Text style={styles.multiSelectText}>{m.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.input}
              placeholder="Duration"
              value={courseData?.duration}
              onChangeText={text => onChange({ ...courseData, duration: text })}
            />
            <Text style={styles.label}>Level</Text>
            <View style={styles.multiSelectContainer}>
              {LEVELS.map(level => (
                <TouchableOpacity
                  key={level}
                  style={[
                    styles.multiSelectItem,
                    courseData?.level === level && styles.multiSelectItemSelected,
                  ]}
                  onPress={() => onChange({ ...courseData, level })}
                >
                  <Text style={styles.multiSelectText}>{level}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.input}
              placeholder="Price"
              value={courseData?.price?.toString()}
              keyboardType="numeric"
              onChangeText={text => onChange({ ...courseData, price: parseFloat(text) })}
            />
            <TextInput
              style={styles.input}
              placeholder="Rating (0-5)"
              value={courseData?.rating?.toString()}
              keyboardType="numeric"
              onChangeText={text => onChange({ ...courseData, rating: parseFloat(text) })}
            />
            <Text style={styles.label}>Students</Text>
            <View style={styles.multiSelectContainer}>
              {students.map(s => (
                <TouchableOpacity
                  key={s._id || s.id}
                  style={[
                    styles.multiSelectItem,
                    (courseData?.students || []).includes(s._id || s.id) && styles.multiSelectItemSelected,
                  ]}
                  onPress={() =>
                    onChange({
                      ...courseData,
                      students: toggleId(courseData?.students || [], s._id || s.id),
                    })
                  }
                >
                  <Text style={styles.multiSelectText}>{s.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              style={styles.input}
              placeholder="Description"
              value={courseData?.description}
              onChangeText={text => onChange({ ...courseData, description: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Image URL"
              value={courseData?.image}
              onChangeText={text => onChange({ ...courseData, image: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Topics (comma separated)"
              value={courseData?.topics?.join(', ') || ''}
              onChangeText={text => onChange({ ...courseData, topics: text.split(',').map((t: string) => t.trim()).filter(Boolean) })}
            />
            <TextInput
              style={styles.input}
              placeholder="Start Date (YYYY-MM-DD)"
              value={courseData?.startDate ? String(courseData.startDate).slice(0, 10) : ''}
              onChangeText={text => onChange({ ...courseData, startDate: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="End Date (YYYY-MM-DD)"
              value={courseData?.endDate ? String(courseData.endDate).slice(0, 10) : ''}
              onChangeText={text => onChange({ ...courseData, endDate: text })}
            />
            {actionMessage && <Text style={styles.actionMessage}>{actionMessage}</Text>}
            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={onSave} disabled={actionLoading} style={[styles.saveButton, styles.buttonHalf]}>
                <Text style={styles.buttonText}>{actionLoading ? 'Saving...' : 'Save'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onCancel} style={[styles.closeButton, styles.buttonHalf]}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
  },
  buttonHalf: {
    flex: 1,
  },
  multiSelectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  multiSelectItem: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  multiSelectItemSelected: {
    backgroundColor: '#2563EB',
  },
  multiSelectText: {
    color: '#374151',
    fontWeight: '600',
  },
  closeButton: {
    backgroundColor: '#EF4444',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default EditCourseModal;