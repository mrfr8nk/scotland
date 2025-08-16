import {
  User,
  Team,
  Match,
  NewsArticle,
  VideoContent,
  WatchHistory,
  Bookmark,
  AdminSettings,
  type IUser,
  type UpsertUser,
  type TeamType,
  type InsertTeam,
  type MatchType,
  type InsertMatch,
  type NewsArticleType,
  type InsertNewsArticle,
  type VideoContentType,
  type InsertVideoContent,
  type WatchHistoryType,
  type InsertWatchHistory,
  type BookmarkType,
  type InsertBookmark,
  type IAdminSettings,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<IUser | null>;
  getUserByEmail(email: string): Promise<IUser | null>;
  getUserByGoogleId(googleId: string): Promise<IUser | null>;
  createUser(user: UpsertUser): Promise<IUser>;
  updateUser(id: string, user: Partial<UpsertUser>): Promise<IUser | null>;
  upsertUser(user: UpsertUser): Promise<IUser>;
  
  // Team operations
  getTeams(): Promise<TeamType[]>;
  getTeam(id: string): Promise<TeamType | null>;
  createTeam(team: InsertTeam): Promise<TeamType>;
  updateTeam(id: string, team: Partial<InsertTeam>): Promise<TeamType | null>;
  deleteTeam(id: string): Promise<void>;
  
  // Match operations
  getMatches(): Promise<MatchType[]>;
  getLiveMatches(): Promise<MatchType[]>;
  getUpcomingMatches(): Promise<MatchType[]>;
  getRecentMatches(): Promise<MatchType[]>;
  getMatch(id: string): Promise<MatchType | null>;
  createMatch(match: InsertMatch): Promise<MatchType>;
  updateMatch(id: string, match: Partial<InsertMatch>): Promise<MatchType | null>;
  deleteMatch(id: string): Promise<void>;
  
  // News operations
  getNewsArticles(): Promise<NewsArticleType[]>;
  getNewsArticlesByCategory(category: string): Promise<NewsArticleType[]>;
  getNewsArticle(id: string): Promise<NewsArticleType | null>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticleType>;
  updateNewsArticle(id: string, article: Partial<InsertNewsArticle>): Promise<NewsArticleType | null>;
  deleteNewsArticle(id: string): Promise<void>;
  
  // Video content operations
  getVideoContent(): Promise<VideoContentType[]>;
  getVideoContentByType(type: string): Promise<VideoContentType[]>;
  getVideoContentByMatch(matchId: string): Promise<VideoContentType[]>;
  getVideoById(id: string): Promise<VideoContentType | null>;
  createVideoContent(video: InsertVideoContent): Promise<VideoContentType>;
  updateVideoContent(id: string, video: Partial<InsertVideoContent>): Promise<VideoContentType | null>;
  deleteVideoContent(id: string): Promise<void>;
  
  // User activity operations
  getUserWatchHistory(userId: string): Promise<WatchHistoryType[]>;
  addToWatchHistory(history: InsertWatchHistory): Promise<WatchHistoryType>;
  getUserBookmarks(userId: string): Promise<BookmarkType[]>;
  addBookmark(bookmark: InsertBookmark): Promise<BookmarkType>;
  removeBookmark(userId: string, contentId: string): Promise<void>;
  
  // Admin operations
  getAdminSettings(): Promise<IAdminSettings | null>;
  updateAdminSettings(settings: Partial<IAdminSettings>): Promise<IAdminSettings>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<IUser | null> {
    return await User.findById(id);
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    return await User.findOne({ email });
  }

  async getUserByGoogleId(googleId: string): Promise<IUser | null> {
    return await User.findOne({ googleId });
  }

  async createUser(userData: UpsertUser): Promise<IUser> {
    const user = new User(userData);
    return await user.save();
  }

  async updateUser(id: string, userData: Partial<UpsertUser>): Promise<IUser | null> {
    return await User.findByIdAndUpdate(id, userData, { new: true });
  }

  async upsertUser(userData: UpsertUser): Promise<IUser> {
    if (userData.email) {
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        Object.assign(existingUser, userData);
        return await existingUser.save();
      }
    }
    const user = new User(userData);
    return await user.save();
  }

  // Team operations
  async getTeams(): Promise<TeamType[]> {
    return await Team.find().sort({ createdAt: -1 });
  }

  async getTeam(id: string): Promise<TeamType | null> {
    return await Team.findById(id);
  }

  async createTeam(teamData: InsertTeam): Promise<TeamType> {
    const team = new Team(teamData);
    return await team.save();
  }

  async updateTeam(id: string, teamData: Partial<InsertTeam>): Promise<TeamType | null> {
    return await Team.findByIdAndUpdate(id, teamData, { new: true });
  }

  async deleteTeam(id: string): Promise<void> {
    await Team.findByIdAndDelete(id);
  }

  // Match operations
  async getMatches(): Promise<MatchType[]> {
    return await Match.find().sort({ matchDate: -1 });
  }

  async getLiveMatches(): Promise<MatchType[]> {
    return await Match.find({ isLive: true });
  }

  async getUpcomingMatches(): Promise<MatchType[]> {
    return await Match.find({ status: 'scheduled' }).sort({ matchDate: 1 });
  }

  async getRecentMatches(): Promise<MatchType[]> {
    return await Match.find({ status: 'finished' })
      .sort({ matchDate: -1 })
      .limit(10);
  }

  async getMatch(id: string): Promise<MatchType | null> {
    return await Match.findById(id);
  }

  async createMatch(matchData: InsertMatch): Promise<MatchType> {
    const match = new Match(matchData);
    return await match.save();
  }

  async updateMatch(id: string, matchData: Partial<InsertMatch>): Promise<MatchType | null> {
    return await Match.findByIdAndUpdate(id, matchData, { new: true });
  }

  async deleteMatch(id: string): Promise<void> {
    await Match.findByIdAndDelete(id);
  }

  // News operations
  async getNewsArticles(): Promise<NewsArticleType[]> {
    return await NewsArticle.find().sort({ publishedAt: -1 });
  }

  async getNewsArticlesByCategory(category: string): Promise<NewsArticleType[]> {
    return await NewsArticle.find({ category }).sort({ publishedAt: -1 });
  }

  async getNewsArticle(id: string): Promise<NewsArticleType | null> {
    return await NewsArticle.findById(id);
  }

  async createNewsArticle(articleData: InsertNewsArticle): Promise<NewsArticleType> {
    const article = new NewsArticle(articleData);
    return await article.save();
  }

  async updateNewsArticle(id: string, articleData: Partial<InsertNewsArticle>): Promise<NewsArticleType | null> {
    return await NewsArticle.findByIdAndUpdate(id, articleData, { new: true });
  }

  async deleteNewsArticle(id: string): Promise<void> {
    await NewsArticle.findByIdAndDelete(id);
  }

  // Video content operations
  async getVideoContent(): Promise<VideoContentType[]> {
    return await VideoContent.find().sort({ publishedAt: -1 });
  }

  async getVideoContentByType(type: string): Promise<VideoContentType[]> {
    return await VideoContent.find({ type }).sort({ publishedAt: -1 });
  }

  async getVideoContentByMatch(matchId: string): Promise<VideoContentType[]> {
    return await VideoContent.find({ matchId }).sort({ publishedAt: -1 });
  }

  async getVideoById(id: string): Promise<VideoContentType | null> {
    return await VideoContent.findById(id);
  }

  async createVideoContent(videoData: InsertVideoContent): Promise<VideoContentType> {
    const video = new VideoContent(videoData);
    return await video.save();
  }

  async updateVideoContent(id: string, videoData: Partial<InsertVideoContent>): Promise<VideoContentType | null> {
    return await VideoContent.findByIdAndUpdate(id, videoData, { new: true });
  }

  async deleteVideoContent(id: string): Promise<void> {
    await VideoContent.findByIdAndDelete(id);
  }

  // User activity operations
  async getUserWatchHistory(userId: string): Promise<WatchHistoryType[]> {
    return await WatchHistory.find({ userId }).sort({ watchedAt: -1 });
  }

  async addToWatchHistory(historyData: InsertWatchHistory): Promise<WatchHistoryType> {
    const history = new WatchHistory(historyData);
    return await history.save();
  }

  async getUserBookmarks(userId: string): Promise<BookmarkType[]> {
    return await Bookmark.find({ userId }).sort({ createdAt: -1 });
  }

  async addBookmark(bookmarkData: InsertBookmark): Promise<BookmarkType> {
    const bookmark = new Bookmark(bookmarkData);
    return await bookmark.save();
  }

  async removeBookmark(userId: string, contentId: string): Promise<void> {
    await Bookmark.findOneAndDelete({ userId, contentId });
  }

  // Admin operations
  async getAdminSettings(): Promise<IAdminSettings | null> {
    let settings = await AdminSettings.findOne();
    if (!settings) {
      settings = new AdminSettings({});
      await settings.save();
    }
    return settings;
  }

  async updateAdminSettings(settingsData: Partial<IAdminSettings>): Promise<IAdminSettings> {
    let settings = await AdminSettings.findOne();
    if (!settings) {
      settings = new AdminSettings(settingsData);
    } else {
      Object.assign(settings, settingsData);
    }
    return await settings.save();
  }
}

export const storage = new DatabaseStorage();
