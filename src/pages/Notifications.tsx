import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router";

const typeColor: Record<string, string> = {
  match: "bg-blue-100 text-blue-700",
  application: "bg-green-100 text-green-700",
  verification: "bg-amber-100 text-amber-700",
  system: "bg-neutral-100 text-neutral-600",
  alert: "bg-red-100 text-red-700",
};

export default function NotificationsPage() {
  const { notifications, currentUser, markNotificationRead, markAllNotificationsRead } = useApp();
  const navigate = useNavigate();

  const userNotifs = notifications
    .filter((n) => n.userId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const unread = userNotifs.filter((n) => !n.read).length;

  return (
    <div className="animate-in space-y-5 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Notifications</h1>
        {unread > 0 && (
          <button
            onClick={() => currentUser && markAllNotificationsRead(currentUser.id)}
            className="btn-ghost text-sm flex items-center gap-1.5"
          >
            <CheckCheck size={15} /> Mark all as read
          </button>
        )}
      </div>

      {userNotifs.length === 0 ? (
        <div className="card p-16 text-center text-neutral-400">
          <Bell size={40} className="mx-auto mb-3 opacity-30" />
          <div>No notifications yet.</div>
        </div>
      ) : (
        <div className="space-y-2">
          {userNotifs.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markNotificationRead(n.id);
                if (n.link) navigate(n.link);
              }}
              className={`card p-4 cursor-pointer hover:border-primary transition-all flex gap-3
                ${!n.read ? "bg-blue-50/30 border-blue-100" : ""}`}
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${typeColor[n.type] ?? "bg-neutral-100 text-neutral-500"}`}>
                <Bell size={15} />
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-2">
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{n.title}</div>
                    <div className="text-sm text-neutral-600">{n.message}</div>
                    <div className="text-xs text-neutral-400 mt-1">{n.createdAt}</div>
                  </div>
                  {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
