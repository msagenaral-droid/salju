export type TimeRange = '7d' | '30d' | '90d' | '1y';

export interface InstagramAccount {
  id: string;
  handle: string;
  name: string;
  avatar: string;
  category: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  mediaCount: number;
  verified: boolean;
  website: string;
}

export interface MetricSummary {
  value: number;
  change: number; // percentage change vs previous period
  trend: 'up' | 'down' | 'neutral';
}

export interface AccountAnalytics {
  timeRange: TimeRange;
  totalFollowers: MetricSummary;
  accountsReached: MetricSummary;
  accountsEngaged: MetricSummary;
  totalImpressions: MetricSummary;
  profileVisits: MetricSummary;
  websiteClicks: MetricSummary;
  
  followerGrowthHistory: {
    date: string;
    followers: number;
    gained: number;
    lost: number;
  }[];
  
  engagementHistory: {
    date: string;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
  }[];
  
  demographics: {
    gender: { male: number; female: number; custom: number };
    ageGroups: { range: string; percentage: number }[];
    topCities: { city: string; country: string; percentage: number }[];
    topCountries: { country: string; percentage: number }[];
  };

  bestTimesToPost: {
    day: string; // Mon, Tue...
    hours: number[]; // 24-hour array of activity intensity (0-100)
  }[];

  contentFormatPerformance: {
    format: 'Carousel' | 'Reel' | 'Single Image' | 'Story';
    avgEngagement: number;
    avgReach: number;
    postCount: number;
  }[];
}

export interface PostComment {
  id: string;
  username: string;
  userAvatar: string;
  text: string;
  timestamp: string;
  likes: number;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface InstagramPost {
  id: string;
  accountHandle: string;
  type: 'image' | 'carousel' | 'reel';
  mediaUrl: string;
  additionalMedia?: string[]; // for carousels
  caption: string;
  hashtags: string[];
  postedAt: string; // ISO date or formatted
  status: 'published' | 'scheduled' | 'draft';
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  reach: number;
  impressions: number;
  engagementRate: number;
  pinned?: boolean;
  comments?: PostComment[];
  // Reel specific metrics
  reelMetrics?: {
    playCount: number;
    avgWatchTime: string; // e.g., "14.2s"
    completionRate: number; // percentage
    audioName: string;
  };
}

export interface DirectMessage {
  id: string;
  senderName: string;
  senderHandle: string;
  senderAvatar: string;
  category: 'primary' | 'general' | 'requests';
  tag?: 'Lead' | 'VIP' | 'Collab' | 'Support' | 'General';
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: {
    id: string;
    sender: 'user' | 'contact';
    text: string;
    timestamp: string;
  }[];
}

export interface AICaptionRequest {
  topic: string;
  tone: string; // professional, casual, witty, poetic, salesy
  niche: string;
  includeEmoji: boolean;
  includeHashtags: boolean;
  callToAction: string;
}

export interface AICaptionResponse {
  caption: string;
  hashtags: string[];
  ctaSuggestion: string;
}

export interface AIAuditReport {
  overallScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  growthRecommendations: {
    category: string;
    actionItem: string;
    expectedImpact: 'High' | 'Medium' | 'Low';
  }[];
  trendingHashtags: string[];
}
