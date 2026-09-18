import { useState } from "react";
import { User, Phone, MapPin, Star, Award, Plus, Trash2, CheckCircle2, Clock, Save } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { SKILLS, CERT_CODES } from "../../data/mockData";
import type { Certification, WorkerSkill } from "../../types";

export default function WorkerProfile() {
  const { currentWorker, updateWorker } = useApp();
  const [tab, setTab] = useState<"info" | "certs" | "skills" | "prefs">("info");
  const [saved, setSaved] = useState(false);

  if (!currentWorker) return null;
  const [form, setForm] = useState({ ...currentWorker });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    updateWorker(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addCert = () => {
    const newCert: Certification = {
      id: `c${Date.now()}`,
      name: "",
      code: "",
      sector: "",
      level: "NC II",
      issuedDate: "",
      expiryDate: "",
      verified: false,
      workerId: form.id,
    };
    setForm((f) => ({ ...f, certifications: [...f.certifications, newCert] }));
  };

  const updateCert = (idx: number, k: string, v: string) => {
    setForm((f) => ({
      ...f,
      certifications: f.certifications.map((c, i) => {
        if (i !== idx) return c;
        const updated = { ...c, [k]: v };
        if (k === "code") {
          const found = CERT_CODES.find((x) => x.code === v);
          if (found) { updated.name = found.name; updated.sector = found.sector; }
        }
        return updated;
      }),
    }));
  };

  const removeCert = (idx: number) =>
    setForm((f) => ({ ...f, certifications: f.certifications.filter((_, i) => i !== idx) }));

  const toggleSkill = (skillId: string) => {
    const exists = form.skills.find((s) => s.skillId === skillId);
    if (exists) {
      setForm((f) => ({ ...f, skills: f.skills.filter((s) => s.skillId !== skillId) }));
    } else {
      setForm((f) => ({
        ...f,
        skills: [...f.skills, { skillId, proficiency: "intermediate" }],
      }));
    }
  };

  const updateProficiency = (skillId: string, prof: WorkerSkill["proficiency"]) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.map((s) => (s.skillId === skillId ? { ...s, proficiency: prof } : s)),
    }));
  };

  const tabs = [
    { id: "info", label: "Personal Info" },
    { id: "certs", label: "Certifications" },
    { id: "skills", label: "Skills" },
    { id: "prefs", label: "Preferences" },
  ];

  return (
    <div className="animate-in space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>My Profile</h1>
        <button onClick={save} className="btn-primary">
          <Save size={16} />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      {/* Avatar + verification */}
      <div className="card p-6 flex items-center gap-5">
        <img src={form.photo} alt="" className="w-20 h-20 rounded-full object-cover border-4 border-neutral-200" />
        <div>
          <h2 className="text-xl font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{form.firstName} {form.lastName}</h2>
          <div className="text-sm text-neutral-500 mb-2">{form.preferredJob || "Blue-Collar Worker"}</div>
          {form.isVerified ? (
            <span className="badge bg-green-100 text-green-700"><CheckCircle2 size={11} /> Verified Worker</span>
          ) : (
            <span className="badge bg-amber-100 text-amber-700"><Clock size={11} /> Pending Verification</span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-neutral-200">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${tab === t.id ? "border-primary text-primary" : "border-transparent text-neutral-500 hover:text-neutral-700"}`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Personal Info */}
      {tab === "info" && (
        <div className="card p-6 space-y-5 animate-in">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">First Name</label><input className="input" value={form.firstName} onChange={set("firstName")} /></div>
            <div><label className="label">Last Name</label><input className="input" value={form.lastName} onChange={set("lastName")} /></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Phone Number</label><input className="input" value={form.phone} onChange={set("phone")} placeholder="09XXXXXXXXX" /></div>
            <div><label className="label">Gender</label>
              <select className="select" value={form.gender} onChange={set("gender")}>
                <option value="">Select</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Birthdate</label><input className="input" type="date" value={form.birthdate} onChange={set("birthdate")} /></div>
            <div><label className="label">Barangay</label><input className="input" value={form.barangay} onChange={set("barangay")} placeholder="Sta. Arcadia" /></div>
          </div>
          <div><label className="label">Complete Address</label><input className="input" value={form.address} onChange={set("address")} placeholder="123 Burgos St., Cabanatuan City" /></div>
          <div>
            <label className="label">Years of Experience</label>
            <input className="input" type="number" min={0} value={form.experience} onChange={set("experience")} />
          </div>
          <div>
            <label className="label">Bio / Summary</label>
            <textarea className="input" rows={3} value={form.bio} onChange={set("bio") as any} placeholder="Brief description of your skills and work history..." />
          </div>
          <div>
            <label className="label">Work Experience Details</label>
            <textarea className="input" rows={3} value={form.experienceDetails} onChange={set("experienceDetails") as any} placeholder="List your previous employers, positions, and duration..." />
          </div>
        </div>
      )}

      {/* Certifications */}
      {tab === "certs" && (
        <div className="space-y-4 animate-in">
          {form.certifications.map((cert, idx) => (
            <div key={cert.id} className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-accent" />
                  <span className="font-semibold text-sm text-neutral-700" style={{ fontFamily: "var(--font-display)" }}>Certificate #{idx + 1}</span>
                  {cert.verified ? (
                    <span className="badge bg-green-100 text-green-700">Verified</span>
                  ) : (
                    <span className="badge bg-amber-100 text-amber-700">Pending</span>
                  )}
                </div>
                <button onClick={() => removeCert(idx)} className="text-neutral-300 hover:text-red-500 transition">
                  <Trash2 size={15} />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="label">TESDA Certification Code</label>
                  <select className="select" value={cert.code} onChange={(e) => updateCert(idx, "code", e.target.value)}>
                    <option value="">Select certification</option>
                    {CERT_CODES.map((c) => (
                      <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Level</label>
                  <select className="select" value={cert.level} onChange={(e) => updateCert(idx, "level", e.target.value)}>
                    <option>NC I</option><option>NC II</option><option>NC III</option><option>NC IV</option>
                  </select>
                </div>
                <div>
                  <label className="label">Issue Date</label>
                  <input className="input" type="date" value={cert.issuedDate} onChange={(e) => updateCert(idx, "issuedDate", e.target.value)} />
                </div>
                <div>
                  <label className="label">Expiry Date</label>
                  <input className="input" type="date" value={cert.expiryDate} onChange={(e) => updateCert(idx, "expiryDate", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
          <button onClick={addCert} className="btn-outline w-full justify-center py-3">
            <Plus size={16} /> Add Certification
          </button>
        </div>
      )}

      {/* Skills */}
      {tab === "skills" && (
        <div className="card p-6 animate-in">
          <p className="text-sm text-neutral-500 mb-5">Select the skills you have and set your proficiency level.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {SKILLS.map((skill) => {
              const ws = form.skills.find((s) => s.skillId === skill.id);
              return (
                <div
                  key={skill.id}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${ws ? "border-primary bg-blue-50" : "border-neutral-200 bg-white hover:border-primary/40"}`}
                  onClick={() => toggleSkill(skill.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>{skill.name}</div>
                      <div className="text-xs text-neutral-400">{skill.category}</div>
                    </div>
                    {ws && <Star size={15} className="text-primary flex-shrink-0" />}
                  </div>
                  {ws && (
                    <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                      <select
                        className="select text-xs py-1"
                        value={ws.proficiency}
                        onChange={(e) => updateProficiency(skill.id, e.target.value as any)}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="expert">Expert</option>
                      </select>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Preferences */}
      {tab === "prefs" && (
        <div className="card p-6 space-y-5 animate-in">
          <div>
            <label className="label">Preferred Job Title</label>
            <input className="input" value={form.preferredJob} onChange={set("preferredJob")} placeholder="e.g. Electrician, Plumber, Welder" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Minimum Expected Salary (₱)</label>
              <input className="input" type="number" value={form.preferredSalaryMin} onChange={set("preferredSalaryMin")} />
            </div>
            <div>
              <label className="label">Maximum Expected Salary (₱)</label>
              <input className="input" type="number" value={form.preferredSalaryMax} onChange={set("preferredSalaryMax")} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Preferred Work Location</label>
              <input className="input" value={form.preferredLocation} onChange={set("preferredLocation")} placeholder="Cabanatuan City" />
            </div>
            <div>
              <label className="label">Employment Type</label>
              <select className="select" value={form.employmentType} onChange={set("employmentType")}>
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Project-based</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Availability</label>
            <select className="select" value={form.availability} onChange={set("availability")}>
              <option>Immediate</option>
              <option>1 week</option>
              <option>2 weeks</option>
              <option>1 month</option>
              <option>2 months</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
