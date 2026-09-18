import { useApp } from "../../context/AppContext";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { Users, Building2, Briefcase, GitMerge, CheckCircle2, TrendingUp, Award, AlertCircle } from "lucide-react";

const COLORS = ["#1d4ed8", "#f59e0b", "#16a34a", "#e11d48", "#7c3aed", "#0891b2"];

export default function AdminDashboard() {
  const { workers, employers, jobs, matches } = useApp();

  const totalWorkers = workers.length;
  const verifiedWorkers = workers.filter((w) => w.isVerified).length;
  const totalEmployers = employers.length;
  const verifiedEmployers = employers.filter((e) => e.isVerified).length;
  const activeJobs = jobs.filter((j) => j.status === "active").length;
  const totalMatches = matches.length;
  const acceptedMatches = matches.filter((m) => m.status === "accepted" || m.status === "completed").length;
  const pendingVerifs = workers.filter((w) => !w.isVerified).length + employers.filter((e) => !e.isVerified).length;

  const matchSuccessRate = totalMatches > 0 ? Math.round((acceptedMatches / totalMatches) * 100) : 0;

  const matchByStatus = [
    { name: "Matched", value: matches.filter((m) => m.status === "matched").length },
    { name: "Accepted", value: matches.filter((m) => m.status === "accepted").length },
    { name: "Pending", value: matches.filter((m) => m.status === "pending").length },
    { name: "Declined", value: matches.filter((m) => m.status === "declined").length },
    { name: "Completed", value: matches.filter((m) => m.status === "completed").length },
  ].filter((d) => d.value > 0);

  const skillCount: Record<string, number> = {};
  workers.forEach((w) => w.skills.forEach((s) => {
    skillCount[s.skillId] = (skillCount[s.skillId] || 0) + 1;
  }));

  const skillNames: Record<string, string> = {
    s1: "Electrical Wiring", s2: "Plumbing", s3: "Welding (SMAW)",
    s4: "Carpentry", s5: "Masonry", s6: "HVAC", s7: "Automotive",
  };
  const topSkills = Object.entries(skillCount)
    .filter(([id]) => skillNames[id])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([id, count]) => ({ name: skillNames[id], count }));

  const matchScoreData = matches.map((m, i) => ({
    name: `M${i + 1}`,
    score: m.matchScore,
  }));

  return (
    <div className="animate-in space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Admin Dashboard</h1>
        <p className="text-sm text-neutral-500">KamayGawa System Overview — Cabanatuan City, Nueva Ecija</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Workers", value: totalWorkers, sub: `${verifiedWorkers} verified`, icon: Users, color: "text-primary", bg: "bg-blue-50" },
          { label: "Employers", value: totalEmployers, sub: `${verifiedEmployers} verified`, icon: Building2, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Active Jobs", value: activeJobs, sub: `${jobs.length} total`, icon: Briefcase, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Total Matches", value: totalMatches, sub: `${matchSuccessRate}% success`, icon: GitMerge, color: "text-violet-600", bg: "bg-violet-50" },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="stat-card">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <div className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
            <div className="text-sm text-neutral-700 font-medium">{label}</div>
            <div className="text-xs text-neutral-400">{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Accepted Matches", value: acceptedMatches, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
          { label: "Unmatched Workers", value: totalWorkers - matches.map((m) => m.workerId).filter((v, i, a) => a.indexOf(v) === i).length, icon: Users, color: "text-orange-600", bg: "bg-orange-50" },
          { label: "Pending Verifications", value: pendingVerifs, icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Success Rate", value: `${matchSuccessRate}%`, icon: TrendingUp, color: "text-teal-600", bg: "bg-teal-50" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="stat-card">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <div className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
            <div className="text-sm text-neutral-600">{label}</div>
          </div>
        ))}
      </div>

      {pendingVerifs > 0 && (
        <div className="card p-4 border-amber-200 bg-amber-50 flex items-center gap-3">
          <AlertCircle size={18} className="text-amber-600 flex-shrink-0" />
          <div className="text-sm text-amber-800">
            <strong>{pendingVerifs} account{pendingVerifs !== 1 ? "s" : ""}</strong> pending verification.
            <a href="/admin/verify" className="ml-2 text-primary font-semibold hover:underline">Review now →</a>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Match score distribution */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Match Score Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={matchScoreData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
              <Tooltip formatter={(v) => [`${v}%`, "Score"]} />
              <Bar dataKey="score" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Match status pie */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Matches by Status</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={matchByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                {matchByStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top skills */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Most Common Worker Skills</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topSkills} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={110} />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Verification status */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Verification Status</h2>
          <div className="space-y-4">
            {[
              { label: "Verified Workers", value: verifiedWorkers, total: totalWorkers, color: "bg-primary" },
              { label: "Verified Employers", value: verifiedEmployers, total: totalEmployers, color: "bg-indigo-500" },
              { label: "Accepted Matches", value: acceptedMatches, total: totalMatches, color: "bg-green-500" },
            ].map(({ label, value, total, color }) => (
              <div key={label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-neutral-600">{label}</span>
                  <span className="font-semibold text-neutral-800">{value}/{total}</span>
                </div>
                <div className="progress-bar">
                  <div className={`progress-fill ${color}`} style={{ width: total > 0 ? `${(value / total) * 100}%` : "0%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
