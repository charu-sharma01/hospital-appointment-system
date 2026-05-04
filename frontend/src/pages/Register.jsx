import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import AppBackground from "../components/AppBackground";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const change = (e) => {
    if (error) setError("");
    if (success) setSuccess("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await api.post("/api/auth/register", form);
      setSuccess("Registration successful. Redirecting to login...");
      setTimeout(() => navigate("/login"), 900);
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppBackground className="flex items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-500 text-xl font-bold text-white shadow-lg shadow-sky-200">
            +
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">
            MediSlot
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Join the portal as a patient or doctor to manage appointments with a clean,
            modern workflow.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/70 bg-white/78 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:p-8">
          <div className="space-y-6">
        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        ) : null}
        {success ? (
          <div
            role="status"
            className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            {success}
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
              Full name
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              placeholder="e.g. John Smith"
              onChange={change}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              placeholder="you@example.com"
              onChange={change}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-slate-700"
              >
                Password
              </label>
              <span className="text-xs font-medium text-slate-400">At least one secure password</span>
            </div>
            <input
              id="password"
              type="password"
              name="password"
              autoComplete="new-password"
              value={form.password}
              placeholder="Create a strong password"
              onChange={change}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="block text-sm font-semibold text-slate-700">Register as</span>
            <span className="text-xs font-medium text-slate-400">Choose your role</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["patient", "doctor"].map((r) => {
              const isActive = form.role === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm({ ...form, role: r })}
                  className={`rounded-2xl border px-4 py-4 text-left transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 ${
                    isActive
                      ? "border-sky-300 bg-sky-50 shadow-sm ring-sky-100"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 focus:ring-slate-100"
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl text-lg ${
                        r === "doctor"
                          ? "bg-sky-100 text-sky-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {r === "doctor" ? "🩺" : "🧑"}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold capitalize text-slate-900">{r}</p>
                      <p className="text-xs leading-5 text-slate-500">
                        {r === "doctor"
                          ? "Manage patient appointments and view your daily schedule."
                          : "Book visits, track appointments, and access your care timeline."}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <select
            name="role"
            value={form.role}
            onChange={change}
            className="sr-only"
            aria-hidden="true"
            tabIndex={-1}
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
        </div>

        <button
          type="button"
          onClick={submit}
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:from-sky-700 hover:to-emerald-600 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

            <div className="border-t border-slate-200 pt-5 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/"
                className="font-semibold text-sky-700 transition hover:text-sky-800"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppBackground>
  );
}

export default Register;

