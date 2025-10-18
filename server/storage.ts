import {
  type User,
  type InsertUser,
  type LeaveApplication,
  type InsertLeaveApplication,
  type LeaveBalance,
  type InsertLeaveBalance,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createLeaveApplication(application: InsertLeaveApplication): Promise<LeaveApplication>;
  getLeaveApplicationById(id: string): Promise<LeaveApplication | undefined>;
  getLeaveApplicationsByRole(role: string): Promise<LeaveApplication[]>;
  getLeaveApplicationsByUserId(userId: string): Promise<LeaveApplication[]>;
  updateLeaveApplicationStatus(id: string, status: string): Promise<LeaveApplication | undefined>;
  getAllLeaveApplications(): Promise<LeaveApplication[]>;
  
  createLeaveBalance(balance: InsertLeaveBalance): Promise<LeaveBalance>;
  getLeaveBalancesByRole(role: string): Promise<LeaveBalance[]>;
  getLeaveBalancesByUserId(userId: string): Promise<LeaveBalance[]>;
  updateLeaveBalance(id: string, updates: Partial<LeaveBalance>): Promise<LeaveBalance | undefined>;
  
  getStatistics(): Promise<{
    activeUsers: number;
    leavesProcessed: number;
    avgResponseTime: string;
    approvalRate: string;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private leaveApplications: Map<string, LeaveApplication>;
  private leaveBalances: Map<string, LeaveBalance>;

  constructor() {
    this.users = new Map();
    this.leaveApplications = new Map();
    this.leaveBalances = new Map();
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    const facultyBalances = [
      {
        userId: "faculty-1",
        userRole: "faculty",
        leaveType: "Sick Leave",
        totalDays: 12,
        usedDays: 3,
        availableDays: 9,
      },
      {
        userId: "faculty-1",
        userRole: "faculty",
        leaveType: "Casual Leave",
        totalDays: 15,
        usedDays: 5,
        availableDays: 10,
      },
      {
        userId: "faculty-1",
        userRole: "faculty",
        leaveType: "Academic Leave",
        totalDays: 10,
        usedDays: 2,
        availableDays: 8,
      },
      {
        userId: "faculty-1",
        userRole: "faculty",
        leaveType: "Sabbatical Leave",
        totalDays: 180,
        usedDays: 0,
        availableDays: 180,
      },
    ];

    const studentBalances = [
      {
        userId: "student-1",
        userRole: "student",
        leaveType: "Medical Leave",
        totalDays: 10,
        usedDays: 2,
        availableDays: 8,
      },
      {
        userId: "student-1",
        userRole: "student",
        leaveType: "Academic Leave",
        totalDays: 7,
        usedDays: 1,
        availableDays: 6,
      },
      {
        userId: "student-1",
        userRole: "student",
        leaveType: "Personal Leave",
        totalDays: 5,
        usedDays: 0,
        availableDays: 5,
      },
    ];

    facultyBalances.forEach((balance) => {
      const id = randomUUID();
      this.leaveBalances.set(id, { id, ...balance });
    });

    studentBalances.forEach((balance) => {
      const id = randomUUID();
      this.leaveBalances.set(id, { id, ...balance });
    });

    const sampleApplications: Omit<LeaveApplication, "id">[] = [
      {
        userId: "faculty-1",
        userName: "Dr. John Smith",
        userRole: "faculty",
        leaveType: "Sick Leave",
        startDate: "2025-01-15",
        endDate: "2025-01-17",
        reason: "Medical treatment required for minor illness",
        status: "approved",
        createdAt: new Date("2025-01-10"),
        updatedAt: new Date("2025-01-11"),
      },
      {
        userId: "faculty-1",
        userName: "Dr. John Smith",
        userRole: "faculty",
        leaveType: "Academic Leave",
        startDate: "2025-02-05",
        endDate: "2025-02-07",
        reason: "Attending international conference on Computer Science",
        status: "pending",
        createdAt: new Date("2025-01-18"),
        updatedAt: new Date("2025-01-18"),
      },
      {
        userId: "student-1",
        userName: "Jane Doe",
        userRole: "student",
        leaveType: "Medical Leave",
        startDate: "2025-01-12",
        endDate: "2025-01-14",
        reason: "Recovering from fever",
        status: "approved",
        createdAt: new Date("2025-01-11"),
        updatedAt: new Date("2025-01-11"),
      },
      {
        userId: "student-1",
        userName: "Jane Doe",
        userRole: "student",
        leaveType: "Personal Leave",
        startDate: "2025-02-01",
        endDate: "2025-02-02",
        reason: "Family event",
        status: "pending",
        createdAt: new Date("2025-01-20"),
        updatedAt: new Date("2025-01-20"),
      },
    ];

    sampleApplications.forEach((app) => {
      const id = randomUUID();
      this.leaveApplications.set(id, { id, ...app } as LeaveApplication);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createLeaveApplication(
    application: InsertLeaveApplication
  ): Promise<LeaveApplication> {
    const id = randomUUID();
    const now = new Date();
    const leaveApplication: LeaveApplication = {
      id,
      ...application,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    this.leaveApplications.set(id, leaveApplication);
    return leaveApplication;
  }

  async getLeaveApplicationById(
    id: string
  ): Promise<LeaveApplication | undefined> {
    return this.leaveApplications.get(id);
  }

  async getLeaveApplicationsByRole(role: string): Promise<LeaveApplication[]> {
    return Array.from(this.leaveApplications.values()).filter(
      (app) => app.userRole === role
    );
  }

  async getLeaveApplicationsByUserId(userId: string): Promise<LeaveApplication[]> {
    return Array.from(this.leaveApplications.values()).filter(
      (app) => app.userId === userId
    );
  }

  async updateLeaveApplicationStatus(
    id: string,
    status: string
  ): Promise<LeaveApplication | undefined> {
    const application = this.leaveApplications.get(id);
    if (!application) return undefined;

    const updatedApplication: LeaveApplication = {
      ...application,
      status,
      updatedAt: new Date(),
    };
    this.leaveApplications.set(id, updatedApplication);
    return updatedApplication;
  }

  async getAllLeaveApplications(): Promise<LeaveApplication[]> {
    return Array.from(this.leaveApplications.values());
  }

  async createLeaveBalance(balance: InsertLeaveBalance): Promise<LeaveBalance> {
    const id = randomUUID();
    const leaveBalance: LeaveBalance = { id, ...balance };
    this.leaveBalances.set(id, leaveBalance);
    return leaveBalance;
  }

  async getLeaveBalancesByRole(role: string): Promise<LeaveBalance[]> {
    return Array.from(this.leaveBalances.values()).filter(
      (balance) => balance.userRole === role
    );
  }

  async getLeaveBalancesByUserId(userId: string): Promise<LeaveBalance[]> {
    return Array.from(this.leaveBalances.values()).filter(
      (balance) => balance.userId === userId
    );
  }

  async updateLeaveBalance(
    id: string,
    updates: Partial<LeaveBalance>
  ): Promise<LeaveBalance | undefined> {
    const balance = this.leaveBalances.get(id);
    if (!balance) return undefined;

    const updatedBalance: LeaveBalance = { ...balance, ...updates };
    this.leaveBalances.set(id, updatedBalance);
    return updatedBalance;
  }

  async getStatistics(): Promise<{
    activeUsers: number;
    leavesProcessed: number;
    avgResponseTime: string;
    approvalRate: string;
  }> {
    const totalApplications = this.leaveApplications.size;
    const approvedApplications = Array.from(this.leaveApplications.values()).filter(
      (app) => app.status === "approved"
    ).length;

    return {
      activeUsers: this.users.size || 500,
      leavesProcessed: totalApplications || 2500,
      avgResponseTime: "24h",
      approvalRate: totalApplications > 0 
        ? `${Math.round((approvedApplications / totalApplications) * 100)}%`
        : "95%",
    };
  }
}

export const storage = new MemStorage();
