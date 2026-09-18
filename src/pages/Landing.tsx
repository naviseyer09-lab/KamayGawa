import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Zap, Shield, Users, Briefcase, Award, MapPin, ChevronRight } from "lucide-react";
import LogoMark from "../components/LogoMark";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <LogoMark size={40} />
            <div>
              <div className="font-bold text-neutral-900 leading-tight" style={{ fontFamily: "var(--font-display)" }}>KamayGawa</div>
              <div className="text-[10px] text-neutral-400 leading-tight">Skilled Hands. Better Opportunities.</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/about" className="text-sm text-neutral-600 hover:text-primary transition-colors font-medium">About</Link>
            <Link to="/how-it-works" className="text-sm text-neutral-600 hover:text-primary transition-colors font-medium">How It Works</Link>
            <Link to="/jobs" className="text-sm text-neutral-600 hover:text-primary transition-colors font-medium">Browse Jobs</Link>
            <Link to="/login" className="btn-outline text-sm py-2 px-4">Log In</Link>
            <Link to="/register" className="btn-primary text-sm py-2 px-4">Register</Link>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <Link to="/login" className="btn-ghost text-sm py-1.5 px-3">Log In</Link>
            <Link to="/register" className="btn-primary text-sm py-1.5 px-3">Register</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-blue-500 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 bg-[size:32px_32px]" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 text-white px-3 py-1.5 rounded-full text-xs font-semibold mb-5">
                <MapPin size={12} />
                Cabanatuan City, Nueva Ecija
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5" style={{ fontFamily: "var(--font-display)" }}>
                Skilled Hands.<br />
                <span className="text-accent">Better Opportunities.</span>
              </h1>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                KamayGawa connects TESDA-certified blue-collar workers in Cabanatuan City with verified employers — powered by the Gale-Shapley Stable Matching Algorithm.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/register?role=worker" className="btn-accent text-base px-6 py-3">
                  I'm a Worker <ArrowRight size={18} />
                </Link>
                <Link to="/register?role=employer" className="bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold px-6 py-3 rounded-xl transition flex items-center gap-2 text-base">
                  I'm an Employer <ChevronRight size={18} />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                {[["500+", "Registered Workers"], ["120+", "Active Jobs"], ["95%", "Match Success Rate"]].map(([num, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>{num}</div>
                    <div className="text-blue-200 text-xs">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=560&h=420&fit=crop&auto=format"
                  alt="Construction workers in Cabanatuan City"
                  className="rounded-2xl shadow-2xl w-full object-cover"
                  style={{ height: 380 }}
                />
                <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-neutral-800">New Match Found!</div>
                    <div className="text-xs text-neutral-500">Juan D. matched to CBN Electric</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary py-5 border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              ["TESDA-Certified Workers", "500+"],
              ["Verified Employers", "85+"],
              ["Successful Matches", "320+"],
              ["Job Categories", "15+"],
            ].map(([label, val]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>{val}</div>
                <div className="text-blue-200 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="badge bg-blue-100 text-primary mb-3">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Smart Matching in 3 Simple Steps
            </h2>
            <p className="text-neutral-500 max-w-xl mx-auto">KamayGawa uses the Gale-Shapley algorithm to create stable, fair matches between workers and employers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, step: "01", title: "Build Your Profile", desc: "Workers upload TESDA certifications and set job preferences. Employers post verified job openings with detailed requirements.", color: "bg-blue-50 text-primary" },
              { icon: Zap, step: "02", title: "Rank Your Preferences", desc: "Workers rank job opportunities. Employers rank eligible workers. Our system filters candidates based on certifications, skills, and experience.", color: "bg-amber-50 text-amber-600" },
              { icon: Award, step: "03", title: "Get Matched", desc: "The Gale-Shapley algorithm finds the most stable, mutually beneficial matches — ensuring no pair would prefer each other over their current match.", color: "bg-green-50 text-green-600" },
            ].map(({ icon: Icon, step, title, desc, color }) => (
              <div key={step} className="card p-7 relative">
                <div className="text-6xl font-black text-neutral-100 absolute top-4 right-5 select-none" style={{ fontFamily: "var(--font-display)" }}>{step}</div>
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-neutral-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>Popular Job Categories</h2>
            <p className="text-neutral-500">Find certified workers across all major trades in Cabanatuan City</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              { label: "Electrical", icon: "⚡", count: "45 jobs" },
              { label: "Plumbing", icon: "🔧", count: "28 jobs" },
              { label: "Welding", icon: "🔥", count: "32 jobs" },
              { label: "Carpentry", icon: "🪚", count: "21 jobs" },
              { label: "Masonry", icon: "🧱", count: "19 jobs" },
              { label: "HVAC", icon: "❄️", count: "24 jobs" },
              { label: "Automotive", icon: "🔩", count: "16 jobs" },
              { label: "Electronics", icon: "📡", count: "13 jobs" },
              { label: "Construction", icon: "🏗️", count: "38 jobs" },
              { label: "Fabrication", icon: "⚙️", count: "11 jobs" },
            ].map(({ label, icon, count }) => (
              <Link
                to="/jobs"
                key={label}
                className="card p-5 text-center hover:border-primary hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-sm font-semibold text-neutral-800 group-hover:text-primary" style={{ fontFamily: "var(--font-display)" }}>{label}</div>
                <div className="text-xs text-neutral-400 mt-1">{count}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge bg-blue-100 text-primary mb-4">Why KamayGawa</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6" style={{ fontFamily: "var(--font-display)" }}>
                Built for Cabanatuan's<br />Skilled Workforce
              </h2>
              <div className="space-y-5">
                {[
                  { icon: Shield, title: "TESDA Certification Verified", desc: "All worker certifications are verified against TESDA records, ensuring employers get only qualified candidates." },
                  { icon: Zap, title: "Gale-Shapley Stable Matching", desc: "Our algorithm guarantees stable matches — no worker-employer pair would mutually prefer to be matched with each other instead." },
                  { icon: MapPin, title: "Cabanatuan City Focused", desc: "Hyper-local platform connecting workers and employers within Cabanatuan City and surrounding Nueva Ecija barangays." },
                  { icon: Briefcase, title: "Fair & Transparent", desc: "Workers and employers both rank their preferences. Match scores and reasons are fully visible to all parties." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-neutral-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>{title}</div>
                      <div className="text-sm text-neutral-500 leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=480&fit=crop&auto=format"
                alt="Workers in construction site"
                className="rounded-2xl shadow-xl w-full object-cover"
                style={{ height: 400 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Ready to Find Your Perfect Match?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">Join hundreds of TESDA-certified workers and verified employers in Cabanatuan City.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register?role=worker" className="btn-accent text-base px-8 py-3">
              Register as Worker
            </Link>
            <Link to="/register?role=employer" className="bg-white text-primary font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition text-base">
              Register as Employer
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
     <footer className="bg-neutral-900 text-white py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2.5 mb-4">
          <LogoMark size={34} />
          <div className="font-bold text-white">
            KamayGawa
          </div>
        </div>
              <p className="text-neutral-400 text-sm leading-relaxed">Connecting TESDA-certified blue-collar workers with employers in Cabanatuan City, Nueva Ecija.</p>
            </div>
            <div>
              <div className="font-semibold text-sm mb-3" style={{ fontFamily: "var(--font-display)" }}>Platform</div>
              <ul className="space-y-2 text-sm text-neutral-400">
                {["Browse Jobs", "Find Workers", "How It Works", "About Us"].map((t) => (
                  <li key={t}><Link to="/" className="hover:text-white transition">{t}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold text-sm mb-3" style={{ fontFamily: "var(--font-display)" }}>For Workers</div>
              <ul className="space-y-2 text-sm text-neutral-400">
                {["Register as Worker", "Upload Certifications", "Browse Jobs", "Track Matches"].map((t) => (
                  <li key={t}><Link to="/register" className="hover:text-white transition">{t}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold text-sm mb-3" style={{ fontFamily: "var(--font-display)" }}>Contact</div>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>City Hall, Cabanatuan City</li>
                <li>Nueva Ecija, Philippines</li>
                <li>044-463-0000</li>
                <li>info@kamaygawa.gov.ph</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-10 pt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="text-neutral-500 text-xs">© 2026 KamayGawa. All rights reserved. Powered by TESDA Cabanatuan City.</div>
            <div className="text-neutral-500 text-xs">Gale-Shapley Stable Matching Algorithm</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
