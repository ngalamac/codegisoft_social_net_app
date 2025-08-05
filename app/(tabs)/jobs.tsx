import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, MapPin, DollarSign, Clock, Bookmark, ExternalLink, Users, BookOpen, Settings } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from '@/components/AdminDashboard';

const mockJobs = [
  {
    id: 1,
    title: 'React Native Developer',
    company: 'TechStart Solutions',
    location: 'Remote',
    salary: '35,000,000 - 45,000,000 CFA',
    type: 'Full-time',
    posted: '2 days ago',
    description: 'We are looking for a talented React Native developer to join our growing team...',
    requirements: ['React Native', 'TypeScript', 'Redux', 'REST APIs'],
    match: 95
  },
  {
    id: 2,
    title: 'Frontend Developer Intern',
    company: 'Digital Innovations',
    location: 'Douala, Cameroon',
    salary: '12,500 CFA/hour',
    type: 'Internship',
    posted: '1 day ago',
    description: 'Great opportunity for recent graduates to gain hands-on experience...',
    requirements: ['React', 'JavaScript', 'CSS', 'Git'],
    match: 88
  },
  {
    id: 3,
    title: 'Full Stack Developer',
    company: 'StartupHub',
    location: 'Yaoundé, Cameroon',
    salary: '40,000,000 - 55,000,000 CFA',
    type: 'Full-time',
    posted: '3 days ago',
    description: 'Join our dynamic team and work on cutting-edge web applications...',
    requirements: ['Node.js', 'React', 'MongoDB', 'AWS'],
    match: 82
  },
  {
    id: 4,
    title: 'Mobile App Developer',
    company: 'AppCraft Studio',
    location: 'Bamenda, Cameroon',
    salary: '37,500,000 - 47,500,000 CFA',
    type: 'Full-time',
    posted: '5 days ago',
    description: 'Develop innovative mobile applications for iOS and Android platforms...',
    requirements: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
    match: 91
  }
];

export default function JobsScreen() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  
  // If admin, show system dashboard instead
  if (user?.role === 'admin') {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>System Administration</Text>
            <Text style={styles.headerSubtitle}>Manage CODEGISOFT Academy Platform</Text>
          </View>
          <AdminDashboard user={user} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const filteredJobs = mockJobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            {user?.role === 'mentor' ? 'Teaching Opportunities' : 'Job Opportunities'}
          </Text>
          <Text style={styles.headerSubtitle}>
            {user?.role === 'mentor' 
              ? 'Share your expertise and mentor the next generation'
              : 'Find your dream tech job in Cameroon'
            }
          </Text>
        </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search jobs, companies..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>New Jobs</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>156</Text>
          <Text style={styles.statLabel}>Total Jobs</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Applications</Text>
        </View>
      </View>

      {/* Jobs List */}
      <ScrollView style={styles.jobsList} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Recommended for You</Text>
        
        {filteredJobs.map((job) => (
          <View key={job.id} style={styles.jobCard}>
            <View style={styles.jobHeader}>
              <View style={styles.jobTitleContainer}>
                <Text style={styles.jobTitle}>{job.title}</Text>
                <View style={styles.matchBadge}>
                  <Text style={styles.matchText}>{job.match}% match</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.bookmarkButton}>
                <Bookmark size={20} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <Text style={styles.companyName}>{job.company}</Text>

            <View style={styles.jobDetails}>
              <View style={styles.detailItem}>
                <MapPin size={16} color="#6B7280" />
                <Text style={styles.detailText}>{job.location}</Text>
              </View>
              <View style={styles.detailItem}>
                <DollarSign size={16} color="#6B7280" />
                <Text style={styles.detailText}>{job.salary}</Text>
              </View>
              <View style={styles.detailItem}>
                <Clock size={16} color="#6B7280" />
                <Text style={styles.detailText}>{job.type}</Text>
              </View>
            </View>

            <Text style={styles.jobDescription}>{job.description}</Text>

            <View style={styles.requirementsContainer}>
              <Text style={styles.requirementsTitle}>Requirements:</Text>
              <View style={styles.requirementsTags}>
                {job.requirements.map((req, index) => (
                  <View key={index} style={styles.requirementTag}>
                    <Text style={styles.requirementText}>{req}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.jobFooter}>
              <Text style={styles.postedTime}>Posted {job.posted}</Text>
              <View style={styles.jobActions}>
                <TouchableOpacity style={styles.viewButton}>
                  <ExternalLink size={16} color="#2563EB" />
                  <Text style={styles.viewButtonText}>View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.applyButton}>
                  <Text style={styles.applyButtonText}>Apply Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  jobsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  jobCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  matchBadge: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  bookmarkButton: {
    padding: 4,
  },
  companyName: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '500',
    marginBottom: 12,
  },
  jobDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#6B7280',
  },
  jobDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 16,
  },
  requirementsContainer: {
    marginBottom: 16,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  requirementsTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  requirementTag: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  requirementText: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postedTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  jobActions: {
    flexDirection: 'row',
    gap: 12,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#EFF6FF',
  },
  viewButtonText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  applyButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#2563EB',
    borderRadius: 6,
  },
  applyButtonText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});