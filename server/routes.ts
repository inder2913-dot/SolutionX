import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBomSchema, insertProjectSchema, insertSolutionSchema, insertDealSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Projects routes
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validatedProject = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedProject);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // BOMs routes
  app.get("/api/boms", async (req, res) => {
    try {
      const boms = await storage.getBoms();
      const projects = await storage.getProjects();
      const users = [await storage.getUser("user-1")].filter(Boolean);
      
      // Enrich BOMs with project and owner data
      const enrichedBoms = boms.map(bom => {
        const project = projects.find(p => p.id === bom.projectId);
        const owner = users.find(u => u?.id === bom.ownerId);
        return {
          ...bom,
          projectName: project?.name || "Unknown Project",
          ownerName: owner ? `${owner.firstName} ${owner.lastName}` : "Unknown Owner",
        };
      });
      
      res.json(enrichedBoms);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch BOMs" });
    }
  });

  app.post("/api/boms", async (req, res) => {
    try {
      const validatedBom = insertBomSchema.parse(req.body);
      const bom = await storage.createBom(validatedBom);
      res.status(201).json(bom);
    } catch (error) {
      res.status(400).json({ message: "Invalid BOM data" });
    }
  });

  app.get("/api/boms/:id", async (req, res) => {
    try {
      const bom = await storage.getBom(req.params.id);
      if (!bom) {
        return res.status(404).json({ message: "BOM not found" });
      }
      res.json(bom);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch BOM" });
    }
  });

  app.patch("/api/boms/:id", async (req, res) => {
    try {
      const updatedBom = await storage.updateBom(req.params.id, req.body);
      if (!updatedBom) {
        return res.status(404).json({ message: "BOM not found" });
      }
      res.json(updatedBom);
    } catch (error) {
      res.status(500).json({ message: "Failed to update BOM" });
    }
  });

  app.put("/api/boms/:id", async (req, res) => {
    try {
      console.log('PUT /api/boms/:id - Received data:', JSON.stringify(req.body, null, 2));
      console.log('LocationSettings specifically:', req.body.locationSettings);
      const updatedBom = await storage.updateBom(req.params.id, req.body);
      if (!updatedBom) {
        return res.status(404).json({ message: "BOM not found" });
      }
      console.log('Updated BOM locationSettings:', updatedBom.locationSettings);
      res.json(updatedBom);
    } catch (error) {
      console.error('PUT /api/boms/:id error:', error);
      res.status(500).json({ message: "Failed to update BOM" });
    }
  });

  app.delete("/api/boms/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBom(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "BOM not found" });
      }
      res.json({ message: "BOM deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete BOM" });
    }
  });

  // Solutions routes
  app.get("/api/solutions", async (req, res) => {
    try {
      const solutions = await storage.getSolutions();
      const users = [await storage.getUser("user-1")].filter(Boolean);
      
      // Enrich solutions with owner data
      const enrichedSolutions = solutions.map(solution => {
        const owner = users.find(u => u?.id === solution.ownerId);
        return {
          ...solution,
          ownerName: owner ? `${owner.firstName} ${owner.lastName}` : "Unknown Owner",
        };
      });
      
      res.json(enrichedSolutions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch solutions" });
    }
  });

  app.post("/api/solutions", async (req, res) => {
    try {
      const validatedSolution = insertSolutionSchema.parse(req.body);
      const solution = await storage.createSolution(validatedSolution);
      res.status(201).json(solution);
    } catch (error) {
      res.status(400).json({ message: "Invalid solution data" });
    }
  });

  app.get("/api/solutions/:id", async (req, res) => {
    try {
      const solution = await storage.getSolution(req.params.id);
      if (!solution) {
        return res.status(404).json({ message: "Solution not found" });
      }
      res.json(solution);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch solution" });
    }
  });

  app.patch("/api/solutions/:id", async (req, res) => {
    try {
      const updatedSolution = await storage.updateSolution(req.params.id, req.body);
      if (!updatedSolution) {
        return res.status(404).json({ message: "Solution not found" });
      }
      res.json(updatedSolution);
    } catch (error) {
      res.status(500).json({ message: "Failed to update solution" });
    }
  });

  app.delete("/api/solutions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSolution(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Solution not found" });
      }
      res.json({ message: "Solution deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete solution" });
    }
  });

  // Deals routes
  app.get("/api/deals", async (req, res) => {
    try {
      const deals = await storage.getDeals();
      res.json(deals);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deals" });
    }
  });

  app.post("/api/deals", async (req, res) => {
    try {
      const validatedDeal = insertDealSchema.parse(req.body);
      const deal = await storage.createDeal(validatedDeal);
      res.status(201).json(deal);
    } catch (error) {
      res.status(400).json({ message: "Invalid deal data" });
    }
  });

  app.get("/api/deals/:id", async (req, res) => {
    try {
      const deal = await storage.getDeal(req.params.id);
      if (!deal) {
        return res.status(404).json({ message: "Deal not found" });
      }
      res.json(deal);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deal" });
    }
  });

  app.get("/api/deals/:id/boms", async (req, res) => {
    try {
      const boms = await storage.getBomsByDeal(req.params.id);
      res.json(boms);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deal BOMs" });
    }
  });

  app.get("/api/deals/:id/solutions", async (req, res) => {
    try {
      const solutions = await storage.getSolutionsByDeal(req.params.id);
      res.json(solutions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch deal solutions" });
    }
  });

  // Stats endpoint for dashboard
  app.get("/api/stats", async (req, res) => {
    try {
      const solutions = await storage.getSolutions();
      const boms = await storage.getBoms();
      const projects = await storage.getProjects();
      
      const stats = {
        activeSolutions: solutions.filter(s => s.status === 'active').length,
        bomsCreated: boms.length,
        teamCollaboration: 89, // Mock metric
        successRate: "94%", // Mock metric
        totalProjects: projects.length,
        recentActivities: [
          {
            id: "1",
            type: "solution",
            title: "Created solution \"Cloud Migration Framework\"",
            time: "2 hours ago",
            icon: "lightbulb"
          },
          {
            id: "2", 
            type: "bom",
            title: "Updated BOM for \"Digital Transformation Project\"",
            time: "5 hours ago",
            icon: "list"
          },
          {
            id: "3",
            type: "collaboration",
            title: "Collaborated on \"AI Analytics Platform\"", 
            time: "1 day ago",
            icon: "users"
          }
        ]
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
