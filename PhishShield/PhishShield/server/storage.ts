import { type User, type InsertUser, type UrlAnalysis, type InsertUrlAnalysis, type BatchAnalysis, type InsertBatchAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // URL Analysis methods
  createUrlAnalysis(analysis: InsertUrlAnalysis): Promise<UrlAnalysis>;
  getUrlAnalysis(id: string): Promise<UrlAnalysis | undefined>;
  getRecentAnalyses(limit?: number): Promise<UrlAnalysis[]>;
  
  // Batch Analysis methods
  createBatchAnalysis(batch: InsertBatchAnalysis): Promise<BatchAnalysis>;
  updateBatchAnalysis(id: string, updates: Partial<BatchAnalysis>): Promise<BatchAnalysis | undefined>;
  getBatchAnalysis(id: string): Promise<BatchAnalysis | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private urlAnalyses: Map<string, UrlAnalysis>;
  private batchAnalyses: Map<string, BatchAnalysis>;

  constructor() {
    this.users = new Map();
    this.urlAnalyses = new Map();
    this.batchAnalyses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createUrlAnalysis(analysis: InsertUrlAnalysis): Promise<UrlAnalysis> {
    const id = randomUUID();
    const urlAnalysis: UrlAnalysis = { 
      ...analysis, 
      id, 
      createdAt: new Date(),
      metadata: analysis.metadata || null
    };
    this.urlAnalyses.set(id, urlAnalysis);
    return urlAnalysis;
  }

  async getUrlAnalysis(id: string): Promise<UrlAnalysis | undefined> {
    return this.urlAnalyses.get(id);
  }

  async getRecentAnalyses(limit: number = 10): Promise<UrlAnalysis[]> {
    const analyses = Array.from(this.urlAnalyses.values())
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0))
      .slice(0, limit);
    return analyses;
  }

  async createBatchAnalysis(batch: InsertBatchAnalysis): Promise<BatchAnalysis> {
    const id = randomUUID();
    const batchAnalysis: BatchAnalysis = { 
      ...batch, 
      id, 
      createdAt: new Date(),
      completedAt: null
    };
    this.batchAnalyses.set(id, batchAnalysis);
    return batchAnalysis;
  }

  async updateBatchAnalysis(id: string, updates: Partial<BatchAnalysis>): Promise<BatchAnalysis | undefined> {
    const existing = this.batchAnalyses.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.batchAnalyses.set(id, updated);
    return updated;
  }

  async getBatchAnalysis(id: string): Promise<BatchAnalysis | undefined> {
    return this.batchAnalyses.get(id);
  }
}

export const storage = new MemStorage();
