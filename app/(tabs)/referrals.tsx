import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Share, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Gift, Users, DollarSign, Share2, Copy, Plus, Trophy, Star, Lock } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

const mockReferralData = {
  totalReferrals: 8,
  pendingRewards: 75000,
  totalEarned: 225000,
  referralCode: 'ALEX2024',
  referrals: [
    {
      id: 1,
      name: 'Sarah Johnson',
      status: 'completed',
      course: 'React Native Bootcamp',
      reward: 25000,
      date: '2024-01-15'
    },
    {
      id: 2,
      name: 'Mike Chen',
      status: 'in-progress',
      course: 'Full Stack Development',
      reward: 37500,
      date: '2024-01-10'
    },
    {
      id: 3,
      name: 'Lisa Rodriguez',
      status: 'completed',
      course: 'UI/UX Design',
      reward: 30000,
      date: '2024-01-05'
    }
  ]
};

export default function ReferralsScreen() {
  const { user } = useAuth();
  const [referralCode, setReferralCode] = useState(mockReferralData.referralCode);

  // Check if user has access to referrals
  if (!user || user.role !== 'student') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.restrictedContainer}>
          <Lock size={64} color="#6B7280" />
          <Text style={styles.restrictedTitle}>Access Restricted</Text>
          <Text style={styles.restrictedMessage}>
            {user?.role === 'mentor' 
              ? 'Referral program is available for students only. As a mentor, you can help students with their referrals and course guidance.'
              : user?.role === 'admin'
              ? 'Referral program is managed at the student level. Access admin panel for system-wide referral analytics.'
              : 'Please log in as a student to access the referral program.'
            }
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join CODEGISOFT Academy and kickstart your tech career! Use my referral code: ${referralCode}. Get exclusive access to our community of developers and mentors. https://academy.codegisoft.com/join?ref=${referralCode}`,
        title: 'Join CODEGISOFT Academy',
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const copyToClipboard = () => {
    // In a real app, you'd use Clipboard.setString
    console.log('Copied to clipboard:', referralCode);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Referral Program</Text>
          <Text style={styles.headerSubtitle}>Invite friends and earn rewards</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Users size={24} color="#2563EB" />
            <Text style={styles.statNumber}>{mockReferralData.totalReferrals}</Text>
            <Text style={styles.statLabel}>Total Referrals</Text>
          </View>
          <View style={styles.statCard}>
            <DollarSign size={24} color="#10B981" />
            <Text style={styles.statNumber}>{mockReferralData.pendingRewards.toLocaleString()} CFA</Text>
            <Text style={styles.statLabel}>Pending Rewards</Text>
          </View>
          <View style={styles.statCard}>
            <Trophy size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{mockReferralData.totalEarned.toLocaleString()} CFA</Text>
            <Text style={styles.statLabel}>Total Earned</Text>
          </View>
        </View>

        {/* Referral Code Card */}
        <View style={styles.referralCard}>
          <View style={styles.referralHeader}>
            <Gift size={24} color="#2563EB" />
            <Text style={styles.referralTitle}>Your Referral Code</Text>
          </View>
          
          <View style={styles.codeContainer}>
            <TextInput
              style={styles.codeInput}
              value={referralCode}
              onChangeText={setReferralCode}
              editable={false}
            />
            <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
              <Copy size={16} color="#2563EB" />
            </TouchableOpacity>
          </View>

          <Text style={styles.referralDescription}>
            Share your code with friends. When they complete a course, you both earn rewards!
          </Text>

          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Share2 size={20} color="#FFFFFF" />
            <Text style={styles.shareButtonText}>Share Code</Text>
          </TouchableOpacity>
        </View>

        {/* How it Works */}
        <View style={styles.howItWorksCard}>
          <Text style={styles.cardTitle}>How it Works</Text>
          
          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Share Your Code</Text>
              <Text style={styles.stepDescription}>Send your referral code to friends interested in learning</Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Friend Enrolls</Text>
              <Text style={styles.stepDescription}>They sign up using your code and enroll in a course</Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Earn Rewards</Text>
              <Text style={styles.stepDescription}>Get 25,000-50,000 CFA reward when they complete their course</Text>
            </View>
          </View>
        </View>

        {/* Referral History */}
        <View style={styles.historyCard}>
          <Text style={styles.cardTitle}>Referral History</Text>
          
          {mockReferralData.referrals.map((referral) => (
            <View key={referral.id} style={styles.referralItem}>
              <View style={styles.referralInfo}>
                <Text style={styles.referralName}>{referral.name}</Text>
                <Text style={styles.referralCourse}>{referral.course}</Text>
                <Text style={styles.referralDate}>{referral.date}</Text>
              </View>
              
              <View style={styles.referralStatus}>
                <View style={[
                  styles.statusBadge,
                  referral.status === 'completed' ? styles.completedBadge : styles.progressBadge
                ]}>
                  <Text style={[
                    styles.statusText,
                    referral.status === 'completed' ? styles.completedText : styles.progressText
                  ]}>
                    {referral.status === 'completed' ? 'Completed' : 'In Progress'}
                  </Text>
                </View>
                <Text style={styles.rewardAmount}>{referral.reward.toLocaleString()} CFA</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Rewards Tiers */}
        <View style={styles.tiersCard}>
          <Text style={styles.cardTitle}>Reward Tiers</Text>
          
          <View style={styles.tierItem}>
            <Star size={20} color="#F59E0B" />
            <View style={styles.tierInfo}>
              <Text style={styles.tierTitle}>Basic Courses</Text>
              <Text style={styles.tierReward}>25,000 CFA per referral</Text>
            </View>
          </View>

          <View style={styles.tierItem}>
            <Star size={20} color="#10B981" />
            <View style={styles.tierInfo}>
              <Text style={styles.tierTitle}>Advanced Bootcamps</Text>
              <Text style={styles.tierReward}>37,500 CFA per referral</Text>
            </View>
          </View>

          <View style={styles.tierItem}>
            <Star size={20} color="#2563EB" />
            <View style={styles.tierInfo}>
              <Text style={styles.tierTitle}>Professional Programs</Text>
              <Text style={styles.tierReward}>50,000 CFA per referral</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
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
    color: '#111827',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  referralCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  referralHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  referralTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginBottom: 16,
  },
  codeInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  copyButton: {
    padding: 12,
    marginRight: 4,
  },
  referralDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 20,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  howItWorksCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  referralItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  referralInfo: {
    flex: 1,
  },
  referralName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  referralCourse: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  referralDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  referralStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  completedBadge: {
    backgroundColor: '#ECFDF5',
  },
  progressBadge: {
    backgroundColor: '#FEF3C7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  completedText: {
    color: '#10B981',
  },
  progressText: {
    color: '#F59E0B',
  },
  rewardAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10B981',
  },
  tiersCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tierItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  tierInfo: {
    marginLeft: 12,
  },
  tierTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  tierReward: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginTop: 2,
  },
  bottomSpacer: {
    height: 40,
  },
  restrictedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  restrictedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 20,
    marginBottom: 12,
  },
  restrictedMessage: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});