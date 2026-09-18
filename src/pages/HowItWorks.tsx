import { Link } from "react-router";
import { ArrowLeft, UserPlus, FileCheck, Star, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import LogoMark from "../components/LogoMark";

export default function HowItWorks() {
  const steps = [
    { icon: UserPlus, num: "01", title: "Register & Build Profile", desc: "Workers register with their TESDA certifications, skills, experience, and job preferences. Employers register their company and create verified job postings.", color: "bg-blue-100 text-primary" },
    { icon: FileCheck, num: "02", title: "Admin Verification", desc: "The KamayGawa admin team verifies all TESDA certifications and employer credentials to ensure only qualified candidates and legitimate companies participate.", color: "bg-green-100 text-green-700" },
    { icon: Star, num: "03", title: "Rank Your Preferences", desc: "Verified workers rank their preferred job openings. Employers rank eligible workers based on certifications, skills, and experience. Our system pre-filters to ensure only qualified candidates are presented.", color: "bg-amber-100 text-amber-700" },
    { icon: Cpu, num: "04", title: "Gale-Shapley Matching", desc: "The algorithm runs through multiple proposal rounds. Workers propose to their top-ranked jobs. Employers tentatively accept their most preferred applicant. Workers who are rejected propose to their next choice. This continues until all matches are stable.", color: "bg-purple-100 text-purple-700" },
    { icon: CheckCircle2, num: "05", title: "Review & Accept Matches", desc: "Both parties receive their match results with a match score and detailed reasons. Employers can accept or decline. Workers can view all match details and contact employers directly.", color: "bg-rose-100 text-rose-700" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5">
            <LogoMark size={38} />
            <div className="font-bold text-neutral-900" style={{ fontFamily: "var(--font-display)" }}>KamayGawa</div>
          </Link>
          <Link to="/" className="btn-ghost text-sm py-2 px-4 flex items-center gap-1.5">
            <ArrowLeft size={15} /> Back
          </Link>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-primary to-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>How KamayGawa Works</h1>
          <p className="text-blue-100 text-lg">From registration to stable match — here's the full process.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-8">
            {steps.map(({ icon: Icon, num, title, desc, color }, i) => (
              <div key={num} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={26} />
                  </div>
                  {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-neutral-200 my-2" />}
                </div>
                <div className="pb-8">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-neutral-400 font-mono">STEP {num}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-primary rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-display)" }}>Ready to get started?</h3>
            <p className="text-blue-100 mb-5">Join KamayGawa today and find your perfect match.</p>
            <Link to="/register" className="btn-accent inline-flex items-center gap-2">
              Register Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
