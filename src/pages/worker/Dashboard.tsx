import { Link } from "react-router";
import { Briefcase, GitMerge, CheckCircle2, Clock, ChevronRight, Star, Award } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function WorkerDashboard() {
  const { currentWorker, jobs, matches, notifications, currentUser } = useApp();
  if (!currentWorker) return null;

  const myMatches = matches.filter((m) => m.workerId === currentWorker.id);
  const activeJobs = jobs.filter((j) => j.status === "active");
  const unreadNotifs = notifications.filter((n) => n.userId === currentUser?.id && !n.read);

  const statusColor: Record<string, string> = {
    matched: "bg-blue-100 text-blue-700",
    accepted: "bg-green-100 text-green-700",
    pending: "bg-amber-100 text-amber-700",
    declined: "bg-red-100 text-red-700",
    completed: "bg-neutral-100 text-neutral-700",
  };

  return (
    <div className="animate-in space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4">
          <img src={currentWorker.photo} alt="" className="w-16 h-16 rounded-full border-4 border-white/30 object-cover" />
          <div>
            <div className="text-blue-100 text-sm">Welcome back,</div>
            <h1 className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
              {currentWorker.firstName} {currentWorker.lastName}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              {currentWorker.isVerified ? (
                <span className="flex items-center gap-1 text-xs bg-green-400/20 text-green-200 px-2 py-0.5 rounded-full">
                  <CheckCircle2 size={11} /> Verified Worker
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-full">
                  <Clock size={11} /> Pending Verification
                </span>
              )}
              <span className="text-xs text-blue-200">{currentWorker.preferredJob}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Jobs", value: activeJobs.length, icon: Briefcase, color: "text-primary", bg: "bg-blue-50" },
          { label: "My Matches", value: myMatches.length, icon: GitMerge, color: "text-blue-700", bg: "bg-blue-50" },
          { label: "Accepted", value: myMatches.filter((m) => m.status === "accepted").length, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
          { label: "Notifications", value: unreadNotifs.length, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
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

      {/* Profile completeness */}
      {!currentWorker.isVerified && (
        <div className="card p-5 border-amber-200 bg-amber-50">
          <div className="flex items-start gap-3">
            <Award size={20} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="font-semibold text-amber-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>Complete Your Profile</div>
              <div className="text-sm text-amber-700 mb-3">Upload your TESDA certifications and complete your profile to get verified and be eligible for matching.</div>
              <Link to="/worker/profile" className="btn-accent text-sm py-2 px-4">Complete Profile</Link>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Matches */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Recent Matches</h2>
            <Link to="/worker/matches" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ChevronRight size={13} />
            </Link>
          </div>
          {myMatches.length === 0 ? (
            <div className="text-center py-8 text-neutral-400">
              <GitMerge size={32} className="mx-auto mb-2 opacity-30" />
              <div className="text-sm">No matches yet. Browse jobs and rank your preferences.</div>
              <Link to="/worker/jobs" className="btn-primary text-sm mt-3 inline-flex">Browse Jobs</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myMatches.slice(0, 4).map((m) => {
                const job = jobs.find((j) => j.id === m.jobId);
                if (!job) return null;
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 hover:bg-blue-50/50 transition">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Briefcase size={15} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-neutral-800 truncate">{job.title}</div>
                      <div className="text-xs text-neutral-400">{m.matchedAt}</div>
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

        {/* Recommended Jobs */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Recommended Jobs</h2>
            <Link to="/worker/jobs" className="text-xs text-primary hover:underline flex items-center gap-1">
              Browse all <ChevronRight size={13} />
            </Link>
          </div>
          <div className="space-y-3">
            {activeJobs.slice(0, 4).map((job) => (
              <Link
                key={job.id}
                to={`/worker/jobs/${job.id}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 hover:bg-blue-50/50 transition"
              >
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase size={15} className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-neutral-800 truncate">{job.title}</div>
                  <div className="text-xs text-neutral-400">₱{job.salaryMin.toLocaleString()} – ₱{job.salaryMax.toLocaleString()}</div>
                </div>
                <div className="flex-shrink-0">
                  <span className="badge bg-blue-100 text-blue-700">{job.employmentType}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications summary */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>My Certifications</h2>
          <Link to="/worker/profile" className="text-xs text-primary hover:underline flex items-center gap-1">
            Manage <ChevronRight size={13} />
          </Link>
        </div>
        {currentWorker.certifications.length === 0 ? (
          <div className="text-center py-6 text-neutral-400 text-sm">No certifications added yet.</div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {currentWorker.certifications.map((c) => (
              <div key={c.id} className="flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5">
                <Star size={14} className="text-accent flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-neutral-800">{c.code}</div>
                  <div className="text-xs text-neutral-400">{c.name}</div>
                </div>
                {c.verified ? (
                  <span className="badge bg-green-100 text-green-700 ml-2">Verified</span>
                ) : (
                  <span className="badge bg-amber-100 text-amber-700 ml-2">Pending</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
