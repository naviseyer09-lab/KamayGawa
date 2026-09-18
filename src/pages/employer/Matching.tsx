import { useState } from "react";
import { Cpu, Play, CheckCircle2, GitMerge, Loader2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { checkEligibility } from "../../lib/galeShapley";

export default function EmployerMatching() {
  const { currentEmployer, jobs, workers, runMatching, matches } = useApp();
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [newMatches, setNewMatches] = useState<typeof matches>([]);

  if (!currentEmployer) return null;

  const myJobs = jobs.filter((j) => j.employerId === currentEmployer.id && j.status === "active");

  const handleRun = async () => {
    setRunning(true);
    setDone(false);
    await new Promise((r) => setTimeout(r, 1800));
    const result = runMatching();
    const mine = result.filter((m) => m.employerId === currentEmployer.id);
    setNewMatches(mine);
    setRunning(false);
    setDone(true);
  };

  return (
    <div className="animate-in space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Run Gale-Shapley Matching</h1>
        <p className="text-sm text-neutral-500 mt-1">Find stable matches between your job openings and eligible TESDA-certified workers.</p>
      </div>

      {/* Algorithm explanation */}
      <div className="card p-6 bg-blue-50 border-blue-200">
        <div className="flex items-center gap-2 mb-3">
          <Cpu size={18} className="text-primary" />
          <span className="font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>Gale-Shapley Algorithm</span>
        </div>
        <ol className="space-y-2 text-sm text-blue-800">
          <li className="flex gap-2"><span className="font-bold">1.</span> Workers who meet all your job requirements are identified (eligibility filter).</li>
          <li className="flex gap-2"><span className="font-bold">2.</span> Workers are ranked by match score based on certifications, skills, experience, and preferences.</li>
          <li className="flex gap-2"><span className="font-bold">3.</span> Workers propose to their most preferred jobs. Employers tentatively accept their best candidate.</li>
          <li className="flex gap-2"><span className="font-bold">4.</span> The algorithm iterates until all matches are stable — no pair would mutually prefer each other over their current match.</li>
        </ol>
      </div>

      {/* Eligible workers per job */}
      <div className="card p-6">
        <h2 className="font-bold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Eligible Workers per Job</h2>
        {myJobs.length === 0 ? (
          <div className="text-sm text-neutral-400">No active jobs found.</div>
        ) : (
          <div className="space-y-4">
            {myJobs.map((job) => {
              const eligible = workers.filter((w) => {
                if (!w.isVerified || !w.isActive) return false;
                return checkEligibility(w, job).eligible;
              });
              return (
                <div key={job.id} className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                  <div>
                    <div className="font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                    <div className="text-xs text-neutral-400">{job.vacancies} vacancy · Min {job.minExperience} yrs exp</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-extrabold text-primary" style={{ fontFamily: "var(--font-display)" }}>{eligible.length}</div>
                    <div className="text-xs text-neutral-400">eligible</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Run button */}
      <div className="card p-8 text-center">
        {!done ? (
          <>
            <Cpu size={48} className="mx-auto mb-4 text-primary opacity-60" />
            <h2 className="text-xl font-bold text-neutral-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>Ready to Match</h2>
            <p className="text-neutral-500 text-sm mb-6">This will run Gale-Shapley matching across all verified workers and your active job postings.</p>
            <button onClick={handleRun} disabled={running} className="btn-primary text-base px-8 py-3">
              {running ? (
                <span className="flex items-center gap-2"><Loader2 size={18} className="animate-spin" /> Running Algorithm...</span>
              ) : (
                <span className="flex items-center gap-2"><Play size={18} /> Run Matching Now</span>
              )}
            </button>
          </>
        ) : (
          <div className="animate-in">
            <CheckCircle2 size={48} className="mx-auto mb-4 text-green-500" />
            <h2 className="text-xl font-bold text-neutral-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>Matching Complete!</h2>
            <p className="text-neutral-500 text-sm mb-4">{newMatches.length} stable match{newMatches.length !== 1 ? "es" : ""} found for your jobs.</p>
            <div className="space-y-2 mb-6 text-left">
              {newMatches.map((m) => {
                const worker = workers.find((w) => w.id === m.workerId);
                const job = jobs.find((j) => j.id === m.jobId);
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <img src={worker?.photo} alt="" className="w-9 h-9 rounded-full object-cover border border-neutral-200" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-neutral-800">{worker?.firstName} {worker?.lastName}</div>
                      <div className="text-xs text-neutral-500">{job?.title}</div>
                    </div>
                    <span className="text-sm font-bold text-primary">{m.matchScore}%</span>
                  </div>
                );
              })}
            </div>
            <a href="/employer/matches" className="btn-primary inline-flex">
              <GitMerge size={16} /> View All Matches
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
