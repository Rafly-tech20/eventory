"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { sampleLeads } from "@/data/sample-data";
import { LeadStage } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Plus, Filter } from "lucide-react";
import { useState } from "react";

const stages: { key: LeadStage; label: string; color: string }[] = [
  { key: "new_inquiry", label: "New Inquiry", color: "bg-slate-100 text-slate-700" },
  { key: "contacted", label: "Contacted", color: "bg-blue-100 text-blue-700" },
  { key: "meeting", label: "Meeting", color: "bg-indigo-100 text-indigo-700" },
  { key: "proposal_sent", label: "Proposal Sent", color: "bg-purple-100 text-purple-700" },
  { key: "negotiation", label: "Negotiation", color: "bg-orange-100 text-orange-700" },
  { key: "won", label: "Won", color: "bg-green-100 text-green-700" },
  { key: "lost", label: "Lost", color: "bg-red-100 text-red-700" },
];

export default function CRMPage() {
  const [selectedStage, setSelectedStage] = useState<LeadStage | "all">("all");

  const filteredLeads =
    selectedStage === "all"
      ? sampleLeads
      : sampleLeads.filter((l) => l.stage === selectedStage);

  return (
    <AppLayout>
      <div className="p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">CRM & Lead Pipeline</h1>
            <p className="text-slate-500 mt-1">Manage inquiries and convert leads into projects.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            <Plus size={16} />
            New Inquiry
          </button>
        </div>

        {/* Stage Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          <button
            onClick={() => setSelectedStage("all")}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedStage === "all"
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            All Leads
          </button>
          {stages.map((stage) => (
            <button
              key={stage.key}
              onClick={() => setSelectedStage(stage.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                selectedStage === stage.key
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Lead
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Client
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Type
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Budget
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Stage
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Assigned
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                    Follow Up
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.map((lead) => {
                  const stage = stages.find((s) => s.key === lead.stage);
                  return (
                    <tr key={lead.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-900">{lead.title}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{lead.clientName}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{lead.eventType}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">
                        {formatCurrency(lead.estimatedBudget)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${stage?.color}`}
                        >
                          {stage?.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{lead.assignedTo}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {lead.nextFollowUp || "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredLeads.length === 0 && (
            <div className="text-center py-12 text-slate-500">No leads in this stage.</div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
