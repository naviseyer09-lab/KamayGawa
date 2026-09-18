import { useState } from "react";
import { Search, CheckCircle2, Clock, Award, ShieldCheck, Eye, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { SKILLS } from "../../data/mockData";

export default function ManageWorkers() {
  const { workers, verifyWorker, verifyCertification } = useApp();
  const [search, setSearch] = useState("");
  const [verifiedFilter, setVerifiedFilter] = useState("all");
  const [modal, setModal] = useState<string | null>(null);

  const filtered = workers.filter((w) => {
    const name = `${w.firstName} ${w.lastName}`.toLowerCase();
    const matchSearch = name.includes(search.toLowerCase()) || w.preferredJob.toLowerCase().includes(search.toLowerCase());
    const matchVerified = verifiedFilter === "all" ? true : verifiedFilter === "verified" ? w.isVerified : !w.isVerified;
    return matchSearch && matchVerified;
  });

  const selectedWorker = modal ? workers.find((w) => w.id === modal) : null;

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Manage Workers</h1>
        <span className="badge bg-blue-100 text-primary">{workers.length} total</span>
      </div>

      <div className="card p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input className="input pl-9" placeholder="Search workers..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="select w-auto" value={verifiedFilter} onChange={(e) => setVerifiedFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="verified">Verified</option>
          <option value="unverified">Pending</option>
        </select>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Worker</th>
              <th>Preferred Job</th>
              <th>Experience</th>
              <th>Certifications</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((w) => (
              <tr key={w.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <img src={w.photo} alt="" className="w-9 h-9 rounded-full object-cover border border-neutral-200" />
                    <div>
                      <div className="font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{w.firstName} {w.lastName}</div>
                      <div className="text-xs text-neutral-400">{w.barangay}</div>
                    </div>
                  </div>
                </td>
                <td className="text-sm text-neutral-600">{w.preferredJob}</td>
                <td className="text-sm text-neutral-600">{w.experience} yrs</td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {w.certifications.map((c) => (
                      <span key={c.id} className={`badge ${c.verified ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>{c.code}</span>
                    ))}
                  </div>
                </td>
                <td>
                  {w.isVerified ? (
                    <span className="badge bg-green-100 text-green-700"><CheckCircle2 size={10} /> Verified</span>
                  ) : (
                    <span className="badge bg-amber-100 text-amber-700"><Clock size={10} /> Pending</span>
                  )}
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setModal(w.id)} className="btn-ghost text-xs py-1 px-2">
                      <Eye size={13} /> View
                    </button>
                    {!w.isVerified && (
                      <button onClick={() => verifyWorker(w.id)} className="btn-primary text-xs py-1 px-2">
                        <ShieldCheck size={13} /> Verify
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Worker detail modal */}
      {selectedWorker && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box max-w-xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{selectedWorker.firstName} {selectedWorker.lastName}</h2>
              <button onClick={() => setModal(null)} className="text-neutral-400 hover:text-neutral-700"><X size={20} /></button>
            </div>
            <div className="flex items-center gap-3 mb-5">
              <img src={selectedWorker.photo} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-neutral-200" />
              <div>
                <div className="text-neutral-600">{selectedWorker.preferredJob}</div>
                <div className="text-sm text-neutral-400">{selectedWorker.barangay} · {selectedWorker.experience} yrs exp</div>
                {selectedWorker.isVerified ? (
                  <span className="badge bg-green-100 text-green-700 mt-1"><CheckCircle2 size={10} /> Verified</span>
                ) : (
                  <span className="badge bg-amber-100 text-amber-700 mt-1"><Clock size={10} /> Pending</span>
                )}
              </div>
            </div>
            <div className="text-sm text-neutral-600 mb-4">{selectedWorker.bio}</div>

            <h3 className="font-bold text-neutral-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>Certifications</h3>
            {selectedWorker.certifications.length === 0 ? (
              <div className="text-sm text-neutral-400 mb-4">No certifications.</div>
            ) : (
              <div className="space-y-2 mb-4">
                {selectedWorker.certifications.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-xl">
                    <div>
                      <div className="text-sm font-medium text-neutral-800">{c.code} — {c.name}</div>
                      <div className="text-xs text-neutral-400">Issued: {c.issuedDate} · Expires: {c.expiryDate}</div>
                    </div>
                    {c.verified ? (
                      <span className="badge bg-green-100 text-green-700">Verified</span>
                    ) : (
                      <button
                        onClick={() => verifyCertification(selectedWorker.id, c.id)}
                        className="btn-primary text-xs py-1 px-2"
                      >
                        <ShieldCheck size={12} /> Verify
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            <h3 className="font-bold text-neutral-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>Skills</h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {selectedWorker.skills.map((ws) => {
                const skill = SKILLS.find((s) => s.id === ws.skillId);
                return (
                  <span key={ws.skillId} className="badge bg-blue-100 text-blue-700">
                    {skill?.name} <span className="ml-1 opacity-60">({ws.proficiency})</span>
                  </span>
                );
              })}
            </div>

            {!selectedWorker.isVerified && (
              <button onClick={() => { verifyWorker(selectedWorker.id); setModal(null); }} className="btn-primary w-full justify-center">
                <ShieldCheck size={16} /> Verify This Worker
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
