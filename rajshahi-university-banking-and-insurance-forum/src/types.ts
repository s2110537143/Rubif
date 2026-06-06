export type UserRole = 'guest' | 'member' | 'admin';

export interface UserSession {
  role: UserRole;
  email: string;
  name: string;
  studentId?: string;
  session?: string;
}

export interface SupportRequest {
  id: string;
  studentName: string;
  studentId: string;
  session: string;
  phone: string;
  email: string;
  supportType: 'educational' | 'emergency' | 'financial' | 'legal' | 'mentorship';
  description: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  submittedAt: string;
  documentName?: string;
}

export interface Member {
  id: string;
  name: string;
  studentId: string;
  session: string;
  email: string;
  phone: string;
  interestArea: string;
  joinedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ExecCommitteeMember {
  id: string;
  name: string;
  position: string;
  email: string;
  bio: string;
  category: 'executive' | 'advisory' | 'coordinators';
  imagePlaceholderColor: string; // Dynamic high-fidelity CSS color
}

export interface ForumEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: 'seminar' | 'workshop' | 'competition' | 'talk' | 'networking';
  status: 'upcoming' | 'past';
  imagePlaceholderColor: string;
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  paymentMethod: 'bKash' | 'Nagad' | 'Bank Transfer';
  trxId: string;
  campaignId: string;
  date: string;
  isAnonymous: boolean;
}

export interface DonationCampaign {
  id: string;
  title: string;
  targetAmount: number;
  raisedAmount: number;
  description: string;
  endDate: string;
  status: 'active' | 'completed';
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'Banking' | 'Insurance' | 'Fintech' | 'Career Advice' | 'News' | 'Alumni';
  author: string;
  date: string;
  readTime: string;
  imagePlaceholderColor: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  subject: string;
  category: 'Banking Notes' | 'Insurance Notes' | 'Research Papers' | 'Internship Banks' | 'Job Circulars';
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'Link';
  url: string;
  downloadCount: number;
  uploadedAt: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  isImportant: boolean;
}
