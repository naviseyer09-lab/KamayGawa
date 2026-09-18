import { createBrowserRouter, Navigate } from "react-router";
import AppLayout from "./components/AppLayout";
import Landing from "./pages/Landing";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import Auth from "./pages/Auth";

// Worker pages
import WorkerDashboard from "./pages/worker/Dashboard";
import WorkerProfile from "./pages/worker/Profile";
import JobListings from "./pages/worker/JobListings";
import JobDetails from "./pages/worker/JobDetails";
import WorkerMatches from "./pages/worker/Matches";
import WorkerPreferences from "./pages/worker/Preferences";

// Employer pages
import EmployerDashboard from "./pages/employer/Dashboard";
import CompanyProfile from "./pages/employer/CompanyProfile";
import EmployerJobs from "./pages/employer/Jobs";
import JobPosting from "./pages/employer/JobPosting";
import WorkerSearch from "./pages/employer/WorkerSearch";
import EmployerMatching from "./pages/employer/Matching";
import EmployerMatches from "./pages/employer/Matches";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageWorkers from "./pages/admin/ManageWorkers";
import ManageEmployers from "./pages/admin/ManageEmployers";
import ManageJobs from "./pages/admin/ManageJobs";
import AdminMatching from "./pages/admin/AdminMatching";
import Reports from "./pages/admin/Reports";
import Verifications from "./pages/admin/Verifications";
import AdminSettings from "./pages/admin/Settings";

import NotificationsPage from "./pages/Notifications";

export const router = createBrowserRouter([
  // Public routes
  { path: "/", Component: Landing },
  { path: "/about", Component: About },
  { path: "/how-it-works", Component: HowItWorks },
  { path: "/jobs", Component: JobListings },
  { path: "/login", element: <Auth mode="login" /> },
  { path: "/register", element: <Auth mode="register" /> },

  // Worker routes
  {
    path: "/worker",
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/worker/dashboard" replace /> },
      { path: "dashboard", Component: WorkerDashboard },
      { path: "profile", Component: WorkerProfile },
      { path: "jobs", Component: JobListings },
      { path: "jobs/:id", Component: JobDetails },
      { path: "preferences", Component: WorkerPreferences },
      { path: "matches", Component: WorkerMatches },
      { path: "notifications", Component: NotificationsPage },
    ],
  },

  // Employer routes
  {
    path: "/employer",
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/employer/dashboard" replace /> },
      { path: "dashboard", Component: EmployerDashboard },
      { path: "profile", Component: CompanyProfile },
      { path: "jobs", Component: EmployerJobs },
      { path: "post-job", Component: JobPosting },
      { path: "workers", Component: WorkerSearch },
      { path: "matching", Component: EmployerMatching },
      { path: "matches", Component: EmployerMatches },
      { path: "notifications", Component: NotificationsPage },
    ],
  },

  // Admin routes
  {
    path: "/admin",
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      { path: "dashboard", Component: AdminDashboard },
      { path: "workers", Component: ManageWorkers },
      { path: "employers", Component: ManageEmployers },
      { path: "jobs", Component: ManageJobs },
      { path: "matching", Component: AdminMatching },
      { path: "reports", Component: Reports },
      { path: "verify", Component: Verifications },
      { path: "notifications", Component: NotificationsPage },
      { path: "settings", Component: AdminSettings },
    ],
  },

  // Fallback
  { path: "*", element: <Navigate to="/" replace /> },
]);
