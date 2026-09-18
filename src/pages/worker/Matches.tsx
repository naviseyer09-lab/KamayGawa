import { useState } from "react";
import { GitMerge, Briefcase, Building2, Star, CheckCircle2, XCircle, Clock, Award } from "lucide-react";
import { useApp } from "../../context/AppContext";

const statusColor: Record<string, string> = {
  matched: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  declined: "bg-red-100 text-red-700",
  completed: "bg-neutral-100 text-neutral-700",
};

export default function WorkerMatches() {
  const { currentWorker, matches, jobs, employers, updateMatchStatus } = useApp();
  const [selected, setSelected] = useState<string | null>(null);

  if (!currentWorker) return null;

  const myMatches = matches
    .filter((m) => m.workerId === currentWorker.id)
    .sort((a, b) => b.matchScore - a.matchScore);

  const selectedMatch = myMatches.find((m) => m.id === selected);
  const selectedJob = selectedMatch ? jobs.find((j) => j.id === selectedMatch.jobId) : null;
  const selectedEmp = selectedMatch ? employers.find((e) => e.id === selectedMatch.employerId) : null;

  return (
    <div className="animate-in space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>My Matches</h1>
        <span className="badge bg-blue-100 text-primary">{myMatches.length} total</span>
      </div>

      {myMatches.length === 0 ? (
        <div className="card p-16 text-center text-neutral-400">
          <GitMerge size={48} className="mx-auto mb-4 opacity-30" />
          <div className="font-semibold mb-2">No matches yet</div>
          <div className="text-sm">The admin will run matching once workers and employers have ranked their preferences.</div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Match list */}
          <div className="space-y-3">
            {myMatches.map((m) => {
              const job = jobs.find((j) => j.id === m.jobId);
              const emp = employers.find((e) => e.id === m.employerId);
              if (!job || !emp) return null;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  className={`card p-4 cursor-pointer transition-all hover:border-primary hover:shadow-md ${selected === m.id ? "border-primary shadow-md" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <img src={emp.logo} alt={emp.companyName} className="w-12 h-12 rounded-xl object-cover border border-neutral-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-neutral-900 truncate" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                      <div className="text-xs text-neutral-500 truncate">{emp.companyName}</div>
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

          {/* Match detail */}
          {selectedMatch && selectedJob && selectedEmp ? (
            <div className="card p-6 animate-in">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-neutral-100">
                <img src={selectedEmp.logo} alt="" className="w-14 h-14 rounded-xl object-cover border border-neutral-200" />
                <div>
                  <div className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{selectedJob.title}</div>
                  <div className="text-sm text-neutral-500">{selectedEmp.companyName}</div>
                  <span className={`badge mt-1 ${statusColor[selectedMatch.status]}`}>{selectedMatch.status}</span>
                </div>
                <div className="ml-auto text-center">
                  <div className="text-3xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{selectedMatch.matchScore}%</div>
                  <div className="text-xs text-neutral-400">match score</div>
                </div>
              </div>

              {/* Score bar */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
                  <span>Match Score</span>
                  <span>{selectedMatch.matchScore}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${selectedMatch.matchScore}%` }} />
                </div>
              </div>

              {/* Reasons */}
              <div className="mb-5">
                <div className="font-semibold text-sm text-neutral-700 mb-2 flex items-center gap-1.5" style={{ fontFamily: "var(--font-display)" }}>
                  <Star size={14} className="text-accent" /> Match Reasons
                </div>
                <ul className="space-y-1.5">
                  {selectedMatch.reasons.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                      <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" /> {r}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Job details */}
              <div className="bg-neutral-50 rounded-xl p-4 mb-4">
                <div className="text-sm font-semibold text-neutral-700 mb-2" style={{ fontFamily: "var(--font-display)" }}>Job Details</div>
                <div className="grid grid-cols-2 gap-2 text-xs text-neutral-500">
                  <div><span className="font-medium text-neutral-700">Salary: </span>₱{selectedJob.salaryMin.toLocaleString()} – ₱{selectedJob.salaryMax.toLocaleString()}</div>
                  <div><span className="font-medium text-neutral-700">Type: </span>{selectedJob.employmentType}</div>
                  <div><span className="font-medium text-neutral-700">Location: </span>{selectedJob.location}</div>
                  <div><span className="font-medium text-neutral-700">Deadline: </span>{selectedJob.deadline}</div>
                </div>
              </div>

              {/* Actions */}
              {selectedMatch.status === "matched" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => updateMatchStatus(selectedMatch.id, "accepted")}
                    className="btn-primary flex-1 justify-center"
                  >
                    <CheckCircle2 size={15} /> Accept Match
                  </button>
                  <button
                    onClick={() => updateMatchStatus(selectedMatch.id, "declined")}
                    className="btn-ghost flex-1 justify-center text-red-500 hover:bg-red-50"
                  >
                    <XCircle size={15} /> Decline
                  </button>
                </div>
              )}
              {selectedMatch.status === "accepted" && (
                <div className="flex items-center gap-2 bg-green-50 text-green-700 rounded-xl px-4 py-3">
                  <CheckCircle2 size={16} /> <span className="text-sm font-medium">You accepted this match. Waiting for employer confirmation.</span>
                </div>
              )}
              {selectedMatch.status === "completed" && (
                <div className="flex items-center gap-2 bg-neutral-100 text-neutral-600 rounded-xl px-4 py-3">
                  <Award size={16} /> <span className="text-sm font-medium">This engagement is completed.</span>
                </div>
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
