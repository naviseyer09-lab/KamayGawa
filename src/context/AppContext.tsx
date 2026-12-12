import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

import type {
  User,
  Worker,
  Employer,
  Job,
  Match,
  Notification,
  UserRole,
} from "../types";

import {
  users as initialUsers,
  workers as initialWorkers,
  employers as initialEmployers,
  jobs as initialJobs,
  initialMatches,
  notifications as initialNotifications,
} from "../data/mockData";

import { runGaleShapley } from "../lib/galeShapley";
import { apiRequest } from "../services/api";

interface AuthResult {
  success: boolean;
  message: string;
  role?: UserRole;
  user?: User;
}

interface AppContextType {
  currentUser: User | null;
  users: User[];
  workers: Worker[];
  employers: Employer[];
  jobs: Job[];
  matches: Match[];
  notifications: Notification[];

  authLoading: boolean;

  login: (email: string, password: string) => Promise<AuthResult>;
  logout: () => void;

  register: (
    data: Partial<User> & {
      role: string;
      firstName?: string;
      lastName?: string;
      companyName?: string;
    }
  ) => Promise<AuthResult>;

  currentWorker: Worker | null;
  currentEmployer: Employer | null;

  updateWorker: (w: Worker) => void;
  updateEmployer: (e: Employer) => void;
  addJob: (j: Job) => void;
  updateJob: (j: Job) => void;
  deleteJob: (id: string) => void;
  verifyWorker: (id: string) => void;
  verifyEmployer: (id: string) => void;
  verifyCertification: (workerId: string, certId: string) => void;
  runMatching: () => Match[];
  updateMatchStatus: (matchId: string, status: Match["status"]) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  addNotification: (n: Omit<Notification, "id" | "createdAt">) => void;
  getUnreadCount: (userId: string) => number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [authLoading, setAuthLoading] = useState(true);

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [workers, setWorkers] = useState<Worker[]>(initialWorkers);
  const [employers, setEmployers] = useState<Employer[]>(initialEmployers);
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [notifications, setNotifications] = useState<Notification[]>(
    initialNotifications
  );

  // Convert backend user into frontend user format.
  const createFrontendUser = (data: any): User => ({
    id: String(data.id),
    email: data.email,
    password: "",
    role: data.role as UserRole,
    createdAt: data.createdAt || new Date().toISOString(),
  });

  // Restore login session when browser refreshes.
  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      const token = localStorage.getItem("kamaygawa_token");

      if (!token) {
        if (active) setAuthLoading(false);
        return;
      }

      try {
        const response = await apiRequest("/auth/me");

        if (!active) return;

        const user = createFrontendUser(response.user);

        setCurrentUser(user);
        setUsers((previous) => [
          ...previous.filter((item) => item.id !== user.id),
          user,
        ]);
      } catch (error) {
        localStorage.removeItem("kamaygawa_token");
        localStorage.removeItem("kamaygawa_user");

        if (active) setCurrentUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  // LOGIN USING MYSQL BACKEND
  const login = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      try {
        const response = await apiRequest("/auth/login", {
          method: "POST",
          body: JSON.stringify({
            email,
            password,
          }),
        });

        if (!response.success || !response.token || !response.user) {
          return {
            success: false,
            message: response.message || "Login failed.",
          };
        }

        localStorage.setItem("kamaygawa_token", response.token);

        const user = createFrontendUser(response.user);

        localStorage.setItem(
          "kamaygawa_user",
          JSON.stringify(user)
        );

        setCurrentUser(user);

        setUsers((previous) => [
          ...previous.filter((item) => item.id !== user.id),
          user,
        ]);

        return {
          success: true,
          message: response.message || "Login successful.",
          role: user.role,
          user,
        };
      } catch (error) {
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : "Unable to connect to server.",
        };
      }
    },
    []
  );

  // LOGOUT
  const logout = useCallback(() => {
    localStorage.removeItem("kamaygawa_token");
    localStorage.removeItem("kamaygawa_user");

    setCurrentUser(null);
  }, []);

  // REGISTER USING MYSQL BACKEND
  const register = useCallback(
    async (data: any): Promise<AuthResult> => {
      try {
        if (!["worker", "employer"].includes(data.role)) {
          return {
            success: false,
            message: "Public admin registration is not allowed.",
          };
        }

        const response = await apiRequest("/auth/register", {
          method: "POST",
          body: JSON.stringify({
            email: data.email,
            password: data.password,
            role: data.role,
            firstName: data.firstName,
            lastName: data.lastName,
            companyName: data.companyName,
          }),
        });

        if (!response.success || !response.token || !response.user) {
          return {
            success: false,
            message: response.message || "Registration failed.",
          };
        }

        localStorage.setItem("kamaygawa_token", response.token);

        const user = createFrontendUser(response.user);

        localStorage.setItem(
          "kamaygawa_user",
          JSON.stringify(user)
        );

        setCurrentUser(user);

        setUsers((previous) => [
          ...previous.filter((item) => item.id !== user.id),
          user,
        ]);

        return {
          success: true,
          message: response.message || "Account created successfully.",
          role: user.role,
          user,
        };
      } catch (error) {
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : "Registration failed.",
        };
      }
    },
    []
  );

  const currentWorker = currentUser
    ? workers.find((w) => w.userId === currentUser.id) ?? null
    : null;

  const currentEmployer = currentUser
    ? employers.find((e) => e.userId === currentUser.id) ?? null
    : null;

  const updateWorker = useCallback((w: Worker) => {
    setWorkers((prev) => prev.map((x) => (x.id === w.id ? w : x)));
  }, []);

  const updateEmployer = useCallback((e: Employer) => {
    setEmployers((prev) => prev.map((x) => (x.id === e.id ? e : x)));
  }, []);

  const addJob = useCallback((j: Job) => {
    setJobs((prev) => [...prev, j]);
  }, []);

  const updateJob = useCallback((j: Job) => {
    setJobs((prev) => prev.map((x) => (x.id === j.id ? j : x)));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }, []);

  const verifyWorker = useCallback((id: string) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isVerified: true } : w))
    );
  }, []);

  const verifyEmployer = useCallback((id: string) => {
    setEmployers((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isVerified: true } : e))
    );
  }, []);

  const verifyCertification = useCallback(
    (workerId: string, certId: string) => {
      setWorkers((prev) =>
        prev.map((w) => {
          if (w.id !== workerId) return w;

          return {
            ...w,
            certifications: w.certifications.map((c) =>
              c.id === certId ? { ...c, verified: true } : c
            ),
          };
        })
      );
    },
    []
  );

  const runMatching = useCallback(() => {
    const gsResults = runGaleShapley(workers, jobs, employers);

    const newMatches: Match[] = gsResults.map((r) => ({
      id: `m${Date.now()}-${r.workerId}`,
      workerId: r.workerId,
      jobId: r.jobId,
      employerId: r.employerId,
      matchScore: r.score,
      status: "matched" as const,
      reasons: r.reasons,
      matchedAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }));

    setMatches(newMatches);

    for (const m of newMatches) {
      const worker = workers.find((w) => w.id === m.workerId);
      const job = jobs.find((j) => j.id === m.jobId);
      const employer = employers.find((e) => e.id === m.employerId);

      if (worker && job && employer) {
        setNotifications((prev) => [
          ...prev,
          {
            id: `n${Date.now()}-${m.workerId}`,
            userId: worker.userId,
            title: "New Match Found!",
            message: `You matched to ${job.title} at ${employer.companyName}.`,
            type: "match",
            read: false,
            createdAt: new Date().toISOString().split("T")[0],
            link: "/worker/matches",
          },
        ]);
      }
    }

    return newMatches;
  }, [workers, jobs, employers]);

  const updateMatchStatus = useCallback(
    (matchId: string, status: Match["status"]) => {
      setMatches((prev) =>
        prev.map((m) =>
          m.id === matchId
            ? {
                ...m,
                status,
                updatedAt: new Date().toISOString().split("T")[0],
              }
            : m
        )
      );
    },
    []
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback((userId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.userId === userId ? { ...n, read: true } : n))
    );
  }, []);

  const addNotification = useCallback(
    (n: Omit<Notification, "id" | "createdAt">) => {
      setNotifications((prev) => [
        ...prev,
        {
          ...n,
          id: `n${Date.now()}`,
          createdAt: new Date().toISOString().split("T")[0],
        },
      ]);
    },
    []
  );

  const getUnreadCount = useCallback(
    (userId: string) =>
      notifications.filter((n) => n.userId === userId && !n.read).length,
    [notifications]
  );

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        workers,
        employers,
        jobs,
        matches,
        notifications,
        authLoading,
        login,
        logout,
        register,
        currentWorker,
        currentEmployer,
        updateWorker,
        updateEmployer,
        addJob,
        updateJob,
        deleteJob,
        verifyWorker,
        verifyEmployer,
        verifyCertification,
        runMatching,
        updateMatchStatus,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        getUnreadCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);

  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }

  return ctx;
}