export enum SkillLevel {
  Beginner = "Beginner",
  Intermediate = "Intermediate",
  Expert = "Expert",
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: SkillLevel;
  description: string;
}

export interface Review {
  id: number;
  reviewerId: number;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  profilePic: string;
  bio: string;
  skillsOffered: Skill[];
  skillsWanted: string[];
  reviews: Review[];
}

export interface Booking {
  id: number;
  requesterId: number;
  providerId: number;
  skillId: number;
  date: string;
  time: string;
  status: 'Pending' | 'Awaiting Payment' | 'Accepted' | 'Completed' | 'Rejected';
  sessionGoal: string;
}

export interface AIMatch {
  userId: number;
  userName: string;
  score: number;
  reason: string;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  text: string;
  timestamp: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}