export type Role =
  | "super_admin"
  | "company_director"
  | "project_manager"
  | "finance_manager"
  | "event_coordinator"
  | "design_team"
  | "logistics_team"
  | "inventory_staff"
  | "hr_manager"
  | "vendor"
  | "field_crew"
  | "client";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  department?: string;
}

export type ProjectStatus =
  | "planning"
  | "proposal"
  | "approved"
  | "preparation"
  | "production"
  | "event_day"
  | "completed"
  | "archived";

export interface Project {
  id: string;
  code: string;
  name: string;
  clientId: string;
  clientName: string;
  category: string;
  location: string;
  startDate: string;
  endDate: string;
  projectManager: string;
  budget: number;
  expectedParticipants: number;
  status: ProjectStatus;
  progress: number;
  departments: string[];
}

export type LeadStage =
  | "new_inquiry"
  | "contacted"
  | "meeting"
  | "proposal_sent"
  | "negotiation"
  | "won"
  | "lost";

export interface Client {
  id: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  type: "school" | "university" | "corporate" | "government" | "other";
  city: string;
}

export interface Lead {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  eventType: string;
  estimatedBudget: number;
  stage: LeadStage;
  assignedTo: string;
  createdAt: string;
  nextFollowUp?: string;
  notes?: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "review" | "done";
  assignee: string;
  dueDate: string;
  priority: "low" | "medium" | "high" | "critical";
}

export interface DashboardStats {
  activeProjects: number;
  upcomingEvents: number;
  completedEvents: number;
  totalRevenue: number;
  totalExpenses: number;
  estimatedProfit: number;
  outstandingInvoices: number;
  inventoryAlerts: number;
}
