import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, requireAuth, requireAdmin } from "./auth";
import { 
  insertTeamSchema,
  insertMatchSchema,
  insertNewsArticleSchema,
  insertVideoContentSchema,
  insertWatchHistorySchema,
  insertBookmarkSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Public routes (no auth required)
  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
  });

  // Team routes
  app.get('/api/teams', async (req, res) => {
    try {
      const teams = await storage.getTeams();
      res.json(teams);
    } catch (error) {
      console.error("Error fetching teams:", error);
      res.status(500).json({ message: "Failed to fetch teams" });
    }
  });

  app.get('/api/teams/:id', async (req, res) => {
    try {
      const team = await storage.getTeam(req.params.id);
      if (!team) {
        return res.status(404).json({ message: "Team not found" });
      }
      res.json(team);
    } catch (error) {
      console.error("Error fetching team:", error);
      res.status(500).json({ message: "Failed to fetch team" });
    }
  });

  // Match routes
  app.get('/api/matches', async (req, res) => {
    try {
      const matches = await storage.getMatches();
      res.json(matches);
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  app.get('/api/matches/live', async (req, res) => {
    try {
      const liveMatches = await storage.getLiveMatches();
      res.json(liveMatches);
    } catch (error) {
      console.error("Error fetching live matches:", error);
      res.status(500).json({ message: "Failed to fetch live matches" });
    }
  });

  app.get('/api/matches/upcoming', async (req, res) => {
    try {
      const upcomingMatches = await storage.getUpcomingMatches();
      res.json(upcomingMatches);
    } catch (error) {
      console.error("Error fetching upcoming matches:", error);
      res.status(500).json({ message: "Failed to fetch upcoming matches" });
    }
  });

  app.get('/api/matches/recent', async (req, res) => {
    try {
      const recentMatches = await storage.getRecentMatches();
      res.json(recentMatches);
    } catch (error) {
      console.error("Error fetching recent matches:", error);
      res.status(500).json({ message: "Failed to fetch recent matches" });
    }
  });

  // News routes
  app.get('/api/news', async (req, res) => {
    try {
      const { category } = req.query;
      let news;
      if (category && typeof category === 'string') {
        news = await storage.getNewsArticlesByCategory(category);
      } else {
        news = await storage.getNewsArticles();
      }
      res.json(news);
    } catch (error) {
      console.error("Error fetching news:", error);
      res.status(500).json({ message: "Failed to fetch news" });
    }
  });

  app.get('/api/news/:id', async (req, res) => {
    try {
      const article = await storage.getNewsArticle(req.params.id);
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ message: "Failed to fetch article" });
    }
  });

  // Video content routes
  app.get('/api/videos', async (req, res) => {
    try {
      const { type, matchId } = req.query;
      let videos;
      if (type && typeof type === 'string') {
        videos = await storage.getVideoContentByType(type);
      } else if (matchId && typeof matchId === 'string') {
        videos = await storage.getVideoContentByMatch(matchId);
      } else {
        videos = await storage.getVideoContent();
      }
      res.json(videos);
    } catch (error) {
      console.error("Error fetching videos:", error);
      res.status(500).json({ message: "Failed to fetch videos" });
    }
  });

  // User activity routes (protected)
  app.get('/api/user/watch-history', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user._id;
      const history = await storage.getUserWatchHistory(userId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching watch history:", error);
      res.status(500).json({ message: "Failed to fetch watch history" });
    }
  });

  app.post('/api/user/watch-history', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user._id;
      const historyData = { ...req.body, userId };
      const validatedData = insertWatchHistorySchema.parse(historyData);
      const history = await storage.addToWatchHistory(validatedData);
      res.json(history);
    } catch (error) {
      console.error("Error adding to watch history:", error);
      res.status(500).json({ message: "Failed to add to watch history" });
    }
  });

  app.get('/api/user/bookmarks', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user._id;
      const bookmarks = await storage.getUserBookmarks(userId);
      res.json(bookmarks);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      res.status(500).json({ message: "Failed to fetch bookmarks" });
    }
  });

  app.post('/api/user/bookmarks', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user._id;
      const bookmarkData = { ...req.body, userId };
      const validatedData = insertBookmarkSchema.parse(bookmarkData);
      const bookmark = await storage.addBookmark(validatedData);
      res.json(bookmark);
    } catch (error) {
      console.error("Error adding bookmark:", error);
      res.status(500).json({ message: "Failed to add bookmark" });
    }
  });

  app.delete('/api/user/bookmarks/:contentId', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user._id;
      const { contentId } = req.params;
      await storage.removeBookmark(userId, contentId);
      res.json({ message: "Bookmark removed" });
    } catch (error) {
      console.error("Error removing bookmark:", error);
      res.status(500).json({ message: "Failed to remove bookmark" });
    }
  });

  // Admin routes
  app.get('/api/admin/settings', requireAdmin, async (req, res) => {
    try {
      const settings = await storage.getAdminSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching admin settings:", error);
      res.status(500).json({ message: "Failed to fetch admin settings" });
    }
  });

  app.put('/api/admin/settings', requireAdmin, async (req, res) => {
    try {
      const settings = await storage.updateAdminSettings(req.body);
      res.json(settings);
    } catch (error) {
      console.error("Error updating admin settings:", error);
      res.status(500).json({ message: "Failed to update admin settings" });
    }
  });

  app.post('/api/admin/teams', requireAdmin, async (req, res) => {
    try {
      const validatedData = insertTeamSchema.parse(req.body);
      const team = await storage.createTeam(validatedData);
      res.json(team);
    } catch (error) {
      console.error("Error creating team:", error);
      res.status(500).json({ message: "Failed to create team" });
    }
  });

  app.post('/api/admin/matches', requireAdmin, async (req, res) => {
    try {
      const validatedData = insertMatchSchema.parse(req.body);
      const match = await storage.createMatch(validatedData);
      res.json(match);
    } catch (error) {
      console.error("Error creating match:", error);
      res.status(500).json({ message: "Failed to create match" });
    }
  });

  app.post('/api/admin/news', requireAdmin, async (req, res) => {
    try {
      const validatedData = insertNewsArticleSchema.parse(req.body);
      const article = await storage.createNewsArticle(validatedData);
      res.json(article);
    } catch (error) {
      console.error("Error creating news article:", error);
      res.status(500).json({ message: "Failed to create news article" });
    }
  });

  app.post('/api/admin/videos', requireAdmin, async (req, res) => {
    try {
      const validatedData = insertVideoContentSchema.parse(req.body);
      const video = await storage.createVideoContent(validatedData);
      res.json(video);
    } catch (error) {
      console.error("Error creating video content:", error);
      res.status(500).json({ message: "Failed to create video content" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
