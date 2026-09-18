import { useState } from "react";
import { Search, CheckCircle2, Clock, ShieldCheck, Eye, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function ManageEmployers() {
  const { employers, verifyEmployer, jobs } = useApp();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<string | null>(null);

  const filtered = employers.filter((e) => {
    return e.companyName.toLowerCase().includes(search.toLowerCase()) ||
      e.industry.toLowerCase().includes(search.toLowerCase());
  });

  const selectedEmp = modal ? employers.find((e) => e.id === modal) : null;

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Manage Employers</h1>
        <span className="badge bg-blue-100 text-primary">{employers.length} total</span>
      </div>

      <div className="card p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input className="input pl-9" placeholder="Search employers..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Industry</th>
              <th>Contact</th>
              <th>Active Jobs</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp) => {
              const empJobs = jobs.filter((j) => j.employerId === emp.id && j.status === "active");
              return (
                <tr key={emp.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <img src={emp.logo} alt="" className="w-9 h-9 rounded-lg object-cover border border-neutral-200" />
                      <div>
                        <div className="font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{emp.companyName}</div>
                        <div className="text-xs text-neutral-400">{emp.barangay}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge bg-neutral-100 text-neutral-600">{emp.industry}</span></td>
                  <td>
                    <div className="text-sm text-neutral-600">{emp.contactPerson}</div>
                    <div className="text-xs text-neutral-400">{emp.email}</div>
                  </td>
                  <td className="text-sm font-semibold text-primary">{empJobs.length}</td>
                  <td>
                    {emp.isVerified ? (
                      <span className="badge bg-green-100 text-green-700"><CheckCircle2 size={10} /> Verified</span>
                    ) : (
                      <span className="badge bg-amber-100 text-amber-700"><Clock size={10} /> Pending</span>
                    )}
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setModal(emp.id)} className="btn-ghost text-xs py-1 px-2"><Eye size={13} /> View</button>
                      {!emp.isVerified && (
                        <button onClick={() => verifyEmployer(emp.id)} className="btn-primary text-xs py-1 px-2">
                          <ShieldCheck size={13} /> Verify
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedEmp && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box max-w-xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{selectedEmp.companyName}</h2>
              <button onClick={() => setModal(null)} className="text-neutral-400 hover:text-neutral-700"><X size={20} /></button>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <img src={selectedEmp.logo} alt="" className="w-16 h-16 rounded-xl object-cover border border-neutral-200" />
              <div>
                <div className="text-neutral-600">{selectedEmp.industry}</div>
                <div className="text-sm text-neutral-400">{selectedEmp.address}</div>
                {selectedEmp.isVerified
                  ? <span className="badge bg-green-100 text-green-700 mt-1"><CheckCircle2 size={10} /> Verified</span>
                  : <span className="badge bg-amber-100 text-amber-700 mt-1"><Clock size={10} /> Pending Verification</span>
                }
              </div>
            </div>
            <p className="text-sm text-neutral-600 mb-4">{selectedEmp.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm text-neutral-600 mb-4">
              <div><span className="font-medium">Phone:</span> {selectedEmp.phone}</div>
              <div><span className="font-medium">Website:</span> {selectedEmp.website}</div>
              <div><span className="font-medium">Contact:</span> {selectedEmp.contactPerson}</div>
              <div><span className="font-medium">Position:</span> {selectedEmp.contactPosition}</div>
            </div>
            {!selectedEmp.isVerified && (
              <button onClick={() => { verifyEmployer(selectedEmp.id); setModal(null); }} className="btn-primary w-full justify-center">
                <ShieldCheck size={16} /> Verify This Employer
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
