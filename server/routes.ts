import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReviewSchema, insertEmailSubscriptionSchema, insertAgentRequestSchema, insertContactClickSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await storage.seedAgents();

  app.get("/api/agents", async (req, res) => {
    try {
      const agents = await storage.getAllAgents();
      res.json(agents);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch agents" });
    }
  });

  app.get("/api/agents/:id", async (req, res) => {
    try {
      const agent = await storage.getAgentById(req.params.id);
      if (!agent) {
        return res.status(404).json({ message: "Agent not found" });
      }
      res.json(agent);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch agent" });
    }
  });

  app.get("/api/agents/category/:category", async (req, res) => {
    try {
      const agents = await storage.getAgentsByCategory(req.params.category);
      res.json(agents);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch agents by category" });
    }
  });

  app.get("/api/agents/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getReviewsByAgentId(req.params.id);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.post("/api/agents/:id/reviews", async (req, res) => {
    try {
      const result = insertReviewSchema.safeParse({
        ...req.body,
        agentId: req.params.id,
      });
      
      if (!result.success) {
        return res.status(400).json({ message: "Invalid review data", errors: result.error.errors });
      }
      
      const review = await storage.createReview(result.data);
      res.status(201).json(review);
    } catch (error) {
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  app.post("/api/email-subscriptions", async (req, res) => {
    try {
      const result = insertEmailSubscriptionSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ message: "Invalid email", errors: result.error.errors });
      }
      
      const subscription = await storage.createEmailSubscription(result.data);
      res.status(201).json(subscription);
    } catch (error: any) {
      if (error.code === '23505') {
        return res.status(409).json({ message: "Email already subscribed" });
      }
      res.status(500).json({ message: "Failed to subscribe" });
    }
  });

  app.post("/api/agent-requests", async (req, res) => {
    try {
      const result = insertAgentRequestSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ message: "Invalid request data", errors: result.error.errors });
      }
      
      const agentRequest = await storage.createAgentRequest(result.data);
      res.status(201).json(agentRequest);
    } catch (error) {
      res.status(500).json({ message: "Failed to submit request" });
    }
  });

  app.post("/api/contact-clicks", async (req, res) => {
    try {
      const result = insertContactClickSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ message: "Invalid click data", errors: result.error.errors });
      }
      
      const click = await storage.createContactClick(result.data);
      res.status(201).json(click);
    } catch (error) {
      res.status(500).json({ message: "Failed to track click" });
    }
  });

  return httpServer;
}
