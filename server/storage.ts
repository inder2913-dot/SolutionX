import { type User, type InsertUser, type Project, type InsertProject, type Bom, type InsertBom, type Solution, type InsertSolution, type Deal, type InsertDeal } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project operations
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  // BOM operations
  getBoms(): Promise<Bom[]>;
  getBom(id: string): Promise<Bom | undefined>;
  getBomsByProject(projectId: string): Promise<Bom[]>;
  getBomsByDeal(dealId: string): Promise<Bom[]>;
  createBom(bom: InsertBom): Promise<Bom>;
  updateBom(id: string, bom: Partial<Bom>): Promise<Bom | undefined>;
  deleteBom(id: string): Promise<boolean>;
  
  // Solution operations
  getSolutions(): Promise<Solution[]>;
  getSolution(id: string): Promise<Solution | undefined>;
  getSolutionsByCategory(category: string): Promise<Solution[]>;
  getSolutionsByDeal(dealId: string): Promise<Solution[]>;
  createSolution(solution: InsertSolution): Promise<Solution>;
  updateSolution(id: string, solution: Partial<Solution>): Promise<Solution | undefined>;
  deleteSolution(id: string): Promise<boolean>;
  
  // Deal operations
  getDeals(): Promise<Deal[]>;
  getDeal(id: string): Promise<Deal | undefined>;
  createDeal(deal: InsertDeal): Promise<Deal>;
  updateDeal(id: string, deal: Partial<Deal>): Promise<Deal | undefined>;
  deleteDeal(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private boms: Map<string, Bom>;
  private solutions: Map<string, Solution>;
  private deals: Map<string, Deal>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.boms = new Map();
    this.solutions = new Map();
    this.deals = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample user
    const sampleUser: User = {
      id: "user-1",
      username: "john.doe",
      password: "password",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@hexaware.com",
      role: "Solutions Architect",
      createdAt: new Date(),
    };
    this.users.set(sampleUser.id, sampleUser);

    // Create sample projects
    const project1: Project = {
      id: "project-1",
      name: "Cloud Migration Framework",
      description: "Enterprise cloud migration initiative",
      status: "active",
      ownerId: sampleUser.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    const project2: Project = {
      id: "project-2",
      name: "AI Analytics Initiative",
      description: "Machine learning and analytics platform",
      status: "active",
      ownerId: sampleUser.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.projects.set(project1.id, project1);
    this.projects.set(project2.id, project2);

    // Create sample deals first
    const deal1: Deal = {
      id: "deal-1",
      dealName: "Microsoft Azure Migration",
      clientName: "Microsoft Corporation",
      clientLocation: "Redmond, WA, USA",
      industry: "Technology",
      scope: "Cloud Migration",
      userBase: 10000,
      deviceBase: 12000,
      headquarters: "One Microsoft Way, Redmond",
      totalSites: 50,
      dedicatedSites: 30,
      dispatchSites: 15,
      remoteSites: 5,
      ownerId: sampleUser.id,
      status: "active",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    };

    this.deals.set(deal1.id, deal1);

    // Create sample BOMs
    const bom1: Bom = {
      id: "bom-1",
      name: "Cloud Migration BOM v2.1",
      description: "AWS Infrastructure",
      projectId: project1.id,
      dealId: deal1.id,
      ownerId: sampleUser.id,
      status: "approved",
      version: "2.1",
      items: [
        { name: "EC2 Instances", quantity: 10, cost: 5000 },
        { name: "RDS Database", quantity: 2, cost: 2000 },
        { name: "Load Balancer", quantity: 1, cost: 500 },
      ],
      totalItems: 24,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    };

    const bom2: Bom = {
      id: "bom-2",
      name: "AI Analytics Platform BOM",
      description: "Machine Learning Components",
      projectId: project2.id,
      dealId: null,
      ownerId: sampleUser.id,
      status: "in_review",
      version: "1.0",
      items: [
        { name: "GPU Instances", quantity: 5, cost: 8000 },
        { name: "Data Storage", quantity: 1, cost: 1500 },
      ],
      totalItems: 18,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    };

    this.boms.set(bom1.id, bom1);
    this.boms.set(bom2.id, bom2);

    // Create sample solutions
    const solution1: Solution = {
      id: "solution-1",
      name: "Cloud Migration Framework",
      description: "Comprehensive framework for enterprise cloud migration with automated tools and best practices.",
      category: "Solution Deck",
      dealId: deal1.id,
      ownerId: sampleUser.id,
      status: "active",
      content: { framework: "AWS", tools: ["Terraform", "Ansible"] },
      tags: ["cloud", "migration", "aws"],
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    };

    const solution2: Solution = {
      id: "solution-2",
      name: "AI Analytics Platform",
      description: "Real-time analytics platform powered by machine learning for predictive insights.",
      category: "PRESTO",
      dealId: null,
      ownerId: sampleUser.id,
      status: "in_progress",
      content: { platform: "Azure ML", models: ["regression", "classification"] },
      tags: ["ai", "analytics", "machine-learning"],
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    };

    this.solutions.set(solution1.id, solution1);
    this.solutions.set(solution2.id, solution2);
  }

  // User operations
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
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "employee",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Project operations
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const now = new Date();
    const project: Project = { 
      ...insertProject, 
      id,
      description: insertProject.description || null,
      status: insertProject.status || "active",
      createdAt: now,
      updatedAt: now,
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { 
      ...project, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  // BOM operations
  async getBoms(): Promise<Bom[]> {
    return Array.from(this.boms.values()).sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async getBom(id: string): Promise<Bom | undefined> {
    return this.boms.get(id);
  }

  async getBomsByProject(projectId: string): Promise<Bom[]> {
    return Array.from(this.boms.values())
      .filter(bom => bom.projectId === projectId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async getBomsByDeal(dealId: string): Promise<Bom[]> {
    return Array.from(this.boms.values())
      .filter(bom => bom.dealId === dealId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async createBom(insertBom: InsertBom): Promise<Bom> {
    const id = randomUUID();
    const now = new Date();
    const bom: Bom = { 
      ...insertBom, 
      id,
      description: insertBom.description || null,
      dealId: insertBom.dealId ?? null,
      status: insertBom.status || "draft",
      version: insertBom.version || "1.0",
      items: insertBom.items || [],
      totalItems: insertBom.totalItems || 0,
      createdAt: now,
      updatedAt: now,
    };
    this.boms.set(id, bom);
    return bom;
  }

  async updateBom(id: string, updates: Partial<Bom>): Promise<Bom | undefined> {
    const bom = this.boms.get(id);
    if (!bom) return undefined;
    
    const updatedBom = { 
      ...bom, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.boms.set(id, updatedBom);
    return updatedBom;
  }

  async deleteBom(id: string): Promise<boolean> {
    return this.boms.delete(id);
  }

  // Solution operations
  async getSolutions(): Promise<Solution[]> {
    return Array.from(this.solutions.values()).sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async getSolution(id: string): Promise<Solution | undefined> {
    return this.solutions.get(id);
  }

  async getSolutionsByCategory(category: string): Promise<Solution[]> {
    return Array.from(this.solutions.values())
      .filter(solution => solution.category === category)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async getSolutionsByDeal(dealId: string): Promise<Solution[]> {
    return Array.from(this.solutions.values())
      .filter(solution => solution.dealId === dealId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async createSolution(insertSolution: InsertSolution): Promise<Solution> {
    const id = randomUUID();
    const now = new Date();
    const solution: Solution = { 
      ...insertSolution, 
      id,
      description: insertSolution.description || null,
      dealId: insertSolution.dealId ?? null,
      status: insertSolution.status || "draft",
      content: insertSolution.content || {},
      tags: insertSolution.tags || [],
      createdAt: now,
      updatedAt: now,
    };
    this.solutions.set(id, solution);
    return solution;
  }

  async updateSolution(id: string, updates: Partial<Solution>): Promise<Solution | undefined> {
    const solution = this.solutions.get(id);
    if (!solution) return undefined;
    
    const updatedSolution = { 
      ...solution, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.solutions.set(id, updatedSolution);
    return updatedSolution;
  }

  async deleteSolution(id: string): Promise<boolean> {
    return this.solutions.delete(id);
  }

  // Deal operations
  async getDeals(): Promise<Deal[]> {
    return Array.from(this.deals.values()).sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async getDeal(id: string): Promise<Deal | undefined> {
    return this.deals.get(id);
  }

  async createDeal(insertDeal: InsertDeal): Promise<Deal> {
    const id = randomUUID();
    const now = new Date();
    const deal: Deal = { 
      ...insertDeal, 
      id,
      dedicatedSites: insertDeal.dedicatedSites || null,
      dispatchSites: insertDeal.dispatchSites || null,
      remoteSites: insertDeal.remoteSites || null,
      status: insertDeal.status || "active",
      createdAt: now,
      updatedAt: now,
    };
    this.deals.set(id, deal);
    return deal;
  }

  async updateDeal(id: string, updates: Partial<Deal>): Promise<Deal | undefined> {
    const deal = this.deals.get(id);
    if (!deal) return undefined;
    
    const updatedDeal = { 
      ...deal, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.deals.set(id, updatedDeal);
    return updatedDeal;
  }

  async deleteDeal(id: string): Promise<boolean> {
    return this.deals.delete(id);
  }
}

import { PostgresStorage } from "./postgres-storage";

export const storage = new PostgresStorage();
