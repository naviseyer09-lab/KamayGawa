import type { Worker, Job, Employer, Match } from "../types";
import { SKILLS, CERT_CODES } from "../data/mockData";

interface EligibilityResult {
  eligible: boolean;
  reasons: string[];
  score: number;
}

export function checkEligibility(worker: Worker, job: Job): EligibilityResult {
  const reasons: string[] = [];
  let score = 0;
  let disqualified = false;

  // Certification check
  for (const jc of job.certifications) {
    if (!jc.required) continue;
    const hasCert = worker.certifications.some(
      (wc) => wc.code === jc.certificationCode && wc.verified
    );
    if (!hasCert) {
      disqualified = true;
      reasons.push(`Missing required certification: ${jc.certificationCode}`);
    } else {
      const certName = CERT_CODES.find((c) => c.code === jc.certificationCode)?.name ?? jc.certificationCode;
      reasons.push(`Holds ${certName}`);
      score += 25;
    }
  }

  // Experience check
  if (worker.experience < job.minExperience) {
    disqualified = true;
    reasons.push(`Insufficient experience: ${worker.experience} yrs (req: ${job.minExperience} yrs)`);
  } else {
    const xpBonus = Math.min(20, (worker.experience - job.minExperience) * 2 + 10);
    score += xpBonus;
    reasons.push(`${worker.experience} years experience (req: ${job.minExperience} yrs)`);
  }

  // Skill match
  let matchedSkills = 0;
  let totalRequired = 0;
  for (const js of job.skills) {
    if (js.required) totalRequired++;
    const ws = worker.skills.find((s) => s.skillId === js.skillId);
    if (ws) {
      matchedSkills++;
      const prof = { beginner: 1, intermediate: 2, advanced: 3, expert: 4 };
      score += prof[ws.proficiency] * 3;
      const skillName = SKILLS.find((s) => s.id === js.skillId)?.name ?? js.skillId;
      reasons.push(`Skilled in ${skillName} (${ws.proficiency})`);
    } else if (js.required) {
      disqualified = true;
      const skillName = SKILLS.find((s) => s.id === js.skillId)?.name ?? js.skillId;
      reasons.push(`Missing required skill: ${skillName}`);
    }
  }

  // Location bonus
  if (worker.preferredLocation.toLowerCase().includes("cabanatuan")) {
    score += 8;
    reasons.push("Preferred location matches");
  }

  // Salary check
  const salaryMid = (job.salaryMin + job.salaryMax) / 2;
  if (worker.preferredSalaryMax >= job.salaryMin && worker.preferredSalaryMin <= job.salaryMax) {
    score += 10;
    reasons.push("Salary expectations within range");
  } else {
    reasons.push("Salary expectations outside range");
  }

  // Availability bonus
  if (worker.availability === "Immediate") {
    score += 5;
    reasons.push("Immediately available");
  }

  // Barangay match
  if (worker.barangay === job.barangay) {
    score += 7;
    reasons.push("Located in same barangay as job site");
  }

  // Normalize score to 0-100
  const normalized = Math.min(100, Math.round(score));

  return {
    eligible: !disqualified && matchedSkills >= totalRequired,
    reasons: reasons.filter((_, i) => !disqualified || i < 4),
    score: normalized,
  };
}

export interface GSMatch {
  workerId: string;
  jobId: string;
  employerId: string;
  score: number;
  reasons: string[];
}

export function runGaleShapley(
  workers: Worker[],
  jobs: Job[],
  employers: Employer[]
): GSMatch[] {
  // Build eligible worker-job pairs with scores
  const eligible: Map<string, Map<string, { score: number; reasons: string[] }>> = new Map();

  for (const worker of workers) {
    if (!worker.isVerified || !worker.isActive) continue;
    const workerMap = new Map<string, { score: number; reasons: string[] }>();
    for (const job of jobs) {
      if (job.status !== "active") continue;
      const result = checkEligibility(worker, job);
      if (result.eligible && result.score > 0) {
        workerMap.set(job.id, { score: result.score, reasons: result.reasons });
      }
    }
    if (workerMap.size > 0) eligible.set(worker.id, workerMap);
  }

  // Worker preferences: sorted by score descending
  const workerPrefs: Map<string, string[]> = new Map();
  for (const [wId, jobMap] of eligible) {
    const sorted = [...jobMap.entries()].sort((a, b) => b[1].score - a[1].score).map(([jId]) => jId);
    workerPrefs.set(wId, sorted);
  }

  // Job preferences: workers sorted by score descending (limited vacancies treated as 1 for simplicity)
  const jobPrefs: Map<string, string[]> = new Map();
  for (const job of jobs) {
    if (job.status !== "active") continue;
    const ranked: { wId: string; score: number }[] = [];
    for (const [wId, jobMap] of eligible) {
      const entry = jobMap.get(job.id);
      if (entry) ranked.push({ wId, score: entry.score });
    }
    ranked.sort((a, b) => b.score - a.score);
    jobPrefs.set(job.id, ranked.map((r) => r.wId));
  }

  // Gale-Shapley (worker-proposing)
  const freeWorkers = new Set<string>(workerPrefs.keys());
  const workerProposalIdx: Map<string, number> = new Map();
  for (const wId of freeWorkers) workerProposalIdx.set(wId, 0);

  // jobEngaged: jobId -> workerId (current best)
  const jobEngaged: Map<string, string> = new Map();
  const workerEngaged: Map<string, string> = new Map();

  const maxIter = workers.length * jobs.length * 2;
  let iter = 0;

  while (freeWorkers.size > 0 && iter < maxIter) {
    iter++;
    const wId = [...freeWorkers][0];
    const prefs = workerPrefs.get(wId) ?? [];
    const idx = workerProposalIdx.get(wId) ?? 0;

    if (idx >= prefs.length) {
      freeWorkers.delete(wId);
      continue;
    }

    const jId = prefs[idx];
    workerProposalIdx.set(wId, idx + 1);

    const currentHolder = jobEngaged.get(jId);
    const jPrefs = jobPrefs.get(jId) ?? [];
    const wRank = jPrefs.indexOf(wId);
    const currentRank = currentHolder ? jPrefs.indexOf(currentHolder) : Infinity;

    if (currentHolder === undefined) {
      // Job is free — tentatively engage
      jobEngaged.set(jId, wId);
      workerEngaged.set(wId, jId);
      freeWorkers.delete(wId);
    } else if (wRank < currentRank) {
      // Worker is preferred over current holder
      jobEngaged.set(jId, wId);
      workerEngaged.set(wId, jId);
      freeWorkers.delete(wId);
      // Current holder becomes free
      workerEngaged.delete(currentHolder);
      freeWorkers.add(currentHolder);
    }
    // else: job prefers current holder, worker stays free and tries next
  }

  // Build results
  const results: GSMatch[] = [];
  for (const [jId, wId] of jobEngaged) {
    const job = jobs.find((j) => j.id === jId);
    if (!job) continue;
    const workerJobMap = eligible.get(wId);
    const entry = workerJobMap?.get(jId);
    results.push({
      workerId: wId,
      jobId: jId,
      employerId: job.employerId,
      score: entry?.score ?? 0,
      reasons: entry?.reasons ?? [],
    });
  }

  return results;
}
