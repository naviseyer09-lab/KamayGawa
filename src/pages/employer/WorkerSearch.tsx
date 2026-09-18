import { useState } from "react";
import { Search, CheckCircle2, Clock, MapPin, Award, Star } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { SKILLS, CERT_CODES } from "../../data/mockData";

export default function WorkerSearch() {
  const { workers } = useApp();
  const [search, setSearch] = useState("");
  const [certFilter, setCertFilter] = useState("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = workers.filter((w) => {
    const name = `${w.firstName} ${w.lastName}`.toLowerCase();
    const matchSearch = name.includes(search.toLowerCase()) ||
      w.preferredJob.toLowerCase().includes(search.toLowerCase());
    const matchCert = certFilter === "All" || w.certifications.some((c) => c.code === certFilter);
    const matchVerified = !verifiedOnly || w.isVerified;
    return matchSearch && matchCert && matchVerified && w.isActive;
  });

  return (
    <div className="animate-in space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>Find Workers</h1>
        <p className="text-sm text-neutral-500">Browse TESDA-certified workers available for hire in Cabanatuan City.</p>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-52 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input className="input pl-9" placeholder="Search workers..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="select w-auto" value={certFilter} onChange={(e) => setCertFilter(e.target.value)}>
          <option value="All">All Certifications</option>
          {CERT_CODES.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm text-neutral-600 cursor-pointer">
          <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="w-4 h-4 accent-primary rounded" />
          Verified only
        </label>
        <span className="badge bg-neutral-100 text-neutral-600 ml-auto">{filtered.length} found</span>
      </div>

      {/* Worker cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((worker) => (
          <div key={worker.id} className="card p-5 hover:border-primary hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-3">
              <img src={worker.photo} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-neutral-200" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>{worker.firstName} {worker.lastName}</div>
                <div className="text-sm text-neutral-500">{worker.preferredJob}</div>
                {worker.isVerified ? (
                  <span className="badge bg-green-100 text-green-700 mt-1"><CheckCircle2 size={10} /> Verified</span>
                ) : (
                  <span className="badge bg-amber-100 text-amber-700 mt-1"><Clock size={10} /> Pending</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-2">
              <MapPin size={12} /> {worker.barangay}, Cabanatuan
            </div>

            <div className="text-xs text-neutral-500 mb-3">
              <span className="font-medium text-neutral-700">{worker.experience} yrs exp</span> · {worker.availability}
            </div>

            <div className="text-sm font-semibold text-primary mb-3">
              ₱{worker.preferredSalaryMin.toLocaleString()} – ₱{worker.preferredSalaryMax.toLocaleString()} / mo
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {worker.certifications.slice(0, 3).map((c) => (
                <span key={c.id} className="badge bg-blue-100 text-blue-700">
                  <Award size={9} /> {c.code}
                </span>
              ))}
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5">
              {worker.skills.slice(0, 3).map((ws) => {
                const skill = SKILLS.find((s) => s.id === ws.skillId);
                return (
                  <span key={ws.skillId} className="badge bg-neutral-100 text-neutral-600">
                    {skill?.name}
                  </span>
                );
              })}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full card p-12 text-center text-neutral-400">
            <Search size={40} className="mx-auto mb-3 opacity-30" />
            No workers found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
