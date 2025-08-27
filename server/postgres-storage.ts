import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { 
  users, projects, boms, solutions, deals,
  type User, type InsertUser, 
  type Project, type InsertProject,
  type Bom, type InsertBom,
  type Solution, type InsertSolution,
  type Deal, type InsertDeal
} from "@shared/schema";
import { IStorage } from "./storage";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export class PostgresStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  // Project operations
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(projects.updatedAt);
  }

  async getProject(id: string): Promise<Project | undefined> {
    const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
    return result[0];
  }

  async createProject(project: InsertProject): Promise<Project> {
    const result = await db.insert(projects).values(project).returning();
    return result[0];
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const result = await db.update(projects)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return result[0];
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id));
    return (result.rowCount || 0) > 0;
  }

  // BOM operations
  async getBoms(): Promise<Bom[]> {
    return await db.select().from(boms).orderBy(boms.updatedAt);
  }

  async getBom(id: string): Promise<Bom | undefined> {
    const result = await db.select().from(boms).where(eq(boms.id, id)).limit(1);
    return result[0];
  }

  async getBomsByProject(projectId: string): Promise<Bom[]> {
    return await db.select().from(boms)
      .where(eq(boms.projectId, projectId))
      .orderBy(boms.updatedAt);
  }

  async getBomsByDeal(dealId: string): Promise<Bom[]> {
    return await db.select().from(boms)
      .where(eq(boms.dealId, dealId))
      .orderBy(boms.updatedAt);
  }

  async createBom(bom: InsertBom): Promise<Bom> {
    const result = await db.insert(boms).values(bom).returning();
    return result[0];
  }

  async updateBom(id: string, updates: Partial<Bom>): Promise<Bom | undefined> {
    const result = await db.update(boms)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(boms.id, id))
      .returning();
    return result[0];
  }

  async deleteBom(id: string): Promise<boolean> {
    const result = await db.delete(boms).where(eq(boms.id, id));
    return (result.rowCount || 0) > 0;
  }

  // Solution operations
  async getSolutions(): Promise<Solution[]> {
    return await db.select().from(solutions).orderBy(solutions.updatedAt);
  }

  async getSolution(id: string): Promise<Solution | undefined> {
    const result = await db.select().from(solutions).where(eq(solutions.id, id)).limit(1);
    return result[0];
  }

  async getSolutionsByCategory(category: string): Promise<Solution[]> {
    return await db.select().from(solutions)
      .where(eq(solutions.category, category))
      .orderBy(solutions.updatedAt);
  }

  async getSolutionsByDeal(dealId: string): Promise<Solution[]> {
    return await db.select().from(solutions)
      .where(eq(solutions.dealId, dealId))
      .orderBy(solutions.updatedAt);
  }

  async createSolution(solution: InsertSolution): Promise<Solution> {
    const result = await db.insert(solutions).values(solution).returning();
    return result[0];
  }

  async updateSolution(id: string, updates: Partial<Solution>): Promise<Solution | undefined> {
    const result = await db.update(solutions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(solutions.id, id))
      .returning();
    return result[0];
  }

  async deleteSolution(id: string): Promise<boolean> {
    const result = await db.delete(solutions).where(eq(solutions.id, id));
    return (result.rowCount || 0) > 0;
  }

  // Deal operations
  async getDeals(): Promise<Deal[]> {
    return await db.select().from(deals).orderBy(deals.updatedAt);
  }

  async getDeal(id: string): Promise<Deal | undefined> {
    const result = await db.select().from(deals).where(eq(deals.id, id)).limit(1);
    return result[0];
  }

  async createDeal(deal: InsertDeal): Promise<Deal> {
    const result = await db.insert(deals).values(deal).returning();
    return result[0];
  }

  async updateDeal(id: string, updates: Partial<Deal>): Promise<Deal | undefined> {
    const result = await db.update(deals)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(deals.id, id))
      .returning();
    return result[0];
  }

  async deleteDeal(id: string): Promise<boolean> {
    const result = await db.delete(deals).where(eq(deals.id, id));
    return (result.rowCount || 0) > 0;
  }
}