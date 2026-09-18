import { useState } from "react";
import { Search, Trash2, ToggleLeft, ToggleRight, Briefcase } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function ManageJobs() {
  const { jobs, employers, deleteJob, updateJob } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = jobs.filter((j) => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || j.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const toggle = (job: typeof jobs[0]) =>
    updateJob({ ...job, status: job.status === "active" ? "closed" : "active" });

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Manage Job Postings</h1>
        <span className="badge bg-blue-100 text-primary">{jobs.length} total</span>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input className="input pl-9" placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="select w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Employer</th>
              <th>Salary</th>
              <th>Vacancies</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((job) => {
              const emp = employers.find((e) => e.id === job.employerId);
              return (
                <tr key={job.id}>
                  <td>
                    <div className="font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                    <div className="text-xs text-neutral-400">{job.location} · {job.employmentType}</div>
                  </td>
                  <td>
                    <div className="text-sm text-neutral-600">{emp?.companyName ?? "—"}</div>
                  </td>
                  <td className="text-sm text-neutral-600">₱{job.salaryMin.toLocaleString()}–{job.salaryMax.toLocaleString()}</td>
                  <td className="text-sm text-neutral-600 text-center">{job.vacancies}</td>
                  <td className="text-sm text-neutral-500">{job.deadline}</td>
                  <td>
                    <span className={`badge ${job.status === "active" ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"}`}>{job.status}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggle(job)} className="text-neutral-400 hover:text-primary transition">
                        {job.status === "active" ? <ToggleRight size={20} className="text-primary" /> : <ToggleLeft size={20} />}
                      </button>
                      <button onClick={() => deleteJob(job.id)} className="text-neutral-300 hover:text-red-500 transition">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-12 text-neutral-400">
                  <Briefcase size={32} className="mx-auto mb-2 opacity-30" />
                  No jobs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
