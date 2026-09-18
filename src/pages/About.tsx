import { Link } from "react-router";
import { ArrowLeft, Target, Users, Award, MapPin } from "lucide-react";
import LogoMark from "../components/LogoMark";

export default function About() {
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
          <h1 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>About KamayGawa</h1>
          <p className="text-blue-100 text-lg">A government-supported platform connecting skilled workers with quality employment in Cabanatuan City, Nueva Ecija.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl font-extrabold text-neutral-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Our Mission</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                KamayGawa was established to address the employment gap faced by TESDA-certified blue-collar workers in Cabanatuan City. Despite their skills and certifications, many workers struggle to find stable, well-paying jobs that match their qualifications.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                By applying the Gale-Shapley Stable Matching Algorithm — a Nobel Prize-winning method used in medical residency matching — we ensure that every worker-employer pairing is mutually beneficial, stable, and fair.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=380&fit=crop&auto=format"
              alt="Cabanatuan City construction"
              className="rounded-2xl shadow-xl"
            />
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: Target, title: "Our Goal", desc: "Reduce unemployment among skilled workers while helping employers find the right talent faster.", color: "bg-blue-100 text-primary" },
              { icon: Users, title: "Who We Serve", desc: "TESDA-certified workers and verified employers in Cabanatuan City and Nueva Ecija.", color: "bg-amber-100 text-amber-700" },
              { icon: Award, title: "Our Standard", desc: "All certifications are TESDA-verified. All employers are DTI/SEC registered.", color: "bg-green-100 text-green-700" },
              { icon: MapPin, title: "Our Coverage", desc: "Cabanatuan City and all 89 barangays, with expansion plans for all of Nueva Ecija.", color: "bg-purple-100 text-purple-700" },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card p-6 text-center">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-neutral-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-neutral-50 rounded-2xl p-8">
            <h2 className="text-2xl font-extrabold text-neutral-900 mb-4 text-center" style={{ fontFamily: "var(--font-display)" }}>The Gale-Shapley Algorithm</h2>
            <p className="text-neutral-600 leading-relaxed text-center max-w-3xl mx-auto">
              Developed by David Gale and Lloyd Shapley (2012 Nobel Prize in Economics), the Gale-Shapley algorithm guarantees a <strong>stable matching</strong> — meaning no unmatched worker-employer pair would both prefer each other over their current match. Applied to job placement, this means every match produced by KamayGawa is optimally stable and fair for both parties.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
