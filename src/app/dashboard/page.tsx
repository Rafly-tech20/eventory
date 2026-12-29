"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { dashboardStats, monthlyRevenue, sampleLeads, sampleProjects, sampleTasks } from "@/data/sample-data";
import { formatCurrency } from "@/lib/utils";
import {
  TrendingUp,
  FolderKanban,
  Calendar,
  DollarSign,
  AlertTriangle,
  Plus,
  Users,
  Building2,
  FileText,
  Map,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import Link from "next/link";

const statCards = [
  {
    label: "Proyek Aktif",
    value: dashboardStats.activeProjects,
    icon: FolderKanban,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Acara Mendatang",
    value: dashboardStats.upcomingEvents,
    icon: Calendar,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Perkiraan Laba",
    value: formatCurrency(dashboardStats.estimatedProfit),
    icon: TrendingUp,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "Piutang Invoice",
    value: formatCurrency(dashboardStats.outstandingInvoices),
    icon: DollarSign,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  { label: "Acara Selesai", value: dashboardStats.completedEvents, icon: Calendar, color: "text-violet-600", bg: "bg-violet-50" },
  { label: "Total Pendapatan", value: formatCurrency(dashboardStats.totalRevenue), icon: DollarSign, color: "text-cyan-600", bg: "bg-cyan-50" },
  { label: "Total Pengeluaran", value: formatCurrency(dashboardStats.totalExpenses), icon: DollarSign, color: "text-rose-600", bg: "bg-rose-50" },
  { label: "Peringatan Inventaris", value: dashboardStats.inventoryAlerts, icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
];

const quickActions = [
  { label: "Buat Proyek", href: "/projects/new", icon: Plus },
  { label: "Tambah Klien", href: "/clients", icon: Users },
  { label: "Buat Invoice", href: "/finance", icon: FileText },
  { label: "Tambah Vendor", href: "/vendors", icon: Building2 },
  { label: "Desain Venue", href: "/venues", icon: Map },
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Eksekutif</h1>
          <p className="text-slate-500 mt-1">Ringkasan kinerja perusahaan dan operasional Eventora.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <Icon className={stat.color} size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Aksi Cepat</h2>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Icon size={16} />
                  {action.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Pendapatan vs Pengeluaran</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.15}
                    name="Revenue (Jt)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="#f97316"
                    fill="#f97316"
                    fillOpacity={0.1}
                    name="Expenses (Jt)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Status Proyek</h3>
            <div className="space-y-4">
              {sampleProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{project.name}</p>
                    <p className="text-xs text-slate-500">{project.code}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-slate-100 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-slate-700 w-10 text-right">
                      {project.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-semibold text-slate-900">Pipeline Leads</h3><Link href="/crm" className="text-sm font-medium text-blue-600">Lihat CRM →</Link></div>
            <div className="space-y-3">
              {sampleLeads.slice(0, 4).map((lead) => <div key={lead.id} className="flex items-center justify-between gap-4"><div className="min-w-0"><p className="truncate text-sm font-medium text-slate-900">{lead.title}</p><p className="text-xs text-slate-500">{lead.clientName}</p></div><span className="whitespace-nowrap text-sm font-semibold text-slate-700">{formatCurrency(lead.estimatedBudget)}</span></div>)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-semibold text-slate-900">Tugas Terdekat</h3><Link href="/projects" className="text-sm font-medium text-blue-600">Lihat proyek →</Link></div>
            <div className="space-y-3">
              {sampleTasks.slice(0, 4).map((task) => <div key={task.id} className="flex items-center justify-between gap-4"><div className="min-w-0"><p className="truncate text-sm font-medium text-slate-900">{task.title}</p><p className="text-xs text-slate-500">{task.assignee} · {task.dueDate}</p></div><span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium capitalize text-blue-700">{task.status.replace("_", " ")}</span></div>)}
            </div>
          </div>
        </div>

        {/* Alerts */}
        {dashboardStats.inventoryAlerts > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="text-orange-600 mt-0.5" size={20} />
            <div>
              <p className="font-medium text-orange-900">
                {dashboardStats.inventoryAlerts} peringatan inventaris
              </p>
              <p className="text-sm text-orange-700 mt-1">
                Beberapa aset memiliki stok rendah atau membutuhkan perawatan. Tinjau modul inventaris.
              </p>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
