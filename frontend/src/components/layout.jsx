import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import { useAuth } from "../lib/auth-context";
import { Bell, Menu, Search } from "lucide-react";
import { Button } from "./ui/button";

export default function Layout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 sm:flex dark:border-slate-800 dark:bg-slate-900">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Search inventory, orders, products</span>
              <kbd className="ml-6 rounded border bg-white px-1.5 py-0.5 text-[10px] dark:bg-slate-800">⌘ K</kbd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" aria-label="View notifications">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name || "StockPilot user"}</p>
              <p className="text-xs capitalize text-slate-500">{user?.role || "client"} workspace</p>
            </div>
          </div>
        </header>
        {user?.isDemo && (
          <div className="flex items-center justify-between gap-3 border-b border-orange-200 bg-orange-50 px-4 py-2 text-xs font-medium text-orange-800 sm:px-6 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-orange-200">
            <span>Demo workspace — changes are local to this browser session.</span>
            <span className="hidden sm:inline">Use the role switch by logging out to explore the other workspace.</span>
          </div>
        )}
        <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
