import { useState } from "react";
import { Save, CheckCircle2, Clock } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function CompanyProfile() {
  const { currentEmployer, updateEmployer } = useApp();
  if (!currentEmployer) return null;

  const [form, setForm] = useState({ ...currentEmployer });
  const [saved, setSaved] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    updateEmployer(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="animate-in space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Company Profile</h1>
        <button onClick={save} className="btn-primary"><Save size={16} />{saved ? "Saved!" : "Save"}</button>
      </div>

      <div className="card p-6 flex items-center gap-4">
        <img src={form.logo} alt="" className="w-20 h-20 rounded-xl object-cover border-2 border-neutral-200" />
        <div>
          <h2 className="text-xl font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{form.companyName}</h2>
          <div className="text-sm text-neutral-500">{form.industry}</div>
          {form.isVerified ? (
            <span className="badge bg-green-100 text-green-700 mt-1"><CheckCircle2 size={11} /> Verified Employer</span>
          ) : (
            <span className="badge bg-amber-100 text-amber-700 mt-1"><Clock size={11} /> Pending Verification</span>
          )}
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h3 className="font-bold text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>Company Information</h3>
        <div>
          <label className="label">Company Name</label>
          <input className="input" value={form.companyName} onChange={set("companyName")} />
        </div>
        <div>
          <label className="label">Industry</label>
          <select className="select" value={form.industry} onChange={set("industry")}>
            <option>Construction</option>
            <option>Electrical Services</option>
            <option>Plumbing Services</option>
            <option>Facilities Management</option>
            <option>Manufacturing & Fabrication</option>
            <option>Automotive Services</option>
            <option>General Contracting</option>
          </select>
        </div>
        <div>
          <label className="label">Company Description</label>
          <textarea className="input" rows={4} value={form.description} onChange={set("description") as any} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={set("phone")} />
          </div>
          <div>
            <label className="label">Website</label>
            <input className="input" value={form.website} onChange={set("website")} />
          </div>
        </div>
        <div>
          <label className="label">Address</label>
          <input className="input" value={form.address} onChange={set("address")} />
        </div>
        <div>
          <label className="label">Barangay</label>
          <input className="input" value={form.barangay} onChange={set("barangay")} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Contact Person</label>
            <input className="input" value={form.contactPerson} onChange={set("contactPerson")} />
          </div>
          <div>
            <label className="label">Contact Position</label>
            <input className="input" value={form.contactPosition} onChange={set("contactPosition")} />
          </div>
        </div>
      </div>
    </div>
  );
}
