// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { UserPlus, MessageCircle, Award, Users } from 'lucide-react-native';
// import { User } from '@/types';

// interface UserCardProps {
//   user: User;
//   onConnect?: () => void;
//   onMessage?: () => void;
// }

// export default function UserCard({ user, onConnect, onMessage }: UserCardProps) {
//   return (
//     <View style={styles.memberCard}>
//       <View style={styles.memberHeader}>
//         <Image source={{ uri: user.avatar }} style={styles.memberAvatar} />
//         <View style={styles.memberInfo}>
//           <View style={styles.memberNameRow}>
//             <Text style={styles.memberName}>{user.name}</Text>
//             {user.type === 'mentor' && (
//               <View style={styles.mentorBadge}>
//                 <Award size={12} color="#10B981" />
//               </View>
//             )}
//           </View>
//           <Text style={styles.memberRole}>{user.role}</Text>
//           {user.company && <Text style={styles.memberCompany}>{user.company}</Text>}
//           <View style={styles.connectionsRow}>
//             <Users size={14} color="#6B7280" />
//             <Text style={styles.connectionsText}>{user.connections} connections</Text>
//           </View>
//         </View>
//       </View>

//       <View style={styles.skillsContainer}>
//         {user.skills.slice(0, 3).map((skill, index) => (
//           <View key={index} style={styles.skillTag}>
//             <Text style={styles.skillText}>{skill}</Text>
//           </View>
//         ))}
//         {user.skills.length > 3 && (
//           <View style={styles.skillTag}>
//             <Text style={styles.skillText}>+{user.skills.length - 3}</Text>
//           </View>
//         )}
//       </View>

//       <View style={styles.memberActions}>
//         <TouchableOpacity style={styles.connectButton} onPress={onConnect}>
//           <UserPlus size={16} color="#FFFFFF" />
//           <Text style={styles.connectButtonText}>Connect</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.messageButton} onPress={onMessage}>
//           <MessageCircle size={16} color="#2563EB" />
//           <Text style={styles.messageButtonText}>Message</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   memberCard: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   memberHeader: {
//     flexDirection: 'row',
//     marginBottom: 12,
//   },
//   memberAvatar: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//   },
//   memberInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   memberNameRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   memberName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   mentorBadge: {
//     backgroundColor: '#ECFDF5',
//     padding: 4,
//     borderRadius: 12,
//   },
//   memberRole: {
//     fontSize: 16,
//     color: '#374151',
//     marginTop: 2,
//   },
//   memberCompany: {
//     fontSize: 14,
//     color: '#6B7280',
//     marginTop: 2,
//   },
//   connectionsRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     marginTop: 4,
//   },
//   connectionsText: {
//     fontSize: 12,
//     color: '#6B7280',
//   },
//   skillsContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 8,
//     marginBottom: 16,
//   },
//   skillTag: {
//     backgroundColor: '#EFF6FF',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 16,
//   },
//   skillText: {
//     fontSize: 12,
//     color: '#2563EB',
//     fontWeight: '500',
//   },
//   memberActions: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   connectButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#2563EB',
//     paddingVertical: 12,
//     borderRadius: 8,
//     gap: 6,
//   },
//   connectButtonText: {
//     color: '#FFFFFF',
//     fontWeight: '600',
//     fontSize: 14,
//   },
//   messageButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#EFF6FF',
//     paddingVertical: 12,
//     borderRadius: 8,
//     gap: 6,
//   },
//   messageButtonText: {
//     color: '#2563EB',
//     fontWeight: '600',
//     fontSize: 14,
//   },
// });