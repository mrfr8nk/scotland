import {
  users,
  teams,
  matches,
  newsArticles,
  videoContent,
  watchHistory,
  bookmarks,
  type User,
  type UpsertUser,
  type Team,
  type InsertTeam,
  type Match,
  type InsertMatch,
  type NewsArticle,
  type InsertNewsArticle,
  type VideoContent,
  type InsertVideoContent,
  type WatchHistory,
  type InsertWatchHistory,
  type Bookmark,
  type InsertBookmark,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Team operations
  getTeams(): Promise<Team[]>;
  getTeam(id: string): Promise<Team | undefined>;
  createTeam(team: InsertTeam): Promise<Team>;
  
  // Match operations
  getMatches(): Promise<Match[]>;
  getLiveMatches(): Promise<Match[]>;
  getUpcomingMatches(): Promise<Match[]>;
  getRecentMatches(): Promise<Match[]>;
  getMatch(id: string): Promise<Match | undefined>;
  createMatch(match: InsertMatch): Promise<Match>;
  updateMatch(id: string, match: Partial<InsertMatch>): Promise<Match>;
  
  // News operations
  getNewsArticles(): Promise<NewsArticle[]>;
  getNewsArticlesByCategory(category: string): Promise<NewsArticle[]>;
  getNewsArticle(id: string): Promise<NewsArticle | undefined>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle>;
  
  // Video content operations
  getVideoContent(): Promise<VideoContent[]>;
  getVideoContentByType(type: string): Promise<VideoContent[]>;
  getVideoContentByMatch(matchId: string): Promise<VideoContent[]>;
  getVideoContent(id: string): Promise<VideoContent | undefined>;
  createVideoContent(video: InsertVideoContent): Promise<VideoContent>;
  
  // User activity operations
  getUserWatchHistory(userId: string): Promise<WatchHistory[]>;
  addToWatchHistory(history: InsertWatchHistory): Promise<WatchHistory>;
  getUserBookmarks(userId: string): Promise<Bookmark[]>;
  addBookmark(bookmark: InsertBookmark): Promise<Bookmark>;
  removeBookmark(userId: string, contentId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Team operations
  async getTeams(): Promise<Team[]> {
    return await db.select().from(teams);
  }

  async getTeam(id: string): Promise<Team | undefined> {
    const [team] = await db.select().from(teams).where(eq(teams.id, id));
    return team;
  }

  async createTeam(team: InsertTeam): Promise<Team> {
    const [newTeam] = await db.insert(teams).values(team).returning();
    return newTeam;
  }

  // Match operations
  async getMatches(): Promise<Match[]> {
    return await db.select().from(matches).orderBy(desc(matches.matchDate));
  }

  async getLiveMatches(): Promise<Match[]> {
    return await db.select().from(matches).where(eq(matches.isLive, true));
  }

  async getUpcomingMatches(): Promise<Match[]> {
    return await db.select().from(matches).where(eq(matches.status, 'scheduled')).orderBy(matches.matchDate);
  }

  async getRecentMatches(): Promise<Match[]> {
    return await db.select().from(matches).where(eq(matches.status, 'finished')).orderBy(desc(matches.matchDate)).limit(10);
  }

  async getMatch(id: string): Promise<Match | undefined> {
    const [match] = await db.select().from(matches).where(eq(matches.id, id));
    return match;
  }

  async createMatch(match: InsertMatch): Promise<Match> {
    const [newMatch] = await db.insert(matches).values(match).returning();
    return newMatch;
  }

  async updateMatch(id: string, matchData: Partial<InsertMatch>): Promise<Match> {
    const [updatedMatch] = await db
      .update(matches)
      .set(matchData)
      .where(eq(matches.id, id))
      .returning();
    return updatedMatch;
  }

  // News operations
  async getNewsArticles(): Promise<NewsArticle[]> {
    return await db.select().from(newsArticles).orderBy(desc(newsArticles.publishedAt));
  }

  async getNewsArticlesByCategory(category: string): Promise<NewsArticle[]> {
    return await db.select().from(newsArticles)
      .where(eq(newsArticles.category, category))
      .orderBy(desc(newsArticles.publishedAt));
  }

  async getNewsArticle(id: string): Promise<NewsArticle | undefined> {
    const [article] = await db.select().from(newsArticles).where(eq(newsArticles.id, id));
    return article;
  }

  async createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle> {
    const [newArticle] = await db.insert(newsArticles).values(article).returning();
    return newArticle;
  }

  // Video content operations
  async getVideoContent(): Promise<VideoContent[]> {
    return await db.select().from(videoContent).orderBy(desc(videoContent.publishedAt));
  }

  async getVideoContentByType(type: string): Promise<VideoContent[]> {
    return await db.select().from(videoContent)
      .where(eq(videoContent.type, type))
      .orderBy(desc(videoContent.publishedAt));
  }

  async getVideoContentByMatch(matchId: string): Promise<VideoContent[]> {
    return await db.select().from(videoContent)
      .where(eq(videoContent.matchId, matchId))
      .orderBy(desc(videoContent.publishedAt));
  }

  async getVideoContent(id: string): Promise<VideoContent | undefined> {
    const [video] = await db.select().from(videoContent).where(eq(videoContent.id, id));
    return video;
  }

  async createVideoContent(video: InsertVideoContent): Promise<VideoContent> {
    const [newVideo] = await db.insert(videoContent).values(video).returning();
    return newVideo;
  }

  // User activity operations
  async getUserWatchHistory(userId: string): Promise<WatchHistory[]> {
    return await db.select().from(watchHistory)
      .where(eq(watchHistory.userId, userId))
      .orderBy(desc(watchHistory.watchedAt));
  }

  async addToWatchHistory(history: InsertWatchHistory): Promise<WatchHistory> {
    const [newHistory] = await db.insert(watchHistory).values(history).returning();
    return newHistory;
  }

  async getUserBookmarks(userId: string): Promise<Bookmark[]> {
    return await db.select().from(bookmarks)
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));
  }

  async addBookmark(bookmark: InsertBookmark): Promise<Bookmark> {
    const [newBookmark] = await db.insert(bookmarks).values(bookmark).returning();
    return newBookmark;
  }

  async removeBookmark(userId: string, contentId: string): Promise<void> {
    await db.delete(bookmarks)
      .where(and(eq(bookmarks.userId, userId), eq(bookmarks.contentId, contentId)));
  }
}

export const storage = new DatabaseStorage();
