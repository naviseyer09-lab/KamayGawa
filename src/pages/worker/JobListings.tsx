import { useState } from "react";
import { Link } from "react-router";
import { Search, MapPin, Clock, Briefcase, ChevronRight } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function JobListings() {
  const { jobs, employers } = useApp();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sectorFilter, setSectorFilter] = useState("All");

  const activeJobs = jobs.filter((j) => j.status === "active");

  const filtered = activeJobs.filter((j) => {
    const matchSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.description.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || j.employmentType === typeFilter;
    const emp = employers.find((e) => e.id === j.employerId);
    const matchSector = sectorFilter === "All" || emp?.industry === sectorFilter;
    return matchSearch && matchType && matchSector;
  });

  const sectors = ["All", ...Array.from(new Set(employers.map((e) => e.industry)))];

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Browse Jobs</h1>
        <span className="badge bg-blue-100 text-primary">{filtered.length} jobs</span>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-56 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            className="input pl-9"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="select w-auto flex-shrink-0" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">All Types</option>
          <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Project-based</option>
        </select>
        <select className="select w-auto flex-shrink-0" value={sectorFilter} onChange={(e) => setSectorFilter(e.target.value)}>
          {sectors.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card p-12 text-center text-neutral-400">
            <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
            <div>No jobs posted yet. Check back soon.</div>
          </div>
        ) : (
          filtered.map((job) => {
            const emp = employers.find((e) => e.id === job.employerId);
            return (
              <Link
                key={job.id}
                to={`/worker/jobs/${job.id}`}
                className="card p-5 flex gap-4 hover:border-primary hover:shadow-md transition-all group block"
              >
                {emp?.logo && (
                  <img
                    src={emp.logo}
                    alt={emp.companyName}
                    className="w-14 h-14 rounded-xl object-cover border border-neutral-200 flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-neutral-900 group-hover:text-primary transition-colors" style={{ fontFamily: "var(--font-display)" }}>{job.title}</h3>
                      <div className="text-sm text-neutral-500">{emp?.companyName}</div>
                    </div>
                    <ChevronRight size={18} className="text-neutral-300 group-hover:text-primary flex-shrink-0 transition-colors mt-1" />
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="flex items-center gap-1 text-xs text-neutral-400"><MapPin size={12} /> {job.location}</span>
                    <span className="flex items-center gap-1 text-xs text-neutral-400"><Clock size={12} /> Deadline: {job.deadline}</span>
                    <span className="badge bg-blue-100 text-blue-700">{job.employmentType}</span>
                    <span className="badge bg-green-100 text-green-700">{job.vacancies} opening{job.vacancies !== 1 ? "s" : ""}</span>
                  </div>
                  <div className="text-sm font-semibold text-primary mt-2">
                    ₱{job.salaryMin.toLocaleString()} – ₱{job.salaryMax.toLocaleString()} / month
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
