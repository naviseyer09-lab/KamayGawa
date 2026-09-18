import { useState } from "react";
import { GripVertical, Star, CheckCircle2, Save } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { checkEligibility } from "../../lib/galeShapley";

export default function WorkerPreferences() {
  const { currentWorker, jobs, employers } = useApp();
  if (!currentWorker) return null;

  const eligibleJobs = jobs
    .filter((j) => j.status === "active")
    .map((j) => ({ job: j, result: checkEligibility(currentWorker, j) }))
    .filter((x) => x.result.eligible)
    .sort((a, b) => b.result.score - a.result.score);

  const [ranked, setRanked] = useState<string[]>(eligibleJobs.map((x) => x.job.id));
  const [saved, setSaved] = useState(false);
  const [dragging, setDragging] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);

  const handleDragStart = (i: number) => setDragging(i);
  const handleDragOver = (e: React.DragEvent, i: number) => { e.preventDefault(); setOver(i); };
  const handleDrop = (i: number) => {
    if (dragging === null || dragging === i) { setDragging(null); setOver(null); return; }
    const newRanked = [...ranked];
    const [item] = newRanked.splice(dragging, 1);
    newRanked.splice(i, 0, item);
    setRanked(newRanked);
    setDragging(null);
    setOver(null);
  };

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="animate-in space-y-5 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Job Preferences</h1>
          <p className="text-sm text-neutral-500 mt-1">Drag and drop to rank your preferred jobs. This affects your matching priority.</p>
        </div>
        <button onClick={save} className="btn-primary">
          <Save size={16} /> {saved ? "Saved!" : "Save Ranking"}
        </button>
      </div>

      {eligibleJobs.length === 0 ? (
        <div className="card p-12 text-center text-neutral-400">
          <Star size={40} className="mx-auto mb-3 opacity-30" />
          <div className="font-semibold mb-2">No eligible jobs found</div>
          <div className="text-sm">Make sure your profile, certifications, and skills are complete to see eligible jobs.</div>
        </div>
      ) : (
        <>
          <div className="card p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <CheckCircle2 size={15} /> You are eligible for <strong>{eligibleJobs.length}</strong> active job{eligibleJobs.length !== 1 ? "s" : ""}. Drag to reorder your preferences.
            </div>
          </div>

          <div className="space-y-2">
            {ranked.map((jId, idx) => {
              const entry = eligibleJobs.find((x) => x.job.id === jId);
              if (!entry) return null;
              const { job, result } = entry;
              const emp = employers.find((e) => e.id === job.employerId);
              return (
                <div
                  key={jId}
                  draggable
                  onDragStart={() => handleDragStart(idx)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDrop={() => handleDrop(idx)}
                  className={`card p-4 flex items-center gap-3 cursor-grab active:cursor-grabbing transition-all
                    ${over === idx && dragging !== idx ? "border-primary bg-blue-50" : ""}
                    ${dragging === idx ? "opacity-50" : ""}`}
                >
                  <div className="text-2xl font-extrabold text-neutral-200 w-7 text-right select-none" style={{ fontFamily: "var(--font-display)" }}>{idx + 1}</div>
                  <GripVertical size={18} className="text-neutral-300 flex-shrink-0" />
                  <img src={emp?.logo} alt="" className="w-10 h-10 rounded-lg object-cover border border-neutral-200 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-neutral-800 truncate" style={{ fontFamily: "var(--font-display)" }}>{job.title}</div>
                    <div className="text-xs text-neutral-500 truncate">{emp?.companyName} · ₱{job.salaryMin.toLocaleString()}–₱{job.salaryMax.toLocaleString()}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-sm font-bold text-primary">{result.score}%</div>
                    <div className="text-xs text-neutral-400">match</div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
