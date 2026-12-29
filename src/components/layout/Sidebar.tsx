"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Building2,
  Calendar,
  Package,
  Truck,
  DollarSign,
  FileText,
  MessageSquare,
  BarChart3,
  Settings,
  Map,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { currentUser } from "@/data/sample-data";
import { Suspense, useState } from "react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/crm", label: "CRM & Leads", icon: Users },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/venues", label: "Venue Designer", icon: Map },
  { href: "/clients", label: "Clients", icon: Building2 },
  { href: "/schedule", label: "Schedule", icon: Calendar },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/vendors", label: "Vendors", icon: Truck },
  { href: "/finance", label: "Finance", icon: DollarSign },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/communication", label: "Communication", icon: MessageSquare },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavigationLinks({ pathname, onNavigate }: { pathname?: string | null; onNavigate?: () => void }) {
  return (
    <>
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              isActive
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Icon size={18} />
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return <NavigationLinks pathname={pathname} onNavigate={onNavigate} />;
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-slate-900 text-slate-200 flex flex-col z-40 transition-transform duration-300",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-800">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center font-bold text-white text-lg">
              E
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">EVENTORA</h1>
              <p className="text-xs text-slate-400">Plan Smart. Design Better.</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <Suspense fallback={<NavigationLinks onNavigate={() => setMobileOpen(false)} />}>
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </Suspense>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-400 capitalize">
                {currentUser.role.replace(/_/g, " ")}
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
