import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import AppLayout from "../components/AppLayout";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const res = await api.get("/api/appointments");
        setAppointments(res.data || []);
      } catch (error) {
        setAppointments([]);
      }
    };

    loadAppointments();
  }, []);

  const stats = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = appointments.filter((appointment) => {
      const appointmentDate = new Date(`${appointment.date} ${appointment.time}`);
      if (Number.isNaN(appointmentDate.getTime())) return false;
      appointmentDate.setHours(0, 0, 0, 0);
      return appointment.status === "scheduled" && appointmentDate >= today;
    }).length;

    const cancelled = appointments.filter((appointment) => appointment.status === "cancelled").length;

    return {
      total: appointments.length,
      upcoming,
      cancelled,
    };
  }, [appointments]);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <AppLayout
      title={`Welcome back, ${user?.name || "User"}`}
      subtitle="Your appointment workspace is organized to help patients book quickly and doctors review schedules with less friction."
      actions={
        <button
          type="button"
          onClick={logout}
          className="hidden rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 focus:outline-none focus:ring-4 focus:ring-rose-100 sm:inline-flex"
        >
          Logout
        </button>
      }
    >
      <div className="space-y-8">
        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div
            className="relative overflow-hidden rounded-3xl p-6 text-white shadow-lg shadow-sky-100 sm:p-8"
            style={{
              background: "linear-gradient(-45deg, #0c4a6e, #0e7490, #065f46, #0f766e)",
              backgroundSize: "400% 400%",
              animation: "gradientShift 6s ease infinite",
            }}
          >
            <span className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />
            <span className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-cyan-300/10 blur-2xl pointer-events-none" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 text-3xl font-semibold ring-1 ring-white/20">
                <span className="absolute inset-0 rounded-3xl animate-ping bg-white/10" />
                <span className="relative z-10">{user?.name?.[0]?.toUpperCase() || "U"}</span>
              </div>
              <div className="space-y-3">
                <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-50">
                  {user?.role === "doctor" ? "Doctor access" : "Patient access"}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Ready for today&apos;s care schedule
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-cyan-50/90 sm:text-base">
                    {user?.role === "doctor"
                      ? "Review patient appointments, stay on top of your day, and keep your workflow focused."
                      : "Book your next visit, track upcoming appointments, and access everything from one calm dashboard."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs text-white/80">
                {stats.upcoming} upcoming
              </span>
              <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs text-white/80">
                Active today
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate("/appointments")}
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white/15 border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25 transition"
            >
              View schedule →
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-medium text-slate-500">Logged in as</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{user?.name}</p>
              <p className="mt-1 capitalize text-sky-700">{user?.role}</p>
            </div>
            <div className="rounded-3xl border border-sky-200 bg-sky-50 p-5">
              <p className="text-sm font-medium text-sky-700">Upcoming Appointments</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.upcoming}</p>
              <p className="mt-1 text-sm text-slate-600">
                Scheduled appointments today and later.
              </p>
            </div>
            <div className="rounded-3xl border border-rose-100 bg-rose-50 p-5">
              <p className="text-sm font-medium text-rose-600">Cancelled Appointments</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.cancelled}</p>
              <p className="mt-1 text-sm text-slate-600">
                Total cancelled appointments.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">
                {user?.role === "doctor" ? "Doctor panel" : "Patient panel"}
              </h3>
              <p className="text-sm text-slate-500">
                Choose the next action from your main workflow.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {user?.role === "patient" ? (
              <>
                <Link
                  to="/book"
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-2xl text-sky-700">
                      📅
                    </div>
                    <div className="flex-1 space-y-2">
                      <h4 className="text-lg font-semibold text-slate-900">Book appointment</h4>
                      <p className="text-sm leading-6 text-slate-500">
                        Schedule a consultation with a doctor in a streamlined, mobile-friendly form.
                      </p>
                    </div>
                    <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-sky-600">
                      →
                    </span>
                  </div>
                </Link>

                <Link
                  to="/appointments"
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-100"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl text-emerald-700">
                      📋
                    </div>
                    <div className="flex-1 space-y-2">
                      <h4 className="text-lg font-semibold text-slate-900">My appointments</h4>
                      <p className="text-sm leading-6 text-slate-500">
                        Review upcoming visits, check details, and manage appointments in one place.
                      </p>
                    </div>
                    <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-emerald-600">
                      →
                    </span>
                  </div>
                </Link>
              </>
            ) : (
              <Link
                to="/appointments"
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-sky-100"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-2xl text-sky-700">
                    📋
                  </div>
                  <div className="flex-1 space-y-2">
                    <h4 className="text-lg font-semibold text-slate-900">Patient appointments</h4>
                    <p className="text-sm leading-6 text-slate-500">
                      View and monitor scheduled visits in a cleaner dashboard workflow.
                    </p>
                  </div>
                  <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-sky-600">
                    →
                  </span>
                </div>
              </Link>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-lg shadow-sm">
              ℹ️
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900">Account overview</h3>
              <p className="text-sm leading-6 text-slate-600">
                You are logged in as <span className="font-semibold">{user?.name}</span> with the{" "}
                <span className="font-semibold capitalize">{user?.role}</span> role. Use the actions above to continue.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}

export default Dashboard;