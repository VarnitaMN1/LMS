import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeaveApplicationSchema, insertLeaveBalanceSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/leave-applications/:role", async (req, res) => {
    try {
      const { role } = req.params;
      
      if (role !== "faculty" && role !== "student") {
        return res.status(400).json({ error: "Invalid role. Must be 'faculty' or 'student'" });
      }

      const applications = await storage.getLeaveApplicationsByRole(role);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching leave applications:", error);
      res.status(500).json({ error: "Failed to fetch leave applications" });
    }
  });

  app.get("/api/leave-applications", async (req, res) => {
    try {
      const applications = await storage.getAllLeaveApplications();
      res.json(applications);
    } catch (error) {
      console.error("Error fetching all leave applications:", error);
      res.status(500).json({ error: "Failed to fetch leave applications" });
    }
  });

  app.post("/api/leave-applications", async (req, res) => {
    try {
      const validatedData = insertLeaveApplicationSchema.parse(req.body);
      const application = await storage.createLeaveApplication(validatedData);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating leave application:", error);
      if (error instanceof Error && 'issues' in error) {
        return res.status(400).json({ error: "Validation failed", details: error });
      }
      res.status(500).json({ error: "Failed to create leave application" });
    }
  });

  app.patch("/api/leave-applications/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || !["pending", "approved", "rejected"].includes(status)) {
        return res.status(400).json({ 
          error: "Invalid status. Must be 'pending', 'approved', or 'rejected'" 
        });
      }

      const application = await storage.updateLeaveApplicationStatus(id, status);
      
      if (!application) {
        return res.status(404).json({ error: "Leave application not found" });
      }

      res.json(application);
    } catch (error) {
      console.error("Error updating leave application status:", error);
      res.status(500).json({ error: "Failed to update leave application status" });
    }
  });

  app.get("/api/leave-balances/:role", async (req, res) => {
    try {
      const { role } = req.params;
      
      if (role !== "faculty" && role !== "student") {
        return res.status(400).json({ error: "Invalid role. Must be 'faculty' or 'student'" });
      }

      const balances = await storage.getLeaveBalancesByRole(role);
      res.json(balances);
    } catch (error) {
      console.error("Error fetching leave balances:", error);
      res.status(500).json({ error: "Failed to fetch leave balances" });
    }
  });

  app.post("/api/leave-balances", async (req, res) => {
    try {
      const validatedData = insertLeaveBalanceSchema.parse(req.body);
      const balance = await storage.createLeaveBalance(validatedData);
      res.status(201).json(balance);
    } catch (error) {
      console.error("Error creating leave balance:", error);
      if (error instanceof Error && 'issues' in error) {
        return res.status(400).json({ error: "Validation failed", details: error });
      }
      res.status(500).json({ error: "Failed to create leave balance" });
    }
  });

  app.patch("/api/leave-balances/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const balance = await storage.updateLeaveBalance(id, updates);
      
      if (!balance) {
        return res.status(404).json({ error: "Leave balance not found" });
      }

      res.json(balance);
    } catch (error) {
      console.error("Error updating leave balance:", error);
      res.status(500).json({ error: "Failed to update leave balance" });
    }
  });

  app.get("/api/statistics", async (req, res) => {
    try {
      const statistics = await storage.getStatistics();
      res.json(statistics);
    } catch (error) {
      console.error("Error fetching statistics:", error);
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
