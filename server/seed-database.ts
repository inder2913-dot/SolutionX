import { storage } from "./storage";

export async function seedDatabase() {
  try {
    // Check if user already exists
    const existingUser = await storage.getUserByUsername("john.doe");
    if (existingUser) {
      console.log("Database already seeded, skipping...");
      return;
    }

    console.log("Seeding database with sample data...");

    // Create sample user
    const sampleUser = await storage.createUser({
      username: "john.doe",
      password: "password",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@hexaware.com",
      role: "Solutions Architect",
    });

    // Create sample projects
    const project1 = await storage.createProject({
      name: "Cloud Migration Framework",
      description: "Enterprise cloud migration initiative",
      status: "active",
      ownerId: sampleUser.id,
    });
    
    const project2 = await storage.createProject({
      name: "AI Analytics Initiative",
      description: "Machine learning and analytics platform",
      status: "active",
      ownerId: sampleUser.id,
    });

    // Create sample deal
    const deal1 = await storage.createDeal({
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
    });

    // Create sample BOMs
    await storage.createBom({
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
    });

    await storage.createBom({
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
    });

    // Create sample solutions
    await storage.createSolution({
      name: "Cloud Migration Framework",
      description: "Comprehensive framework for enterprise cloud migration with automated tools and best practices.",
      category: "Solution Deck",
      dealId: deal1.id,
      ownerId: sampleUser.id,
      status: "active",
      content: { framework: "AWS", tools: ["Terraform", "Ansible"] },
      tags: ["cloud", "migration", "aws"],
    });

    await storage.createSolution({
      name: "AI Analytics Platform",
      description: "Real-time analytics platform powered by machine learning for predictive insights.",
      category: "PRESTO",
      dealId: null,
      ownerId: sampleUser.id,
      status: "in_progress",
      content: { platform: "Azure ML", models: ["regression", "classification"] },
      tags: ["ai", "analytics", "machine-learning"],
    });

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}