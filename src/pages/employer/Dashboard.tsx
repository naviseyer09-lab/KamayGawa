import { Link } from "react-router";
import { Briefcase, Users, GitMerge, CheckCircle2, ChevronRight, Plus } from "lucide-react";
import { useApp } from "../../context/AppContext";

const statusColor: Record<string, string> = {
  matched: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  declined: "bg-red-100 text-red-700",
  completed: "bg-neutral-100 text-neutral-700",
};

export default function EmployerDashboard() {
  const { currentEmployer, jobs, matches, workers } = useApp();
  if (!currentEmployer) return null;

  const myJobs = jobs.filter((j) => j.employerId === currentEmployer.id);
  const activeJobs = myJobs.filter((j) => j.status === "active");
  const myMatches = matches.filter((m) => m.employerId === currentEmployer.id);
  const recentMatches = myMatches.slice(0, 5);

  return (
    <div className="animate-in space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4">
          <img src={currentEmployer.logo} alt="" className="w-16 h-16 rounded-full border-4 border-white/30 object-cover" />
          <div>
            <div className="text-blue-100 text-sm">Welcome back,</div>
            <h1 className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-display)" }}>{currentEmployer.companyName}</h1>
            <div className="text-blue-200 text-sm mt-1">{currentEmployer.industry} · {currentEmployer.barangay}, Cabanatuan</div>
          </div>
          <Link to="/employer/post-job" className="btn-accent ml-auto">
            <Plus size={16} /> Post Job
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Jobs", value: activeJobs.length, icon: Briefcase, color: "text-primary", bg: "bg-blue-50" },
          { label: "Total Postings", value: myJobs.length, icon: Briefcase, color: "text-neutral-600", bg: "bg-neutral-100" },
          { label: "Matches", value: myMatches.length, icon: GitMerge, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Accepted", value: myMatches.filter((m) => m.status === "accepted").length, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="stat-card">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <div className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
            <div className="text-sm text-neutral-500">{label}</div>
          </div>
        ))}
      </div>

      {!currentEmployer.isVerified && (
        <div className="card p-5 border-amber-200 bg-amber-50">
          <div className="font-semibold text-amber-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>Account Pending Verification</div>
          <div className="text-sm text-amber-700">Your company account is pending admin verification. Jobs will be published once verified.</div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* My Jobs */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>My Job Postings</h2>
            <Link to="/employer/jobs" className="text-xs text-primary hover:underline flex items-center gap-1">View all <ChevronRight size={13} /></Link>
          </div>
          {myJobs.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-neutral-400 text-sm mb-3">No jobs posted yet.</div>
              <Link to="/employer/post-job" className="btn-primary text-sm">Post a Job</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myJobs.slice(0, 4).map((job) => (
                <div key={job.id} className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-neutral-800 truncate" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                    <div className="text-xs text-neutral-400">{job.vacancies} vacancy · Deadline: {job.deadline}</div>
                  </div>
                  <span className={`badge ${job.status === "active" ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"}`}>{job.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Matches */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Recent Matches</h2>
            <Link to="/employer/matches" className="text-xs text-primary hover:underline flex items-center gap-1">View all <ChevronRight size={13} /></Link>
          </div>
          {recentMatches.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-neutral-400 text-sm mb-3">No matches yet.</div>
              <Link to="/employer/matching" className="btn-primary text-sm">Run Matching</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentMatches.map((m) => {
                const worker = workers.find((w) => w.id === m.workerId);
                const job = jobs.find((j) => j.id === m.jobId);
                if (!worker || !job) return null;
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50">
                    <img src={worker.photo} alt="" className="w-9 h-9 rounded-full object-cover border border-neutral-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-neutral-800 truncate" style={{ fontFamily: "var(--font-display)" }}>{worker.firstName} {worker.lastName}</div>
                      <div className="text-xs text-neutral-400 truncate">{job.title}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs font-bold text-primary">{m.matchScore}%</span>
                      <span className={`badge ${statusColor[m.status]}`}>{m.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
