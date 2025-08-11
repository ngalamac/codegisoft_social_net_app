// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
// import { Heart, MessageCircle, Share2, Award } from 'lucide-react-native';
// import { Post } from '@/types';

// interface PostCardProps {
//   post: Post;
//   onLike?: () => void;
//   onComment?: () => void;
//   onShare?: () => void;
// }

// export default function PostCard({ post, onLike, onComment, onShare }: PostCardProps) {
//   return (
//     <View style={styles.postCard}>
//       <View style={styles.postHeader}>
//         <Image source={{ uri: post.avatar }} style={styles.avatar} />
//         <View style={styles.postInfo}>
//           <Text style={styles.userName}>{post.user}</Text>
//           <Text style={styles.userRole}>{post.role}</Text>
//           <Text style={styles.postTime}>{post.time}</Text>
//         </View>
//         {post.type === 'achievement' && (
//           <View style={styles.achievementBadge}>
//             <Award size={16} color="#10B981" />
//           </View>
//         )}
//       </View>
      
//       <Text style={styles.postContent}>{post.content}</Text>
      
//       {post.images && post.images.length > 0 && (
//         <View style={styles.imageContainer}>
//           <Image source={{ uri: post.images[0] }} style={styles.postImage} />
//         </View>
//       )}
      
//       <View style={styles.postActions}>
//         <TouchableOpacity style={styles.actionButton} onPress={onLike}>
//           <Heart size={20} color="#6B7280" />
//           <Text style={styles.actionText}>{post.likes}</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.actionButton} onPress={onComment}>
//           <MessageCircle size={20} color="#6B7280" />
//           <Text style={styles.actionText}>{post.comments}</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.actionButton} onPress={onShare}>
//           <Share2 size={20} color="#6B7280" />
//           {post.shares && <Text style={styles.actionText}>{post.shares}</Text>}
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   postCard: {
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
//   postHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   avatar: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//   },
//   postInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   userName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#111827',
//   },
//   userRole: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
//   postTime: {
//     fontSize: 12,
//     color: '#9CA3AF',
//   },
//   achievementBadge: {
//     backgroundColor: '#ECFDF5',
//     padding: 8,
//     borderRadius: 20,
//   },
//   postContent: {
//     fontSize: 15,
//     lineHeight: 22,
//     color: '#374151',
//     marginBottom: 16,
//   },
//   imageContainer: {
//     marginBottom: 16,
//     borderRadius: 8,
//     overflow: 'hidden',
//   },
//   postImage: {
//     width: '100%',
//     height: 200,
//     resizeMode: 'cover',
//   },
//   postActions: {
//     flexDirection: 'row',
//     gap: 24,
//   },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   actionText: {
//     fontSize: 14,
//     color: '#6B7280',
//   },
// });