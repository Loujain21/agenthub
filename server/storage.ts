import {
  type User,
  type InsertUser,
  type Agent,
  type InsertAgent,
  type Review,
  type InsertReview,
  type EmailSubscription,
  type InsertEmailSubscription,
  type AgentRequest,
  type InsertAgentRequest,
  type ContactClick,
  type InsertContactClick,
  users,
  agents,
  reviews,
  emailSubscriptions,
  agentRequests,
  contactClicks,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllAgents(): Promise<Agent[]>;
  getAgentById(id: string): Promise<Agent | undefined>;
  getAgentsByCategory(category: string): Promise<Agent[]>;
  getReviewsByAgentId(agentId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  createEmailSubscription(subscription: InsertEmailSubscription): Promise<EmailSubscription>;
  createAgentRequest(request: InsertAgentRequest): Promise<AgentRequest>;
  createContactClick(click: InsertContactClick): Promise<ContactClick>;
  seedAgents(): Promise<void>;
}

const sampleAgents: InsertAgent[] = [
  {
    name: "ChatGPT",
    description: "OpenAI's flagship conversational AI assistant. Capable of answering questions, writing content, coding assistance, and creative tasks. Powered by GPT-4 with enhanced reasoning and knowledge capabilities.",
    category: "productivity",
    price: 20,
    pricingModel: "monthly",
    rating: 4.9,
    usageCount: 100000000,
    features: ["Conversational AI", "Code Generation", "Content Writing", "Image Analysis", "Web Browsing"],
    iconType: "brain",
    websiteUrl: "https://chat.openai.com",
  },
  {
    name: "Claude",
    description: "Anthropic's advanced AI assistant known for nuanced understanding, thoughtful responses, and strong reasoning capabilities. Excels at analysis, writing, and complex problem-solving tasks.",
    category: "productivity",
    price: 20,
    pricingModel: "monthly",
    rating: 4.8,
    usageCount: 50000000,
    features: ["Long Context", "Code Analysis", "Research Assistance", "Document Processing", "Thoughtful Reasoning"],
    iconType: "bot",
    websiteUrl: "https://claude.ai",
  },
  {
    name: "Midjourney",
    description: "Leading AI image generation platform creating stunning, artistic visuals from text descriptions. Known for its distinctive aesthetic style and high-quality outputs perfect for creative professionals.",
    category: "creative",
    price: 30,
    pricingModel: "monthly",
    rating: 4.7,
    usageCount: 15000000,
    features: ["Text-to-Image", "Style Variations", "High Resolution", "Artistic Styles", "Image Remix"],
    iconType: "wand",
    websiteUrl: "https://www.midjourney.com",
  },
  {
    name: "Perplexity AI",
    description: "AI-powered research and answer engine that provides accurate, cited responses by searching the internet in real-time. Perfect for research, fact-checking, and staying informed.",
    category: "research",
    price: 20,
    pricingModel: "monthly",
    rating: 4.6,
    usageCount: 10000000,
    features: ["Real-time Search", "Source Citations", "Follow-up Questions", "Academic Research", "Multi-source Synthesis"],
    iconType: "lightbulb",
    websiteUrl: "https://www.perplexity.ai",
  },
  {
    name: "Runway ML",
    description: "Professional AI video generation and editing platform. Create, edit, and enhance videos using cutting-edge generative AI tools designed for filmmakers and content creators.",
    category: "creative",
    price: 95,
    pricingModel: "monthly",
    rating: 4.5,
    usageCount: 2000000,
    features: ["Text-to-Video", "Video Editing", "Motion Brush", "Background Removal", "Gen-3 Alpha"],
    iconType: "sparkles",
    websiteUrl: "https://runwayml.com",
  },
  {
    name: "Copy.ai",
    description: "AI-powered copywriting assistant for marketing teams. Generate blog posts, social media content, ad copy, and marketing materials in seconds with professional quality.",
    category: "marketing",
    price: 49,
    pricingModel: "monthly",
    rating: 4.4,
    usageCount: 5000000,
    features: ["Blog Writing", "Ad Copy", "Social Posts", "Email Marketing", "Brand Voice"],
    iconType: "rocket",
    websiteUrl: "https://www.copy.ai",
  },
  {
    name: "Jasper AI",
    description: "Enterprise-grade AI content platform for marketing and sales teams. Create on-brand content at scale with advanced templates, brand voice training, and team collaboration features.",
    category: "marketing",
    price: 49,
    pricingModel: "monthly",
    rating: 4.5,
    usageCount: 3000000,
    features: ["Brand Voice", "Content Templates", "Team Collaboration", "SEO Integration", "Campaign Manager"],
    iconType: "zap",
    websiteUrl: "https://www.jasper.ai",
  },
  {
    name: "Synthesia",
    description: "Create professional AI-generated videos with realistic avatars and voices. Perfect for training videos, marketing content, and presentations without cameras or studios.",
    category: "creative",
    price: 89,
    pricingModel: "monthly",
    rating: 4.6,
    usageCount: 1500000,
    features: ["AI Avatars", "Text-to-Speech", "Multi-language", "Custom Avatars", "Video Templates"],
    iconType: "cpu",
    websiteUrl: "https://www.synthesia.io",
  },
  {
    name: "Descript",
    description: "All-in-one audio and video editing platform powered by AI. Edit media by editing text, remove filler words, and generate voice clones for seamless content creation.",
    category: "creative",
    price: 24,
    pricingModel: "monthly",
    rating: 4.7,
    usageCount: 2500000,
    features: ["Transcription", "Filler Word Removal", "Voice Cloning", "Screen Recording", "Overdub"],
    iconType: "network",
    websiteUrl: "https://www.descript.com",
  },
  {
    name: "Notion AI",
    description: "AI assistant integrated directly into Notion workspace. Generate content, summarize documents, brainstorm ideas, and automate tasks within your existing workflow.",
    category: "productivity",
    price: 10,
    pricingModel: "monthly",
    rating: 4.5,
    usageCount: 8000000,
    features: ["Document Summaries", "Writing Assistance", "Task Automation", "Brainstorming", "Q&A"],
    iconType: "circuit",
    websiteUrl: "https://www.notion.so/product/ai",
  },
];

const sampleReviews: { agentName: string; review: Omit<InsertReview, "agentId"> }[] = [
  {
    agentName: "ChatGPT",
    review: {
      authorName: "Alex M.",
      rating: 5,
      comment: "ChatGPT has revolutionized how I work. From coding help to content writing, it handles everything brilliantly.",
    },
  },
  {
    agentName: "ChatGPT",
    review: {
      authorName: "Sarah K.",
      rating: 5,
      comment: "The GPT-4 upgrade made a huge difference. Much more accurate and helpful than before.",
    },
  },
  {
    agentName: "Claude",
    review: {
      authorName: "Michael R.",
      rating: 5,
      comment: "Claude's ability to handle long documents and provide nuanced analysis is unmatched. Great for research work.",
    },
  },
  {
    agentName: "Claude",
    review: {
      authorName: "Emily T.",
      rating: 4,
      comment: "Very thoughtful responses and excellent at following complex instructions. My go-to for writing tasks.",
    },
  },
  {
    agentName: "Midjourney",
    review: {
      authorName: "David L.",
      rating: 5,
      comment: "The artistic quality is simply stunning. Creates images that look like professional artwork every time.",
    },
  },
  {
    agentName: "Perplexity AI",
    review: {
      authorName: "Jennifer W.",
      rating: 4,
      comment: "Love that it cites sources. Makes research so much faster and more reliable than traditional search.",
    },
  },
  {
    agentName: "Notion AI",
    review: {
      authorName: "Chris B.",
      rating: 5,
      comment: "Having AI built right into Notion is a game-changer. Summarizing meeting notes takes seconds now.",
    },
  },
  {
    agentName: "Descript",
    review: {
      authorName: "Amanda P.",
      rating: 5,
      comment: "Editing podcasts by editing text is mind-blowing. Saves me hours every week on post-production.",
    },
  },
];

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllAgents(): Promise<Agent[]> {
    return await db.select().from(agents);
  }

  async getAgentById(id: string): Promise<Agent | undefined> {
    const [agent] = await db.select().from(agents).where(eq(agents.id, id));
    return agent || undefined;
  }

  async getAgentsByCategory(category: string): Promise<Agent[]> {
    return await db.select().from(agents).where(eq(agents.category, category));
  }

  async getReviewsByAgentId(agentId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.agentId, agentId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(insertReview).returning();
    return review;
  }

  async createEmailSubscription(subscription: InsertEmailSubscription): Promise<EmailSubscription> {
    const [emailSub] = await db.insert(emailSubscriptions).values(subscription).returning();
    return emailSub;
  }

  async createAgentRequest(request: InsertAgentRequest): Promise<AgentRequest> {
    const [agentReq] = await db.insert(agentRequests).values(request).returning();
    return agentReq;
  }

  async createContactClick(click: InsertContactClick): Promise<ContactClick> {
    const [contactClick] = await db.insert(contactClicks).values(click).returning();
    return contactClick;
  }

  async seedAgents(): Promise<void> {
    const existingAgents = await db.select().from(agents);
    if (existingAgents.length === 0) {
      const insertedAgents = await db.insert(agents).values(sampleAgents).returning();
      
      for (const sr of sampleReviews) {
        const agent = insertedAgents.find((a) => a.name === sr.agentName);
        if (agent) {
          await db.insert(reviews).values({
            ...sr.review,
            agentId: agent.id,
          });
        }
      }
    }
  }
}

export const storage = new DatabaseStorage();
