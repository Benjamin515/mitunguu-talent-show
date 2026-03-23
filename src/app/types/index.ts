// Core type definitions for Mitunguu Talent Show

export type TalentCategory = 
  | 'modelling-mister'
  | 'modelling-miss'
  | 'music-vocal'
  | 'music-instrumental'
  | 'dance-solo'
  | 'dance-group'
  | 'comedy'
  | 'spoken-word'
  | 'drama'
  | 'magic'
  | 'visual-arts'
  | 'fashion-design'
  | 'martial-arts'
  | 'culinary'
  | 'technology'
  | 'multi-talent'
  | 'youth-talent'
  | 'cultural-heritage';

export interface CategoryInfo {
  id: TalentCategory;
  name: string;
  description: string;
  icon: string;
  isMainCategory: boolean;
  ageRequirement?: string;
  requiresParentalConsent?: boolean;
  scoringCriteria: ScoringCriteria[];
}

export interface ScoringCriteria {
  component: string;
  weight: number;
  metrics: string[];
}

export interface Contestant {
  id: string;
  name: string;
  age: number;
  category: TalentCategory;
  bio: string;
  location: string;
  photoUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  submissionDate: Date;
  status: 'pending' | 'approved' | 'finalist' | 'winner';
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  parentalConsent?: boolean;
  talentDescription?: string;
  achievements?: string[];
}

export interface Judge {
  id: string;
  name: string;
  expertise: string[];
  bio: string;
  photoUrl?: string;
  categories: TalentCategory[];
}

export interface JudgeScore {
  judgeId: string;
  contestantId: string;
  category: TalentCategory;
  scores: {
    criterion: string;
    score: number;
    maxScore: number;
  }[];
  totalScore: number;
  feedback?: string;
  timestamp: Date;
}

export interface AudienceVote {
  id: string;
  contestantId: string;
  category: TalentCategory;
  voterId: string;
  timestamp: Date;
  source: 'web' | 'sms' | 'social';
}

export interface FinalScore {
  contestantId: string;
  category: TalentCategory;
  judgeScore: number;
  audienceScore: number;
  finalScore: number;
  rank: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  venue?: string;
  type: 'audition' | 'live-show' | 'finale' | 'other';
  categories: TalentCategory[];
  isLive: boolean;
  liveStreamUrl?: string;
  ticketsAvailable?: boolean;
  ticketPrice?: number;
  imageUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishDate: Date;
  category: 'announcement' | 'winner' | 'tips' | 'behind-scenes' | 'press';
  imageUrl?: string;
  featured: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
  tier: 'platinum' | 'gold' | 'silver' | 'bronze' | 'partner';
  websiteUrl?: string;
  description?: string;
}

export interface VotingConfig {
  category: TalentCategory;
  votingEnabled: boolean;
  votingStartDate?: Date;
  votingEndDate?: Date;
  audienceVoteWeight: number; // Percentage (e.g., 15 for 15%)
  judgeVoteWeight: number; // Percentage (e.g., 85 for 85%)
  maxVotesPerUser: number;
}

export interface SiteStats {
  totalContestants: number;
  totalVotes: number;
  totalCategories: number;
  totalJudges: number;
  activeEvents: number;
  upcomingEventDate?: Date;
}

export interface ContestantSubmission {
  personalInfo: {
    name: string;
    age: number;
    location: string;
    email: string;
    phone: string;
  };
  category: TalentCategory;
  bio: string;
  talentDescription: string;
  mediaFiles: {
    photos?: File[];
    videos?: File[];
    audio?: File[];
  };
  parentalConsent?: {
    parentName: string;
    parentEmail: string;
    parentPhone: string;
    consentGiven: boolean;
  };
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
  agreedToTerms: boolean;
}

export interface LeaderboardEntry {
  contestantId: string;
  contestantName: string;
  category: TalentCategory;
  totalScore: number;
  judgeScore: number;
  audienceScore: number;
  audienceVotes: number;
  rank: number;
  photoUrl?: string;
}
