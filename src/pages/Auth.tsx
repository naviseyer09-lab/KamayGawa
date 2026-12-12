import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Eye, EyeOff, ArrowLeft, User, Building2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import LogoMark from "../components/LogoMark";
import { resolveUserDashboardPath } from "../lib/auth";

export default function Auth({ mode }: { mode: "login" | "register" }) {
  const [params] = useSearchParams();

  const initialRole = params.get("role");

  const [role, setRole] = useState<"worker" | "employer">(
    initialRole === "employer" ? "employer" : "worker"
  );

  const [showPw, setShowPw] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    companyName: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useApp();

  const navigate = useNavigate();

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      let res;

      if (mode === "login") {
        res = await login(form.email, form.password);
      } else {
        if (form.password !== form.confirmPassword) {
          setError("Passwords do not match.");
          return;
        }

        if (form.password.length < 6) {
          setError("Password must be at least 6 characters.");
          return;
        }

        res = await register({
          ...form,
          role,
        });
      }

      if (!res.success) {
        setError(res.message);
        return;
      }

      navigate(resolveUserDashboardPath(res.role));
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-primary to-blue-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-6 transition"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-blue-600 px-8 pt-8 pb-10">
            <div className="flex items-center gap-3 mb-4">
              <LogoMark size={44} />

              <div className="text-white font-bold text-xl font-display">
                KamayGawa
              </div>
            </div>

            <h1 className="text-2xl font-extrabold text-white mb-1 font-display">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>

            <p className="text-blue-100 text-sm">
              {mode === "login"
                ? "Log in to access your dashboard."
                : "Join the KamayGawa platform."}
            </p>
          </div>

          <div className="px-8 py-7 -mt-4">
            {mode === "register" && (
              <div className="mb-5">
                <label className="label">I am a</label>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { v: "worker", label: "Worker", icon: User },
                    {
                      v: "employer",
                      label: "Employer",
                      icon: Building2,
                    },
                  ].map(({ v, label, icon: Icon }) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() =>
                        setRole(v as "worker" | "employer")
                      }
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all
                        ${
                          role === v
                            ? "border-primary bg-blue-50 text-primary"
                            : "border-neutral-200 text-neutral-400 hover:border-primary/40"
                        }`}
                    >
                      <Icon size={18} />
                      <span className="text-xs font-semibold">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && role === "worker" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label">First Name</label>

                    <input
                      className="input"
                      placeholder="Juan"
                      value={form.firstName}
                      onChange={set("firstName")}
                      required
                    />
                  </div>

                  <div>
                    <label className="label">Last Name</label>

                    <input
                      className="input"
                      placeholder="Dela Cruz"
                      value={form.lastName}
                      onChange={set("lastName")}
                      required
                    />
                  </div>
                </div>
              )}

              {mode === "register" && role === "employer" && (
                <div>
                  <label className="label">Company Name</label>

                  <input
                    className="input"
                    placeholder="CBN Builders Inc."
                    value={form.companyName}
                    onChange={set("companyName")}
                    required
                  />
                </div>
              )}

              <div>
                <label className="label">Email Address</label>

                <input
                  className="input"
                  type="email"
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={set("email")}
                  required
                />
              </div>

              <div>
                <label className="label">Password</label>

                <div className="relative">
                  <input
                    className="input pr-10"
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={set("password")}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                  >
                    {showPw ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div>
                  <label className="label">Confirm Password</label>

                  <input
                    className="input"
                    type="password"
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={set("confirmPassword")}
                    required
                  />
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full justify-center py-3 text-base mt-1"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <span className="spinner" />

                    {mode === "login"
                      ? "Logging in..."
                      : "Creating account..."}
                  </span>
                ) : mode === "login" ? (
                  "Log In"
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            <div className="mt-5 text-center text-sm text-neutral-500">
              {mode === "login" ? (
                <>
                  Don't have an account?{" "}

                  <Link
                    to="/register"
                    className="text-primary font-semibold hover:underline"
                  >
                    Register here
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{" "}

                  <Link
                    to="/login"
                    className="text-primary font-semibold hover:underline"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}