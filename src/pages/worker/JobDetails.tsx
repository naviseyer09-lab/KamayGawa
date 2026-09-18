import { useParams, Link } from "react-router";
import { ArrowLeft, MapPin, Clock, Briefcase, Users, CheckCircle2, Award } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { SKILLS, CERT_CODES } from "../../data/mockData";
import { checkEligibility } from "../../lib/galeShapley";

export default function JobDetails() {
  const { id } = useParams();
  const { jobs, employers, currentWorker } = useApp();
  const job = jobs.find((j) => j.id === id);

  if (!job) return (
    <div className="text-center py-20 text-neutral-400">
      Job not found. <Link to="/worker/jobs" className="text-primary underline">Back to listings</Link>
    </div>
  );

  const emp = employers.find((e) => e.id === job.employerId);
  const eligibility = currentWorker ? checkEligibility(currentWorker, job) : null;

  return (
    <div className="animate-in space-y-5 max-w-3xl">
      <Link to="/worker/jobs" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-primary transition">
        <ArrowLeft size={15} /> Back to Jobs
      </Link>

      {/* Job header */}
      <div className="card p-6">
        <div className="flex gap-4 items-start">
          <img src={emp?.logo} alt={emp?.companyName} className="w-16 h-16 rounded-xl object-cover border border-neutral-200 flex-shrink-0" />
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-neutral-900 mb-1" style={{ fontFamily: "var(--font-display)" }}>{job.title}</h1>
            <div className="text-neutral-600 font-medium">{emp?.companyName}</div>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="flex items-center gap-1 text-xs text-neutral-500"><MapPin size={12} /> {job.location}, {job.barangay}</span>
              <span className="flex items-center gap-1 text-xs text-neutral-500"><Clock size={12} /> Deadline: {job.deadline}</span>
              <span className="badge bg-blue-100 text-blue-700">{job.employmentType}</span>
              <span className="badge bg-green-100 text-green-700">{job.vacancies} opening{job.vacancies !== 1 ? "s" : ""}</span>
            </div>
            <div className="text-xl font-bold text-primary mt-3">
              ₱{job.salaryMin.toLocaleString()} – ₱{job.salaryMax.toLocaleString()} / month
            </div>
          </div>
        </div>
      </div>

      {/* Eligibility check */}
      {eligibility && (
        <div className={`card p-5 border-2 ${eligibility.eligible ? "border-green-300 bg-green-50" : "border-red-200 bg-red-50"}`}>
          <div className="flex items-center gap-2 mb-3">
            {eligibility.eligible ? (
              <><CheckCircle2 size={18} className="text-green-600" /><span className="font-bold text-green-800" style={{ fontFamily: "var(--font-display)" }}>You are eligible for this job!</span></>
            ) : (
              <><span className="text-base">⚠️</span><span className="font-bold text-red-800" style={{ fontFamily: "var(--font-display)" }}>You do not meet all requirements</span></>
            )}
            <span className={`badge ml-auto ${eligibility.eligible ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}>
              Match Score: {eligibility.score}%
            </span>
          </div>
          <ul className="space-y-1">
            {eligibility.reasons.map((r, i) => (
              <li key={i} className={`text-sm flex items-start gap-2 ${eligibility.eligible ? "text-green-800" : "text-red-700"}`}>
                <span className="mt-0.5">•</span> {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {/* Description */}
        <div className="card p-5">
          <h2 className="font-bold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>Job Description</h2>
          <p className="text-sm text-neutral-600 leading-relaxed">{job.description}</p>
          <h3 className="font-semibold text-neutral-800 mt-4 mb-2 text-sm">Requirements</h3>
          <p className="text-sm text-neutral-600 leading-relaxed">{job.requirements}</p>
        </div>

        {/* Requirements */}
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-bold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>Required Certifications</h2>
            {job.certifications.map((jc) => {
              const cert = CERT_CODES.find((c) => c.code === jc.certificationCode);
              return (
                <div key={jc.certificationCode} className="flex items-center gap-2 mb-2">
                  <Award size={14} className="text-accent flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-neutral-800">{jc.certificationCode}</div>
                    <div className="text-xs text-neutral-400">{cert?.name}</div>
                  </div>
                  {jc.required && <span className="badge bg-red-100 text-red-700 ml-auto">Required</span>}
                </div>
              );
            })}
          </div>

          <div className="card p-5">
            <h2 className="font-bold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>Required Skills</h2>
            {job.skills.map((js) => {
              const skill = SKILLS.find((s) => s.id === js.skillId);
              return (
                <div key={js.skillId} className="flex items-center gap-2 mb-2">
                  <Briefcase size={14} className="text-primary flex-shrink-0" />
                  <span className="text-sm text-neutral-700">{skill?.name}</span>
                  {js.required && <span className="badge bg-red-100 text-red-700 ml-auto">Required</span>}
                </div>
              );
            })}
          </div>

          <div className="card p-5">
            <h2 className="font-bold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>About {emp?.companyName}</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{emp?.description}</p>
            <div className="mt-3 text-sm text-neutral-500">
              <div className="flex items-center gap-2"><MapPin size={13} /> {emp?.address}</div>
              <div className="flex items-center gap-2 mt-1"><Users size={13} /> {emp?.contactPerson}, {emp?.contactPosition}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
