export interface User {
  id: number;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  skills: string[];
  connections: number;
  type: 'student' | 'mentor';
  bio?: string;
  experience?: string;
  projects?: number;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  posted: string;
  description: string;
  requirements: string[];
  match: number;
  benefits?: string[];
  applicants?: number;
}

export interface Post {
  id: number;
  user: string;
  role: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  shares?: number;
  type: 'achievement' | 'opportunity' | 'project' | 'general';
  images?: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  author: string;
  authorAvatar: string;
  technologies: string[];
  stars: number;
  forks: number;
  image: string;
  githubUrl: string;
  liveUrl?: string;
  createdAt: string;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  level: string;
  price: number;
  rating: number;
  students: number;
  description: string;
  image: string;
  topics: string[];
}

export interface ReferralData {
  totalReferrals: number;
  pendingRewards: number;
  totalEarned: number;
  referralCode: string;
  referrals: Referral[];
}

export interface Referral {
  id: number;
  name: string;
  status: 'completed' | 'in-progress' | 'pending';
  course: string;
  reward: number;
  date: string;
}