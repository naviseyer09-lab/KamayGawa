import { ShieldCheck, Award, Building2, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function Verifications() {
  const { workers, employers, verifyWorker, verifyEmployer, verifyCertification } = useApp();

  const pendingWorkers = workers.filter((w) => !w.isVerified);
  const pendingCerts = workers.flatMap((w) =>
    w.certifications.filter((c) => !c.verified).map((c) => ({ worker: w, cert: c }))
  );
  const pendingEmployers = employers.filter((e) => !e.isVerified);

  const total = pendingWorkers.length + pendingCerts.length + pendingEmployers.length;

  return (
    <div className="animate-in space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Verifications</h1>
        <p className="text-sm text-neutral-500">{total} pending item{total !== 1 ? "s" : ""} require review.</p>
      </div>

      {/* Pending workers */}
      {pendingWorkers.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck size={18} className="text-amber-600" />
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Workers Awaiting Verification</h2>
            <span className="badge bg-amber-100 text-amber-700 ml-auto">{pendingWorkers.length}</span>
          </div>
          <div className="space-y-3">
            {pendingWorkers.map((w) => (
              <div key={w.id} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <img src={w.photo} alt="" className="w-10 h-10 rounded-full object-cover border border-neutral-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-neutral-800 text-sm" style={{ fontFamily: "var(--font-display)" }}>{w.firstName} {w.lastName}</div>
                  <div className="text-xs text-neutral-500">{w.preferredJob} · {w.experience} yrs exp · {w.barangay}</div>
                </div>
                <button onClick={() => verifyWorker(w.id)} className="btn-primary text-xs py-1.5 px-3 flex-shrink-0">
                  <ShieldCheck size={13} /> Verify Worker
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pending certifications */}
      {pendingCerts.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Award size={18} className="text-blue-600" />
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Certifications Awaiting Verification</h2>
            <span className="badge bg-blue-100 text-blue-700 ml-auto">{pendingCerts.length}</span>
          </div>
          <div className="space-y-3">
            {pendingCerts.map(({ worker, cert }) => (
              <div key={cert.id} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <img src={worker.photo} alt="" className="w-10 h-10 rounded-full object-cover border border-neutral-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-neutral-800 text-sm" style={{ fontFamily: "var(--font-display)" }}>{worker.firstName} {worker.lastName}</div>
                  <div className="text-xs text-neutral-500">{cert.code} — {cert.name}</div>
                  <div className="text-xs text-neutral-400">Issued: {cert.issuedDate} · Expires: {cert.expiryDate}</div>
                </div>
                <button onClick={() => verifyCertification(worker.id, cert.id)} className="btn-primary text-xs py-1.5 px-3 flex-shrink-0">
                  <CheckCircle2 size={13} /> Verify Cert
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pending employers */}
      {pendingEmployers.length > 0 && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Building2 size={18} className="text-violet-600" />
            <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Employers Awaiting Verification</h2>
            <span className="badge bg-violet-100 text-violet-700 ml-auto">{pendingEmployers.length}</span>
          </div>
          <div className="space-y-3">
            {pendingEmployers.map((emp) => (
              <div key={emp.id} className="flex items-center gap-3 p-3 bg-violet-50 rounded-xl border border-violet-100">
                <img src={emp.logo} alt="" className="w-10 h-10 rounded-xl object-cover border border-neutral-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-neutral-800 text-sm" style={{ fontFamily: "var(--font-display)" }}>{emp.companyName}</div>
                  <div className="text-xs text-neutral-500">{emp.industry} · {emp.contactPerson}</div>
                </div>
                <button onClick={() => verifyEmployer(emp.id)} className="btn-primary text-xs py-1.5 px-3 flex-shrink-0">
                  <ShieldCheck size={13} /> Verify Employer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {total === 0 && (
        <div className="card p-16 text-center text-neutral-400">
          <CheckCircle2 size={48} className="mx-auto mb-3 text-green-400" />
          <div className="font-semibold text-neutral-700 mb-1">All caught up!</div>
          <div className="text-sm">No pending verifications at this time.</div>
        </div>
      )}
    </div>
  );
}
