import mongoose, { Schema, Document } from 'mongoose';
import { z } from 'zod';

// User interface
export interface IUser extends Document {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  subscriptionStatus: 'guest' | 'premium';
  isAdmin: boolean;
  password?: string;
  googleId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// User schema
const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  firstName: { type: String },
  lastName: { type: String },
  profileImageUrl: { type: String },
  subscriptionStatus: { type: String, enum: ['guest', 'premium'], default: 'guest' },
  isAdmin: { type: Boolean, default: false },
  password: { type: String },
  googleId: { type: String },
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', userSchema);

// Team interface
export interface ITeam extends Document {
  _id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
  primaryColor?: string;
  createdAt: Date;
}

// Team schema
const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  shortName: { type: String, required: true },
  logoUrl: { type: String },
  primaryColor: { type: String },
}, { timestamps: true });

export const Team = mongoose.model<ITeam>('Team', teamSchema);

// Match interface
export interface IMatch extends Document {
  _id: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore?: number;
  awayScore?: number;
  matchDate: Date;
  status: 'scheduled' | 'live' | 'finished';
  competition: string;
  venue?: string;
  minute?: number;
  isLive: boolean;
  createdAt: Date;
}

// Match schema
const matchSchema = new Schema<IMatch>({
  homeTeamId: { type: String, required: true },
  awayTeamId: { type: String, required: true },
  homeScore: { type: Number },
  awayScore: { type: Number },
  matchDate: { type: Date, required: true },
  status: { type: String, enum: ['scheduled', 'live', 'finished'], default: 'scheduled' },
  competition: { type: String, required: true },
  venue: { type: String },
  minute: { type: Number },
  isLive: { type: Boolean, default: false },
}, { timestamps: true });

export const Match = mongoose.model<IMatch>('Match', matchSchema);

// News Article interface
export interface INewsArticle extends Document {
  _id: string;
  title: string;
  summary?: string;
  content?: string;
  category: 'breaking' | 'preview' | 'club' | 'transfer' | 'community';
  imageUrl?: string;
  author?: string;
  publishedAt: Date;
  createdAt: Date;
}

// News Article schema
const newsArticleSchema = new Schema<INewsArticle>({
  title: { type: String, required: true },
  summary: { type: String },
  content: { type: String },
  category: { type: String, enum: ['breaking', 'preview', 'club', 'transfer', 'community'], required: true },
  imageUrl: { type: String },
  author: { type: String },
  publishedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export const NewsArticle = mongoose.model<INewsArticle>('NewsArticle', newsArticleSchema);

// Video Content interface
export interface IVideoContent extends Document {
  _id: string;
  title: string;
  description?: string;
  type: 'replay' | 'highlight' | 'interview' | 'documentary';
  thumbnailUrl?: string;
  videoUrl?: string;
  duration?: string;
  matchId?: string;
  publishedAt: Date;
  createdAt: Date;
}

// Video Content schema
const videoContentSchema = new Schema<IVideoContent>({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['replay', 'highlight', 'interview', 'documentary'], required: true },
  thumbnailUrl: { type: String },
  videoUrl: { type: String },
  duration: { type: String },
  matchId: { type: String },
  publishedAt: { type: Date, default: Date.now },
}, { timestamps: true });

export const VideoContent = mongoose.model<IVideoContent>('VideoContent', videoContentSchema);

// Watch History interface
export interface IWatchHistory extends Document {
  _id: string;
  userId: string;
  videoId?: string;
  matchId?: string;
  watchedAt: Date;
}

// Watch History schema
const watchHistorySchema = new Schema<IWatchHistory>({
  userId: { type: String, required: true },
  videoId: { type: String },
  matchId: { type: String },
  watchedAt: { type: Date, default: Date.now },
});

export const WatchHistory = mongoose.model<IWatchHistory>('WatchHistory', watchHistorySchema);

// Bookmark interface
export interface IBookmark extends Document {
  _id: string;
  userId: string;
  contentId: string;
  contentType: 'video' | 'news' | 'match';
  createdAt: Date;
}

// Bookmark schema
const bookmarkSchema = new Schema<IBookmark>({
  userId: { type: String, required: true },
  contentId: { type: String, required: true },
  contentType: { type: String, enum: ['video', 'news', 'match'], required: true },
}, { timestamps: true });

export const Bookmark = mongoose.model<IBookmark>('Bookmark', bookmarkSchema);

// Admin Settings interface
export interface IAdminSettings extends Document {
  _id: string;
  siteName: string;
  siteDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  featuredMatchId?: string;
  featuredNewsIds: string[];
  featuredVideoIds: string[];
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  updatedAt: Date;
}

// Admin Settings schema
const adminSettingsSchema = new Schema<IAdminSettings>({
  siteName: { type: String, default: 'Scotland FC' },
  siteDescription: { type: String, default: 'Your All-Access Pass to SCOTLAND FC' },
  heroTitle: { type: String, default: 'Welcome to Scotland FC' },
  heroSubtitle: { type: String, default: 'Experience the passion, follow the journey' },
  featuredMatchId: { type: String },
  featuredNewsIds: [{ type: String }],
  featuredVideoIds: [{ type: String }],
  socialLinks: {
    facebook: { type: String },
    twitter: { type: String },
    instagram: { type: String },
    youtube: { type: String },
  },
}, { timestamps: true });

export const AdminSettings = mongoose.model<IAdminSettings>('AdminSettings', adminSettingsSchema);

// Export type aliases for backwards compatibility
export type UpsertUser = Partial<IUser>;
export type UserType = IUser;
export type TeamType = ITeam;
export type InsertTeam = Partial<ITeam>;
export type MatchType = IMatch;
export type InsertMatch = Partial<IMatch>;
export type NewsArticleType = INewsArticle;
export type InsertNewsArticle = Partial<INewsArticle>;
export type VideoContentType = IVideoContent;
export type InsertVideoContent = Partial<IVideoContent>;
export type WatchHistoryType = IWatchHistory;
export type InsertWatchHistory = Partial<IWatchHistory>;
export type BookmarkType = IBookmark;
export type InsertBookmark = Partial<IBookmark>;

// Zod schemas for validation
export const insertTeamSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  logoUrl: z.string().optional(),
  primaryColor: z.string().optional(),
});

export const insertMatchSchema = z.object({
  homeTeamId: z.string(),
  awayTeamId: z.string(),
  homeScore: z.number().optional(),
  awayScore: z.number().optional(),
  matchDate: z.date(),
  status: z.enum(['scheduled', 'live', 'finished']).optional(),
  competition: z.string(),
  venue: z.string().optional(),
  minute: z.number().optional(),
  isLive: z.boolean().optional(),
});

export const insertNewsArticleSchema = z.object({
  title: z.string(),
  summary: z.string().optional(),
  content: z.string().optional(),
  category: z.enum(['breaking', 'preview', 'club', 'transfer', 'community']),
  imageUrl: z.string().optional(),
  author: z.string().optional(),
});

export const insertVideoContentSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  type: z.enum(['replay', 'highlight', 'interview', 'documentary']),
  thumbnailUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  duration: z.string().optional(),
  matchId: z.string().optional(),
});

export const insertWatchHistorySchema = z.object({
  userId: z.string(),
  videoId: z.string().optional(),
  matchId: z.string().optional(),
});

export const insertBookmarkSchema = z.object({
  userId: z.string(),
  contentId: z.string(),
  contentType: z.enum(['video', 'news', 'match']),
});
