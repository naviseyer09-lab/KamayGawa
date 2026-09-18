import type { UserRole } from "../types";

export const DASHBOARD_PATHS: Record<UserRole, string> = {
  admin: "/admin/dashboard",
  employer: "/employer/dashboard",
  worker: "/worker/dashboard",
};

export function resolveUserDashboardPath(role?: UserRole | string | null): string {
  switch (role) {
    case "admin":
      return DASHBOARD_PATHS.admin;
    case "employer":
      return DASHBOARD_PATHS.employer;
    case "worker":
    default:
      return DASHBOARD_PATHS.worker;
  }
}
