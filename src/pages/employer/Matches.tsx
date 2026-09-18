import { useState } from "react";
import { GitMerge, CheckCircle2, XCircle, Star } from "lucide-react";
import { useApp } from "../../context/AppContext";

const statusColor: Record<string, string> = {
  matched: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  declined: "bg-red-100 text-red-700",
  completed: "bg-neutral-100 text-neutral-700",
};

export default function EmployerMatches() {
  const { currentEmployer, matches, jobs, workers: allWorkers, updateMatchStatus } = useApp();
  const [selected, setSelected] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("All");

  if (!currentEmployer) return null;

  const myMatches = matches
    .filter((m) => m.employerId === currentEmployer.id)
    .filter((m) => statusFilter === "All" || m.status === statusFilter)
    .sort((a, b) => b.matchScore - a.matchScore);

  const selectedMatch = myMatches.find((m) => m.id === selected);
  const selectedWorker = selectedMatch ? allWorkers.find((w) => w.id === selectedMatch.workerId) : null;
  const selectedJob = selectedMatch ? jobs.find((j) => j.id === selectedMatch.jobId) : null;

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Match Results</h1>
        <div className="flex gap-2">
          {["All", "matched", "accepted", "pending", "declined", "completed"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`badge cursor-pointer transition-all capitalize ${statusFilter === s ? "bg-primary text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {myMatches.length === 0 ? (
        <div className="card p-16 text-center text-neutral-400">
          <GitMerge size={48} className="mx-auto mb-4 opacity-30" />
          <div>No matches found. Run the matching algorithm first.</div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Match list */}
          <div className="space-y-3">
            {myMatches.map((m) => {
              const worker = allWorkers.find((w) => w.id === m.workerId);
              const job = jobs.find((j) => j.id === m.jobId);
              if (!worker || !job) return null;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  className={`card p-4 cursor-pointer transition-all hover:border-primary hover:shadow-md ${selected === m.id ? "border-primary shadow-md" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <img src={worker.photo} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-neutral-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-neutral-900 truncate" style={{ fontFamily: "var(--font-display)" }}>{worker.firstName} {worker.lastName}</div>
                      <div className="text-xs text-neutral-500 truncate">{job.title}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`badge ${statusColor[m.status]}`}>{m.status}</span>
                        <span className="text-xs text-neutral-400">{m.matchedAt}</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{m.matchScore}%</div>
                      <div className="text-xs text-neutral-400">match</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detail panel */}
          {selectedMatch && selectedWorker && selectedJob ? (
            <div className="card p-6 animate-in">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-neutral-100">
                <img src={selectedWorker.photo} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-neutral-200" />
                <div>
                  <div className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{selectedWorker.firstName} {selectedWorker.lastName}</div>
                  <div className="text-sm text-neutral-500">{selectedWorker.preferredJob}</div>
                  <span className={`badge mt-1 ${statusColor[selectedMatch.status]}`}>{selectedMatch.status}</span>
                </div>
                <div className="ml-auto text-center">
                  <div className="text-3xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{selectedMatch.matchScore}%</div>
                  <div className="text-xs text-neutral-400">match score</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                  <span>Match Score</span><span>{selectedMatch.matchScore}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${selectedMatch.matchScore}%` }} />
                </div>
              </div>

              <div className="mb-5">
                <div className="font-semibold text-sm text-neutral-700 mb-2 flex items-center gap-1.5" style={{ fontFamily: "var(--font-display)" }}>
                  <Star size={14} className="text-accent" /> Why This Match
                </div>
                <ul className="space-y-1">
                  {selectedMatch.reasons.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                      <CheckCircle2 size={13} className="text-green-500 mt-0.5 flex-shrink-0" /> {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-neutral-50 rounded-xl p-4 mb-4">
                <div className="text-sm font-semibold text-neutral-700 mb-2">Worker Details</div>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-500">
                  <div><span className="font-medium text-neutral-700">Experience: </span>{selectedWorker.experience} years</div>
                  <div><span className="font-medium text-neutral-700">Available: </span>{selectedWorker.availability}</div>
                  <div><span className="font-medium text-neutral-700">Location: </span>{selectedWorker.barangay}</div>
                  <div><span className="font-medium text-neutral-700">Expected: </span>₱{selectedWorker.preferredSalaryMin.toLocaleString()}–₱{selectedWorker.preferredSalaryMax.toLocaleString()}</div>
                </div>
              </div>

              {selectedMatch.status === "matched" && (
                <div className="flex gap-2">
                  <button onClick={() => updateMatchStatus(selectedMatch.id, "accepted")} className="btn-primary flex-1 justify-center">
                    <CheckCircle2 size={15} /> Accept
                  </button>
                  <button onClick={() => updateMatchStatus(selectedMatch.id, "declined")} className="btn-ghost flex-1 justify-center text-red-500 hover:bg-red-50">
                    <XCircle size={15} /> Decline
                  </button>
                </div>
              )}
              {selectedMatch.status === "accepted" && (
                <button onClick={() => updateMatchStatus(selectedMatch.id, "completed")} className="btn-outline w-full justify-center">
                  Mark as Completed
                </button>
              )}
            </div>
          ) : (
            <div className="card p-12 text-center text-neutral-300 hidden lg:flex flex-col items-center justify-center">
              <GitMerge size={40} className="mb-3" />
              <div className="text-sm">Select a match to view details</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
