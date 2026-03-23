import { Contestant, Judge, Event, NewsArticle, Sponsor, VotingConfig, SiteStats } from '../types';

// Mock contestants data
export const mockContestants: Contestant[] = [
  {
    id: '1',
    name: 'Sarah Mwende',
    age: 22,
    category: 'modelling-miss',
    bio: 'Passionate about fashion and empowering young women in the community',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
    videoUrl: 'https://example.com/sarah-runway.mp4',
    submissionDate: new Date('2026-02-15'),
    status: 'finalist',
    talentDescription: 'Contemporary dance and runway modeling',
    achievements: ['Local Fashion Week Winner 2025', 'Community Youth Leader']
  },
  {
    id: '2',
    name: 'James Kiarie',
    age: 24,
    category: 'modelling-mister',
    bio: 'Fitness enthusiast and aspiring model with a passion for community development',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    submissionDate: new Date('2026-02-10'),
    status: 'finalist',
    talentDescription: 'Runway modeling and spoken word poetry',
    socialLinks: {
      instagram: '@jameskiarie'
    }
  },
  {
    id: '3',
    name: 'Grace Njeri',
    age: 20,
    category: 'music-vocal',
    bio: 'Gospel singer with a voice that inspires and uplifts',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop',
    audioUrl: 'https://example.com/grace-performance.mp3',
    submissionDate: new Date('2026-02-20'),
    status: 'approved',
    talentDescription: 'Gospel and contemporary vocal performances'
  },
  {
    id: '4',
    name: 'Daniel Mutua',
    age: 19,
    category: 'dance-solo',
    bio: 'Hip-hop dancer bringing energy and creativity to every performance',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
    videoUrl: 'https://example.com/daniel-dance.mp4',
    submissionDate: new Date('2026-02-18'),
    status: 'approved',
    talentDescription: 'Contemporary and hip-hop dance fusion'
  },
  {
    id: '5',
    name: 'Lucy Wanjiru',
    age: 23,
    category: 'modelling-miss',
    bio: 'Advocate for sustainable fashion and environmental conservation',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop',
    submissionDate: new Date('2026-02-12'),
    status: 'finalist',
    talentDescription: 'Eco-fashion modeling and environmental advocacy',
    achievements: ['Environmental Youth Award 2025']
  },
  {
    id: '6',
    name: 'Patrick Kimathi',
    age: 28,
    category: 'comedy',
    bio: 'Stand-up comedian bringing laughter and joy to the community',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop',
    videoUrl: 'https://example.com/patrick-comedy.mp4',
    submissionDate: new Date('2026-02-22'),
    status: 'approved',
    talentDescription: 'Observational comedy and cultural humor'
  },
  {
    id: '7',
    name: 'Anne Wangari',
    age: 21,
    category: 'visual-arts',
    bio: 'Contemporary artist exploring Meru culture through vibrant paintings',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=600&fit=crop',
    submissionDate: new Date('2026-02-25'),
    status: 'approved',
    talentDescription: 'Acrylic paintings celebrating African heritage'
  },
  {
    id: '8',
    name: 'Victor Munyao',
    age: 15,
    category: 'youth-talent',
    bio: 'Young piano prodigy with a gift for classical music',
    location: 'Mitunguu',
    photoUrl: 'https://images.unsplash.com/photo-1504199367641-aba8151af406?w=400&h=600&fit=crop',
    audioUrl: 'https://example.com/victor-piano.mp3',
    submissionDate: new Date('2026-02-28'),
    status: 'approved',
    parentalConsent: true,
    talentDescription: 'Classical piano performances'
  }
];

// Mock judges data
export const mockJudges: Judge[] = [
  {
    id: 'j1',
    name: 'Dr. Mary Njoki',
    expertise: ['Fashion', 'Modelling', 'Design'],
    bio: 'International fashion consultant with 15 years of experience in the industry',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop',
    categories: ['modelling-mister', 'modelling-miss', 'fashion-design']
  },
  {
    id: 'j2',
    name: 'Prof. John Kamau',
    expertise: ['Music', 'Vocal Performance', 'Cultural Arts'],
    bio: 'Music professor and renowned vocal coach',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    categories: ['music-vocal', 'music-instrumental', 'cultural-heritage']
  },
  {
    id: 'j3',
    name: 'Sarah Muthoni',
    expertise: ['Dance', 'Choreography', 'Performance Arts'],
    bio: 'Professional choreographer and dance instructor',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop',
    categories: ['dance-solo', 'dance-group']
  },
  {
    id: 'j4',
    name: 'David Kimani',
    expertise: ['Drama', 'Comedy', 'Theatre Arts'],
    bio: 'Award-winning theatre director and actor',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop',
    categories: ['drama', 'comedy', 'spoken-word']
  }
];

// Mock events data
export const mockEvents: Event[] = [
  {
    id: 'e1',
    title: 'Grand Finale - Mitunguu Talent Show 2026',
    description: 'The ultimate showdown where all finalists compete for the crown',
    date: new Date('2026-04-15'),
    time: '18:00',
    venue: 'Mitunguu Community Center',
    type: 'finale',
    categories: ['modelling-mister', 'modelling-miss'],
    isLive: false,
    ticketsAvailable: true,
    ticketPrice: 500,
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop'
  },
  {
    id: 'e2',
    title: 'Open Auditions - All Categories',
    description: 'First round auditions open to all talent categories',
    date: new Date('2026-03-25'),
    time: '10:00',
    venue: 'Mitunguu Youth Hall',
    type: 'audition',
    categories: ['music-vocal', 'dance-solo', 'comedy', 'visual-arts'],
    isLive: false,
    ticketsAvailable: false
  },
  {
    id: 'e3',
    title: 'Live Performance Showcase',
    description: 'Watch our finalists perform live',
    date: new Date('2026-04-05'),
    time: '19:00',
    venue: 'Online',
    type: 'live-show',
    categories: ['modelling-mister', 'modelling-miss', 'music-vocal'],
    isLive: true,
    liveStreamUrl: 'https://youtube.com/live/mitunguu-talent',
    ticketsAvailable: false,
    imageUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&h=400&fit=crop'
  }
];

// Mock news articles
export const mockNews: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Meet Your Mister & Miss Mitunguu Finalists',
    content: 'We are thrilled to announce the finalists for this year\'s Mister and Miss Mitunguu competition...',
    excerpt: 'The finalists have been selected! Meet the incredible contestants competing for the crown.',
    author: 'Talent Show Team',
    publishDate: new Date('2026-03-15'),
    category: 'announcement',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=400&fit=crop',
    featured: true
  },
  {
    id: 'n2',
    title: '5 Tips for a Winning Audition',
    content: 'Preparing for your talent show audition? Here are expert tips to help you shine...',
    excerpt: 'Professional tips to help you deliver your best performance at auditions.',
    author: 'Dr. Mary Njoki',
    publishDate: new Date('2026-03-10'),
    category: 'tips',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=400&fit=crop',
    featured: false
  },
  {
    id: 'n3',
    title: 'Behind the Scenes: Meet Our Judges',
    content: 'Get to know the expert panel evaluating this year\'s talented contestants...',
    excerpt: 'An exclusive look at the professionals who will be judging the competition.',
    author: 'Media Team',
    publishDate: new Date('2026-03-05'),
    category: 'behind-scenes',
    featured: false
  }
];

// Mock sponsors
export const mockSponsors: Sponsor[] = [
  {
    id: 's1',
    name: 'Safaricom',
    logoUrl: 'https://logo.clearbit.com/safaricom.co.ke',
    tier: 'platinum',
    websiteUrl: 'https://safaricom.co.ke',
    description: 'Platinum Sponsor'
  },
  {
    id: 's2',
    name: 'KCB Bank',
    logoUrl: 'https://logo.clearbit.com/kcbgroup.com',
    tier: 'gold',
    websiteUrl: 'https://kcbgroup.com',
    description: 'Gold Sponsor'
  },
  {
    id: 's3',
    name: 'Equity Bank',
    logoUrl: 'https://logo.clearbit.com/equitybank.co.ke',
    tier: 'gold',
    websiteUrl: 'https://equitybank.co.ke',
    description: 'Gold Sponsor'
  },
  {
    id: 's4',
    name: 'Coca-Cola',
    logoUrl: 'https://logo.clearbit.com/coca-cola.com',
    tier: 'silver',
    websiteUrl: 'https://coca-cola.com',
    description: 'Silver Sponsor'
  }
];

// Mock voting config
export const mockVotingConfig: VotingConfig[] = [
  {
    category: 'modelling-mister',
    votingEnabled: true,
    votingStartDate: new Date('2026-03-01'),
    votingEndDate: new Date('2026-04-14'),
    audienceVoteWeight: 15,
    judgeVoteWeight: 85,
    maxVotesPerUser: 1
  },
  {
    category: 'modelling-miss',
    votingEnabled: true,
    votingStartDate: new Date('2026-03-01'),
    votingEndDate: new Date('2026-04-14'),
    audienceVoteWeight: 15,
    judgeVoteWeight: 85,
    maxVotesPerUser: 1
  }
];

// Mock site stats
export const mockSiteStats: SiteStats = {
  totalContestants: 127,
  totalVotes: 8543,
  totalCategories: 18,
  totalJudges: 12,
  activeEvents: 3,
  upcomingEventDate: new Date('2026-03-25')
};
