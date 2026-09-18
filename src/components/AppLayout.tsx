import { useState } from "react";
import { Outlet } from "react-router";
import { Menu, Bell } from "lucide-react";
import Sidebar from "./Sidebar";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, notifications, getUnreadCount, markAllNotificationsRead } = useApp();
  const navigate = useNavigate();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const unread = currentUser ? getUnreadCount(currentUser.id) : 0;
  const userNotifs = notifications
    .filter((n) => n.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const handleMarkAll = () => {
    if (currentUser) markAllNotificationsRead(currentUser.id);
  };

  const typeColor: Record<string, string> = {
    match: "bg-blue-100 text-blue-700",
    application: "bg-green-100 text-green-700",
    verification: "bg-amber-100 text-amber-700",
    system: "bg-neutral-100 text-neutral-600",
    alert: "bg-red-100 text-red-700",
  };

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className="bg-white border-b border-neutral-200 px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <button
            className="lg:hidden text-neutral-500 hover:text-neutral-800"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="flex-1" />

          {/* Notification bell */}
          <div className="relative">
            <button
              className="relative w-9 h-9 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors"
              onClick={() => setShowNotifDropdown((v) => !v)}
            >
              <Bell size={18} className="text-neutral-600" />
              {unread > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </button>

            {showNotifDropdown && (
              <div
                className="absolute right-0 top-11 w-80 bg-white rounded-2xl shadow-xl border border-neutral-200 z-50"
                style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100">
                  <span className="font-semibold text-sm text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Notifications</span>
                  {unread > 0 && (
                    <button onClick={handleMarkAll} className="text-xs text-primary hover:underline">Mark all read</button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {userNotifs.length === 0 ? (
                    <div className="px-4 py-8 text-center text-neutral-400 text-sm">No notifications yet.</div>
                  ) : (
                    userNotifs.map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-3 border-b border-neutral-50 cursor-pointer hover:bg-neutral-50 ${!n.read ? "bg-blue-50/50" : ""}`}
                        onClick={() => {
                          setShowNotifDropdown(false);
                          if (n.link) navigate(n.link);
                        }}
                      >
                        <div className="flex items-start gap-2">
                          <span className={`badge mt-0.5 ${typeColor[n.type] ?? "bg-neutral-100 text-neutral-600"}`}>{n.type}</span>
                          {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 mt-1 flex-shrink-0" />}
                        </div>
                        <div className="text-sm font-medium text-neutral-800 mt-1">{n.title}</div>
                        <div className="text-xs text-neutral-500">{n.message}</div>
                        <div className="text-xs text-neutral-400 mt-1">{n.createdAt}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Close notification dropdown on outside click */}
      {showNotifDropdown && (
        <div className="fixed inset-0 z-40" onClick={() => setShowNotifDropdown(false)} />
      )}
    </div>
  );
}
