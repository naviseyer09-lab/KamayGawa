import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Trash2, Save } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { SKILLS, CERT_CODES } from "../../data/mockData";
import type { Job, JobSkill, JobCertification } from "../../types";

export default function JobPosting() {
  const { currentEmployer, addJob } = useApp();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    requirements: "",
    minExperience: 1,
    salaryMin: 15000,
    salaryMax: 25000,
    location: "Cabanatuan City",
    barangay: "",
    employmentType: "Full-time",
    vacancies: 1,
    deadline: "",
  });

  const [skills, setSkills] = useState<JobSkill[]>([]);
  const [certs, setCerts] = useState<JobCertification[]>([]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const addSkill = () => setSkills((s) => [...s, { skillId: SKILLS[0].id, required: true }]);
  const updateSkill = (i: number, k: string, v: any) =>
    setSkills((s) => s.map((x, idx) => idx === i ? { ...x, [k]: v } : x));
  const removeSkill = (i: number) => setSkills((s) => s.filter((_, idx) => idx !== i));

  const addCert = () => setCerts((c) => [...c, { certificationCode: CERT_CODES[0].code, required: true }]);
  const updateCert = (i: number, k: string, v: any) =>
    setCerts((c) => c.map((x, idx) => idx === i ? { ...x, [k]: v } : x));
  const removeCert = (i: number) => setCerts((c) => c.filter((_, idx) => idx !== i));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEmployer) return;
    const newJob: Job = {
      id: `j${Date.now()}`,
      employerId: currentEmployer.id,
      ...form,
      minExperience: Number(form.minExperience),
      salaryMin: Number(form.salaryMin),
      salaryMax: Number(form.salaryMax),
      vacancies: Number(form.vacancies),
      skills,
      certifications: certs,
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };
    addJob(newJob);
    setSaved(true);
    setTimeout(() => navigate("/employer/jobs"), 1200);
  };

  return (
    <div className="animate-in space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Post a New Job</h1>
        <p className="text-sm text-neutral-500 mt-1">Create a job listing and attract TESDA-certified workers.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card p-6 space-y-4">
          <h2 className="font-bold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Job Information</h2>
          <div>
            <label className="label">Job Title</label>
            <input className="input" value={form.title} onChange={set("title")} placeholder="e.g. Licensed Electrician NC II" required />
          </div>
          <div>
            <label className="label">Job Description</label>
            <textarea className="input" rows={4} value={form.description} onChange={set("description") as any} placeholder="Describe the role, responsibilities, and work environment..." required />
          </div>
          <div>
            <label className="label">Requirements</label>
            <textarea className="input" rows={3} value={form.requirements} onChange={set("requirements") as any} placeholder="List specific requirements, qualifications, and conditions..." required />
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-bold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Compensation & Details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Minimum Salary (₱)</label>
              <input className="input" type="number" min={0} value={form.salaryMin} onChange={set("salaryMin")} required />
            </div>
            <div>
              <label className="label">Maximum Salary (₱)</label>
              <input className="input" type="number" min={0} value={form.salaryMax} onChange={set("salaryMax")} required />
            </div>
            <div>
              <label className="label">Employment Type</label>
              <select className="select" value={form.employmentType} onChange={set("employmentType")}>
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Project-based</option>
              </select>
            </div>
            <div>
              <label className="label">Number of Vacancies</label>
              <input className="input" type="number" min={1} value={form.vacancies} onChange={set("vacancies")} required />
            </div>
            <div>
              <label className="label">Minimum Experience (years)</label>
              <input className="input" type="number" min={0} value={form.minExperience} onChange={set("minExperience")} required />
            </div>
            <div>
              <label className="label">Application Deadline</label>
              <input className="input" type="date" value={form.deadline} onChange={set("deadline")} required />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input className="input" value={form.location} onChange={set("location")} />
            </div>
            <div>
              <label className="label">Barangay</label>
              <input className="input" value={form.barangay} onChange={set("barangay")} placeholder="e.g. Sta. Arcadia" />
            </div>
          </div>
        </div>

        <div className="card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Required Skills</h2>
            <button type="button" onClick={addSkill} className="btn-ghost text-sm py-1.5 px-3"><Plus size={14} /> Add Skill</button>
          </div>
          {skills.map((s, i) => (
            <div key={i} className="flex gap-2 items-center">
              <select className="select flex-1" value={s.skillId} onChange={(e) => updateSkill(i, "skillId", e.target.value)}>
                {SKILLS.map((sk) => <option key={sk.id} value={sk.id}>{sk.name}</option>)}
              </select>
              <select className="select w-32" value={s.required ? "true" : "false"} onChange={(e) => updateSkill(i, "required", e.target.value === "true")}>
                <option value="true">Required</option>
                <option value="false">Optional</option>
              </select>
              <button type="button" onClick={() => removeSkill(i)} className="text-neutral-300 hover:text-red-500 transition p-2">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          {skills.length === 0 && <div className="text-sm text-neutral-400">No skills added yet.</div>}
        </div>

        <div className="card p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Required Certifications</h2>
            <button type="button" onClick={addCert} className="btn-ghost text-sm py-1.5 px-3"><Plus size={14} /> Add Cert</button>
          </div>
          {certs.map((c, i) => (
            <div key={i} className="flex gap-2 items-center">
              <select className="select flex-1" value={c.certificationCode} onChange={(e) => updateCert(i, "certificationCode", e.target.value)}>
                {CERT_CODES.map((cc) => <option key={cc.code} value={cc.code}>{cc.code} — {cc.name}</option>)}
              </select>
              <select className="select w-32" value={c.required ? "true" : "false"} onChange={(e) => updateCert(i, "required", e.target.value === "true")}>
                <option value="true">Required</option>
                <option value="false">Optional</option>
              </select>
              <button type="button" onClick={() => removeCert(i)} className="text-neutral-300 hover:text-red-500 transition p-2">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          {certs.length === 0 && <div className="text-sm text-neutral-400">No certifications required.</div>}
        </div>

        <button type="submit" className="btn-primary w-full justify-center py-3 text-base" disabled={saved}>
          <Save size={16} /> {saved ? "Job Posted! Redirecting..." : "Post Job"}
        </button>
      </form>
    </div>
  );
}
