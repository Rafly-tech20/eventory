"use client";

import { sampleProjects, sampleTasks } from "@/data/sample-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useParams } from "next/navigation";
import { Calendar, Users, MapPin, DollarSign, CheckCircle2, Clock, AlertCircle } from "lucide-react";

const priorityColors = {
  low: "text-slate-500",
  medium: "text-blue-600",
  high: "text-orange-600",
  critical: "text-red-600",
};

export default function ProjectDetailContent() {
  const params = useParams<{ id: string }>();
  const project = sampleProjects.find((item) => item.id === params.id);
  const tasks = sampleTasks.filter((task) => task.projectId === params.id);

  if (!project) {
    return null;
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <p className="text-sm font-mono text-slate-400">{project.code}</p>
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{project.name}</h1>
        <p className="text-slate-500 mt-1">{project.clientName}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-1"><MapPin size={16} /> Lokasi</div>
          <p className="font-medium text-slate-900">{project.location}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-1"><Calendar size={16} /> Tanggal</div>
          <p className="font-medium text-slate-900">{formatDate(project.startDate)} – {formatDate(project.endDate)}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-1"><DollarSign size={16} /> Anggaran</div>
          <p className="font-medium text-slate-900">{formatCurrency(project.budget)}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-1"><Users size={16} /> Peserta</div>
          <p className="font-medium text-slate-900">{project.expectedParticipants.toLocaleString("en-US")}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-900">Progress Keseluruhan</h2>
          <span className="text-2xl font-bold text-blue-600">{project.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3">
          <div className="bg-blue-500 h-3 rounded-full transition-all" style={{ width: `${project.progress}%` }} />
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.departments.map((dept) => (
            <span key={dept} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">{dept}</span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Tugas</h2>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50">
              <div className="flex items-center gap-3">
                {task.status === "done" ? <CheckCircle2 className="text-green-500" size={18} /> : task.status === "in_progress" ? <Clock className="text-blue-500" size={18} /> : <AlertCircle className="text-slate-400" size={18} />}
                <div>
                  <p className="font-medium text-slate-900">{task.title}</p>
                  <p className="text-xs text-slate-500">{task.assignee} • Jatuh tempo {formatDate(task.dueDate)}</p>
                </div>
              </div>
              <span className={`text-xs font-medium capitalize ${priorityColors[task.priority]}`}>{task.priority}</span>
            </div>
          ))}
          {tasks.length === 0 && <p className="text-slate-500 text-sm">Belum ada tugas untuk proyek ini.</p>}
        </div>
      </div>
    </div>
  );
}
