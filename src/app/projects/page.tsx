"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { sampleProjects, sampleTasks } from "@/data/sample-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ProjectStatus } from "@/types";
import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const statusConfig: Record<ProjectStatus, { label: string; color: string }> = {
  planning: { label: "Planning", color: "bg-slate-100 text-slate-700" },
  proposal: { label: "Proposal", color: "bg-purple-100 text-purple-700" },
  approved: { label: "Approved", color: "bg-blue-100 text-blue-700" },
  preparation: { label: "Preparation", color: "bg-amber-100 text-amber-700" },
  production: { label: "Production", color: "bg-orange-100 text-orange-700" },
  event_day: { label: "Event Day", color: "bg-red-100 text-red-700" },
  completed: { label: "Completed", color: "bg-green-100 text-green-700" },
  archived: { label: "Archived", color: "bg-slate-200 text-slate-500" },
};

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all");

  const filtered = sampleProjects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
            <p className="text-slate-500 mt-1">Manage all event projects from planning to completion.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            <Plus size={16} />
            New Project
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | "all")}
            className="px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            {Object.entries(statusConfig).map(([key, config]) => (
              <option key={key} value={key}>
                {config.label}
              </option>
            ))}
          </select>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => {
            const status = statusConfig[project.status];
            const taskCount = sampleTasks.filter((t) => t.projectId === project.id).length;
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-mono text-slate-400">{project.code}</p>
                    <h3 className="font-semibold text-slate-900 mt-1 line-clamp-2">{project.name}</h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                <p className="text-sm text-slate-600 mb-4">{project.clientName}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Budget</span>
                    <span className="font-medium text-slate-900">{formatCurrency(project.budget)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Dates</span>
                    <span className="text-slate-700">
                      {formatDate(project.startDate)} – {formatDate(project.endDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">PM</span>
                    <span className="text-slate-700">{project.projectManager}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-500">Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500">No projects match your filters.</div>
        )}
      </div>
    </AppLayout>
  );
}
