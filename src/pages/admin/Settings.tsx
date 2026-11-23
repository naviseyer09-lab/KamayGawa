import { useState } from "react";
import { Save, Settings as SettingsIcon, Bell, Shield, Database, Globe } from "lucide-react";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "KamayGawa",
    tagline: "Skilled Hands. Better Opportunities.",
    city: "Cabanatuan City",
    province: "Nueva Ecija",
    adminEmail: "admin@kamaygawa.gov.ph",
    matchingEnabled: true,
    autoVerification: false,
    notifNewRegistration: true,
    notifNewCert: true,
    notifMatchComplete: true,
    minMatchScore: 60,
    maxPreferencesWorker: 10,
    maxPreferencesEmployer: 20,
  });
  const [saved, setSaved] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.type === "number" ? Number(e.target.value) : e.target.value;
    setSettings((s) => ({ ...s, [k]: val }));
  };
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="animate-in space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-neutral-900 font-display">System Settings</h1>
        <button onClick={save} className="btn-primary"><Save size={16} />{saved ? "Saved!" : "Save Settings"}</button>
      </div>

      {[
        {
          icon: Globe, label: "General Settings",
          fields: [
            { k: "siteName", label: "Platform Name", type: "text" },
            { k: "tagline", label: "Tagline", type: "text" },
            { k: "city", label: "City", type: "text" },
            { k: "province", label: "Province", type: "text" },
            { k: "adminEmail", label: "Admin Email", type: "email" },
          ],
        },
        {
          icon: Database, label: "Matching Settings",
          fields: [
            { k: "minMatchScore", label: "Minimum Match Score (%)", type: "number" },
            { k: "maxPreferencesWorker", label: "Max Preferences per Worker", type: "number" },
            { k: "maxPreferencesEmployer", label: "Max Preferences per Employer", type: "number" },
          ],
          toggles: [
            { k: "matchingEnabled", label: "Enable Matching Algorithm" },
            { k: "autoVerification", label: "Auto-verify accounts (not recommended)" },
          ],
        },
        {
          icon: Bell, label: "Notifications",
          toggles: [
            { k: "notifNewRegistration", label: "Notify admin on new registration" },
            { k: "notifNewCert", label: "Notify admin on new certification upload" },
            { k: "notifMatchComplete", label: "Notify all parties when matching runs" },
          ],
        },
      ].map(({ icon: Icon, label, fields = [], toggles = [] }) => (
        <div key={label} className="card p-6 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon size={18} className="text-primary" />
            <h2 className="font-bold text-neutral-800 font-display">{label}</h2>
          </div>
          {fields.map(({ k, label: fl, type }) => (
            <div key={k}>
              <label className="label" htmlFor={k}>{fl}</label>
              <input
                id={k}
                className="input"
                type={type}
                value={(settings as any)[k]}
                onChange={set(k)}
                aria-label={fl}
                title={fl}
              />
            </div>
          ))}
          {toggles.map(({ k, label: tl }) => (
            <div key={k} className="flex items-center justify-between">
              <span className="text-sm text-neutral-700">{tl}</span>
              <label className="relative inline-flex items-center cursor-pointer" htmlFor={k}>
                <input
                  id={k}
                  type="checkbox"
                  className="sr-only peer"
                  checked={(settings as any)[k]}
                  onChange={set(k)}
                  aria-label={tl}
                  title={tl}
                />
                <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:bg-primary transition-colors"></div>
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5"></div>
              </label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
