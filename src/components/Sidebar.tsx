import { NavLink, useNavigate } from "react-router";
import LogoMark from "./LogoMark";
import {
  LayoutDashboard, User, Briefcase, Search, Star, GitMerge, Bell,
  Building2, PlusSquare, Users, FileText, Settings, LogOut, ChevronLeft,
  BarChart3, ShieldCheck, CheckCircle2, X,
} from "lucide-react";
import { useApp } from "../context/AppContext";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const workerLinks = [
  { to: "/worker/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/worker/profile", label: "My Profile", icon: User },
  { to: "/worker/jobs", label: "Browse Jobs", icon: Briefcase },
  { to: "/worker/preferences", label: "Preferences", icon: Star },
  { to: "/worker/matches", label: "My Matches", icon: GitMerge },
  { to: "/worker/notifications", label: "Notifications", icon: Bell },
];

const employerLinks = [
  { to: "/employer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/employer/profile", label: "Company Profile", icon: Building2 },
  { to: "/employer/jobs", label: "Job Postings", icon: Briefcase },
  { to: "/employer/post-job", label: "Post a Job", icon: PlusSquare },
  { to: "/employer/workers", label: "Find Workers", icon: Search },
  { to: "/employer/matching", label: "Run Matching", icon: GitMerge },
  { to: "/employer/matches", label: "View Matches", icon: CheckCircle2 },
  { to: "/employer/notifications", label: "Notifications", icon: Bell },
];

const adminLinks = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/workers", label: "Workers", icon: Users },
  { to: "/admin/employers", label: "Employers", icon: Building2 },
  { to: "/admin/jobs", label: "Job Postings", icon: Briefcase },
  { to: "/admin/matching", label: "Matching", icon: GitMerge },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/verify", label: "Verifications", icon: ShieldCheck },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { currentUser, currentWorker, currentEmployer, logout, getUnreadCount } = useApp();
  const navigate = useNavigate();
  const role = currentUser?.role;
  const links = role === "worker" ? workerLinks : role === "employer" ? employerLinks : adminLinks;
  const unread = currentUser ? getUnreadCount(currentUser.id) : 0;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  let displayName = "Admin";
  let subtitle = "System Administrator";
  let avatar = "";
  if (role === "worker" && currentWorker) {
    displayName = `${currentWorker.firstName} ${currentWorker.lastName}`;
    subtitle = currentWorker.preferredJob || "Worker";
    avatar = currentWorker.photo;
  } else if (role === "employer" && currentEmployer) {
    displayName = currentEmployer.companyName;
    subtitle = currentEmployer.industry;
    avatar = currentEmployer.logo;
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full z-50 lg:relative lg:z-auto
          flex flex-col bg-white border-r border-neutral-200 transition-transform duration-300
          w-64 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{ minHeight: "100vh" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-neutral-100">
          <LogoMark size={36} />
          <div>
            <div className="font-bold text-sm text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>KamayGawa</div>
            <div className="text-xs text-neutral-400 capitalize">{role} Portal</div>
          </div>
          <button
            className="lg:hidden text-neutral-400 hover:text-neutral-700"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* User info */}
        {(role === "worker" || role === "employer") && (
          <div className="px-4 py-3 border-b border-neutral-100">
            <div className="flex items-center gap-3">
              <img
                src={avatar}
                alt={displayName}
                className="w-10 h-10 rounded-full object-cover border-2 border-neutral-200"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-neutral-900 truncate" style={{ fontFamily: "var(--font-display)" }}>{displayName}</div>
                <div className="text-xs text-neutral-400 truncate">{subtitle}</div>
              </div>
            </div>
          </div>
        )}

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              onClick={onClose}
            >
              <Icon size={17} className="flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {label === "Notifications" && unread > 0 && (
                <span className="badge bg-red-500 text-white text-xs px-1.5 py-0.5">{unread}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-4 border-t border-neutral-100 pt-3">
          <button
            onClick={handleLogout}
            className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
