export enum Tab {
  Home = 'home',
  About = 'about',
  Hobbies = 'hobbies'
}

export enum HobbySubTab {
  Badminton = 'badminton',
  Gaming = 'gaming'
}

export interface GearItem {
  id: string;
  name: string;
  type: 'racket' | 'string' | 'shoes' | 'shuttle';
  brand: string;
  specs: string;
  color: string;
  description: string;
}

export interface BadmintonRival {
  id: string;
  name: string;
  country: string;
  discipline: string;
  avatarUrl: string;
  winRate: number;
  h2hRecord: { wins: number; losses: number };
  recentMatch: string;
}

export interface SteamGame {
  id: string;
  title: string;
  hoursPlayed: number;
  lastPlayed: string;
  achievementsUnlocked: number;
  achievementsTotal: number;
  statusText: string;
  bannerColor: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  role: string;
  desc: string;
  tags: string[];
}
