import { Link } from "react-router";
import { Plus, Edit, Trash2, Briefcase, Users, Clock } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function EmployerJobs() {
  const { currentEmployer, jobs, deleteJob, updateJob } = useApp();
  if (!currentEmployer) return null;

  const myJobs = jobs.filter((j) => j.employerId === currentEmployer.id);

  const toggle = (job: typeof myJobs[0]) => {
    updateJob({ ...job, status: job.status === "active" ? "closed" : "active" });
  };

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Job Postings</h1>
        <Link to="/employer/post-job" className="btn-primary"><Plus size={16} /> Post Job</Link>
      </div>

      {myJobs.length === 0 ? (
        <div className="card p-16 text-center text-neutral-400">
          <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
          <div className="font-semibold mb-2">No jobs posted yet</div>
          <Link to="/employer/post-job" className="btn-primary text-sm mt-2">Post Your First Job</Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Vacancies</th>
                <th>Salary Range</th>
                <th>Type</th>
                <th>Deadline</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {myJobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <div className="font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                    <div className="text-xs text-neutral-400">{job.location} · {job.barangay}</div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1 text-neutral-600">
                      <Users size={14} /> {job.vacancies}
                    </div>
                  </td>
                  <td className="text-sm text-neutral-600">₱{job.salaryMin.toLocaleString()} – ₱{job.salaryMax.toLocaleString()}</td>
                  <td><span className="badge bg-blue-100 text-blue-700">{job.employmentType}</span></td>
                  <td>
                    <div className="flex items-center gap-1 text-sm text-neutral-500">
                      <Clock size={13} /> {job.deadline}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${job.status === "active" ? "bg-green-100 text-green-700" : "bg-neutral-100 text-neutral-500"}`}>{job.status}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggle(job)} className="text-xs text-primary hover:underline">
                        {job.status === "active" ? "Close" : "Open"}
                      </button>
                      <button onClick={() => deleteJob(job.id)} className="text-neutral-300 hover:text-red-500 transition">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
