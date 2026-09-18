import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area
} from "recharts";
import { useApp } from "../../context/AppContext";
import { CERT_CODES, SKILLS } from "../../data/mockData";

const COLORS = ["#1d4ed8", "#f59e0b", "#16a34a", "#e11d48", "#7c3aed", "#0891b2", "#64748b"];

export default function Reports() {
  const { workers, employers, jobs, matches } = useApp();

  // Certification distribution
  const certCount: Record<string, number> = {};
  workers.forEach((w) => w.certifications.forEach((c) => {
    certCount[c.code] = (certCount[c.code] || 0) + 1;
  }));
  const certData = CERT_CODES
    .map((c) => ({ name: c.code, count: certCount[c.code] ?? 0, sector: c.sector }))
    .filter((d) => d.count > 0);

  // Skill frequency
  const skillCount: Record<string, number> = {};
  workers.forEach((w) => w.skills.forEach((s) => {
    skillCount[s.skillId] = (skillCount[s.skillId] || 0) + 1;
  }));
  const skillData = SKILLS
    .map((s) => ({ name: s.name.split(" ").slice(0, 2).join(" "), count: skillCount[s.id] ?? 0 }))
    .filter((d) => d.count > 0)
    .sort((a, b) => b.count - a.count);

  // Match scores over time
  const matchScores = matches.map((m, i) => ({ match: `#${i + 1}`, score: m.matchScore }));

  // Employment type distribution of jobs
  const typeCount: Record<string, number> = {};
  jobs.forEach((j) => { typeCount[j.employmentType] = (typeCount[j.employmentType] || 0) + 1; });
  const typeData = Object.entries(typeCount).map(([name, value]) => ({ name, value }));

  // Salary ranges
  const salaryData = [
    { range: "₱10-15k", count: jobs.filter((j) => j.salaryMin < 15000).length },
    { range: "₱15-20k", count: jobs.filter((j) => j.salaryMin >= 15000 && j.salaryMin < 20000).length },
    { range: "₱20-25k", count: jobs.filter((j) => j.salaryMin >= 20000 && j.salaryMin < 25000).length },
    { range: "₱25-30k", count: jobs.filter((j) => j.salaryMin >= 25000 && j.salaryMin < 30000).length },
    { range: "₱30k+", count: jobs.filter((j) => j.salaryMin >= 30000).length },
  ];

  // Industry distribution
  const industryCount: Record<string, number> = {};
  employers.forEach((e) => { industryCount[e.industry] = (industryCount[e.industry] || 0) + 1; });
  const industryData = Object.entries(industryCount).map(([name, value]) => ({ name, value }));

  const matchSuccessRate = matches.length > 0
    ? Math.round((matches.filter((m) => m.status === "accepted" || m.status === "completed").length / matches.length) * 100)
    : 0;

  return (
    <div className="animate-in space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Reports & Analytics</h1>
        <p className="text-sm text-neutral-500">KamayGawa system statistics and matching performance.</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total Workers", value: workers.length },
          { label: "Active Employers", value: employers.filter((e) => e.isActive).length },
          { label: "Open Jobs", value: jobs.filter((j) => j.status === "active").length },
          { label: "Total Matches", value: matches.length },
          { label: "Success Rate", value: `${matchSuccessRate}%` },
        ].map(({ label, value }) => (
          <div key={label} className="stat-card text-center">
            <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{value}</div>
            <div className="text-xs text-neutral-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Certification distribution */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Worker Certifications</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={certData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top skills */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Most Common Skills</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={skillData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#f59e0b" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Match scores */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Match Score Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={matchScores}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="match" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
              <Tooltip formatter={(v) => [`${v}%`, "Score"]} />
              <Area type="monotone" dataKey="score" stroke="#1d4ed8" fill="url(#scoreGrad)" strokeWidth={2} dot={{ r: 4, fill: "#1d4ed8" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Salary ranges */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Job Salary Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={salaryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="range" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Industry pie */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Employers by Industry</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={industryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                {industryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Job type pie */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Jobs by Employment Type</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={typeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                {typeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Match details table */}
      <div className="card p-5">
        <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Match Log</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr><th>#</th><th>Worker</th><th>Job</th><th>Employer</th><th>Score</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {matches.map((m, i) => {
                const worker = workers.find((w) => w.id === m.workerId);
                const job = jobs.find((j) => j.id === m.jobId);
                const emp = employers.find((e) => e.id === m.employerId);
                return (
                  <tr key={m.id}>
                    <td className="text-neutral-400 font-mono text-xs">{i + 1}</td>
                    <td className="text-sm font-medium text-neutral-800">{worker?.firstName} {worker?.lastName}</td>
                    <td className="text-sm text-neutral-600">{job?.title}</td>
                    <td className="text-sm text-neutral-500">{emp?.companyName}</td>
                    <td><span className="font-bold text-primary text-sm">{m.matchScore}%</span></td>
                    <td>
                      <span className={`badge capitalize ${
                        m.status === "accepted" || m.status === "completed" ? "bg-green-100 text-green-700" :
                        m.status === "matched" ? "bg-blue-100 text-blue-700" :
                        m.status === "pending" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-700"
                      }`}>{m.status}</span>
                    </td>
                    <td className="text-xs text-neutral-400">{m.matchedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
