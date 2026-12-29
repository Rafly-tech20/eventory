import { Client, Lead, Project, Task, User, DashboardStats } from "@/types";

export const currentUser: User = {
  id: "u1",
  name: "Ahmad Rizki",
  email: "ahmad.rizki@eventora.id",
  role: "company_director",
  department: "Executive",
};

export const sampleUsers: User[] = [
  currentUser,
  { id: "u2", name: "Siti Nurhaliza", email: "siti@eventora.id", role: "project_manager", department: "Event" },
  { id: "u3", name: "Budi Santoso", email: "budi@eventora.id", role: "finance_manager", department: "Finance" },
  { id: "u4", name: "Dewi Lestari", email: "dewi@eventora.id", role: "event_coordinator", department: "Event" },
  { id: "u5", name: "Raka Pratama", email: "raka@eventora.id", role: "design_team", department: "Design" },
];

export const sampleClients: Client[] = [
  { id: "c1", name: "SMA Negeri 1 Jakarta", organization: "SMA Negeri 1 Jakarta", email: "osn@sman1jkt.sch.id", phone: "021-1234567", type: "school", city: "Jakarta" },
  { id: "c2", name: "Universitas Indonesia", organization: "UI", email: "events@ui.ac.id", phone: "021-7867222", type: "university", city: "Depok" },
  { id: "c3", name: "Dinas Pendidikan DKI", organization: "Disdik DKI", email: "olimpiade@disdik.jakarta.go.id", phone: "021-3456789", type: "government", city: "Jakarta" },
  { id: "c4", name: "PT EduTech Indonesia", organization: "EduTech", email: "hello@edutech.id", phone: "021-5551234", type: "corporate", city: "Bandung" },
];

export const sampleLeads: Lead[] = [
  { id: "l1", clientId: "c1", clientName: "SMA Negeri 1 Jakarta", title: "OSN SMA 2026 Regional Jakarta", eventType: "Science Olympiad", estimatedBudget: 450000000, stage: "proposal_sent", assignedTo: "Siti Nurhaliza", createdAt: "2026-11-15", nextFollowUp: "2026-12-28" },
  { id: "l2", clientId: "c2", clientName: "Universitas Indonesia", title: "UI Science Fair & Competition", eventType: "Academic Competition", estimatedBudget: 850000000, stage: "meeting", assignedTo: "Ahmad Rizki", createdAt: "2026-12-01", nextFollowUp: "2026-12-30" },
  { id: "l3", clientId: "c3", clientName: "Dinas Pendidikan DKI", title: "Festival Sains Jakarta 2026", eventType: "Exhibition + Competition", estimatedBudget: 1200000000, stage: "negotiation", assignedTo: "Ahmad Rizki", createdAt: "2026-10-20" },
  { id: "l4", clientId: "c4", clientName: "PT EduTech Indonesia", title: "National STEM Workshop Series", eventType: "Seminar & Workshop", estimatedBudget: 320000000, stage: "new_inquiry", assignedTo: "Dewi Lestari", createdAt: "2026-12-20" },
  { id: "l5", clientId: "c1", clientName: "SMA Negeri 1 Jakarta", title: "Annual Science Expo", eventType: "Exhibition", estimatedBudget: 180000000, stage: "won", assignedTo: "Siti Nurhaliza", createdAt: "2026-09-10" },
];

export const sampleProjects: Project[] = [
  {
    id: "p1",
    code: "EVT-2026-001",
    name: "OSN SMA Tingkat Nasional 2026",
    clientId: "c3",
    clientName: "Dinas Pendidikan",
    category: "Science Olympiad",
    location: "Jakarta Convention Center",
    startDate: "2026-08-01",
    endDate: "2026-08-10",
    projectManager: "Siti Nurhaliza",
    budget: 2500000000,
    expectedParticipants: 2400,
    status: "preparation",
    progress: 45,
    departments: ["Event", "Logistics", "Academic", "Production"],
  },
  {
    id: "p2",
    code: "EVT-2026-002",
    name: "UI Science Fair 2026",
    clientId: "c2",
    clientName: "Universitas Indonesia",
    category: "Academic Competition",
    location: "UI Depok",
    startDate: "2026-07-15",
    endDate: "2026-07-18",
    projectManager: "Dewi Lestari",
    budget: 850000000,
    expectedParticipants: 1200,
    status: "approved",
    progress: 25,
    departments: ["Event", "Design", "Logistics"],
  },
  {
    id: "p3",
    code: "EVT-2025-018",
    name: "Festival Sains Nasional",
    clientId: "c3",
    clientName: "Kemendikbud",
    category: "Exhibition",
    location: "ICE BSD",
    startDate: "2025-11-01",
    endDate: "2025-11-05",
    projectManager: "Ahmad Rizki",
    budget: 1800000000,
    expectedParticipants: 5000,
    status: "completed",
    progress: 100,
    departments: ["Event", "Production", "Logistics"],
  },
];

export const sampleTasks: Task[] = [
  { id: "t1", projectId: "p1", title: "Finalize venue layout", status: "in_progress", assignee: "Raka Pratama", dueDate: "2026-12-30", priority: "high" },
  { id: "t2", projectId: "p1", title: "Confirm participant registration system", status: "todo", assignee: "Dewi Lestari", dueDate: "2027-01-15", priority: "critical" },
  { id: "t3", projectId: "p1", title: "Vendor quotation comparison - Tents", status: "review", assignee: "Siti Nurhaliza", dueDate: "2026-12-28", priority: "high" },
  { id: "t4", projectId: "p2", title: "Design booth layout", status: "todo", assignee: "Raka Pratama", dueDate: "2027-01-10", priority: "medium" },
  { id: "t5", projectId: "p1", title: "Budget approval from finance", status: "done", assignee: "Budi Santoso", dueDate: "2026-12-20", priority: "high" },
];

export const dashboardStats: DashboardStats = {
  activeProjects: 8,
  upcomingEvents: 3,
  completedEvents: 24,
  totalRevenue: 8750000000,
  totalExpenses: 6120000000,
  estimatedProfit: 2630000000,
  outstandingInvoices: 1450000000,
  inventoryAlerts: 5,
};

export const monthlyRevenue = [
  { month: "Jul", revenue: 420, expenses: 310 },
  { month: "Aug", revenue: 890, expenses: 620 },
  { month: "Sep", revenue: 650, expenses: 480 },
  { month: "Oct", revenue: 1100, expenses: 780 },
  { month: "Nov", revenue: 1450, expenses: 920 },
  { month: "Dec", revenue: 980, expenses: 710 },
];
