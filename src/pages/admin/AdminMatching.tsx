import { useState } from "react";
import { Cpu, Play, CheckCircle2, GitMerge, Loader2, Star } from "lucide-react";
import { useApp } from "../../context/AppContext";

const statusColor: Record<string, string> = {
  matched: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  pending: "bg-amber-100 text-amber-700",
  declined: "bg-red-100 text-red-700",
  completed: "bg-neutral-100 text-neutral-700",
};

export default function AdminMatching() {
  const { jobs, matches, workers, employers: allEmployers, runMatching, updateMatchStatus } = useApp();
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleRun = async () => {
    setRunning(true);
    setDone(false);
    await new Promise((r) => setTimeout(r, 2000));
    runMatching();
    setRunning(false);
    setDone(true);
  };

  const selectedMatch = selected ? matches.find((m) => m.id === selected) : null;
  const selectedWorker = selectedMatch ? workers.find((w) => w.id === selectedMatch.workerId) : null;
  const selectedJob = selectedMatch ? jobs.find((j) => j.id === selectedMatch.jobId) : null;
  const selectedEmp = selectedMatch ? allEmployers.find((e) => e.id === selectedMatch.employerId) : null;

  return (
    <div className="animate-in space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Matching Management</h1>
        <p className="text-sm text-neutral-500">Run and manage Gale-Shapley stable matching.</p>
      </div>

      {/* Run matching */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <Cpu size={20} className="text-primary" />
          <h2 className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Gale-Shapley Algorithm</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mb-5">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{workers.filter((w) => w.isVerified).length}</div>
            <div className="text-xs text-neutral-500">Verified Workers</div>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-green-700" style={{ fontFamily: "var(--font-display)" }}>{jobs.filter((j) => j.status === "active").length}</div>
            <div className="text-xs text-neutral-500">Active Jobs</div>
          </div>
          <div className="bg-violet-50 rounded-xl p-4 text-center">
            <div className="text-2xl font-extrabold text-violet-700" style={{ fontFamily: "var(--font-display)" }}>{matches.length}</div>
            <div className="text-xs text-neutral-500">Current Matches</div>
          </div>
        </div>
        <button onClick={handleRun} disabled={running} className="btn-primary px-6 py-2.5">
          {running ? (
            <span className="flex items-center gap-2"><Loader2 size={17} className="animate-spin" /> Running...</span>
          ) : (
            <span className="flex items-center gap-2"><Play size={17} /> Run Gale-Shapley Now</span>
          )}
        </button>
        {done && (
          <div className="mt-3 flex items-center gap-2 text-green-700 text-sm">
            <CheckCircle2 size={15} /> Matching completed. {matches.length} stable matches found.
          </div>
        )}
      </div>

      {/* All matches */}
      <div>
        <h2 className="font-bold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>All Matches ({matches.length})</h2>
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="space-y-2">
            {matches.map((m) => {
              const worker = workers.find((w) => w.id === m.workerId);
              const job = jobs.find((j) => j.id === m.jobId);
              const emp = allEmployers.find((e) => e.id === m.employerId);
              if (!worker || !job || !emp) return null;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelected(m.id)}
                  className={`card p-4 cursor-pointer hover:border-primary hover:shadow-sm transition-all ${selected === m.id ? "border-primary" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <img src={worker.photo} alt="" className="w-10 h-10 rounded-full object-cover border border-neutral-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-neutral-900 truncate" style={{ fontFamily: "var(--font-display)" }}>{worker.firstName} {worker.lastName}</div>
                      <div className="text-xs text-neutral-400 truncate">{job.title} at {emp.companyName}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-sm font-bold text-primary">{m.matchScore}%</span>
                      <span className={`badge ${statusColor[m.status]}`}>{m.status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            {matches.length === 0 && (
              <div className="card p-12 text-center text-neutral-400">
                <GitMerge size={40} className="mx-auto mb-3 opacity-30" />
                No matches yet. Run the algorithm above.
              </div>
            )}
          </div>

          {/* Detail */}
          {selectedMatch && selectedWorker && selectedJob && selectedEmp ? (
            <div className="card p-6 animate-in">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-neutral-100">
                <img src={selectedWorker.photo} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-neutral-200" />
                <div className="flex-1">
                  <div className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{selectedWorker.firstName} {selectedWorker.lastName}</div>
                  <div className="text-sm text-neutral-500">{selectedJob.title}</div>
                  <div className="text-xs text-neutral-400">{selectedEmp.companyName}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{selectedMatch.matchScore}%</div>
                  <div className="text-xs text-neutral-400">score</div>
                </div>
              </div>
              <div className="mb-4">
                <div className="font-semibold text-sm mb-2 flex items-center gap-1" style={{ fontFamily: "var(--font-display)" }}>
                  <Star size={14} className="text-accent" /> Match Reasons
                </div>
                <ul className="space-y-1">
                  {selectedMatch.reasons.map((r, i) => (
                    <li key={i} className="text-sm text-neutral-600 flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-green-500 mt-0.5 flex-shrink-0" /> {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-4">
                <span className={`badge ${statusColor[selectedMatch.status]}`}>{selectedMatch.status}</span>
                <span className="text-xs text-neutral-400 ml-3">{selectedMatch.matchedAt}</span>
              </div>
              {selectedMatch.status === "matched" && (
                <div className="flex gap-2">
                  <button onClick={() => updateMatchStatus(selectedMatch.id, "accepted")} className="btn-primary flex-1 justify-center text-sm">Accept</button>
                  <button onClick={() => updateMatchStatus(selectedMatch.id, "declined")} className="btn-ghost flex-1 justify-center text-sm text-red-500 hover:bg-red-50">Decline</button>
                </div>
              )}
            </div>
          ) : (
            <div className="card p-12 text-center text-neutral-300 hidden lg:flex flex-col items-center justify-center">
              <GitMerge size={40} className="mb-3" />
              <div className="text-sm">Select a match</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
