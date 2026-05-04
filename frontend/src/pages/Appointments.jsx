import { useEffect, useState } from "react";
import api from "../services/api";
import AppLayout from "../components/AppLayout";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [cancelledCount, setCancelledCount] = useState(0);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/appointments");
      setAppointments(res.data);
      setCancelledCount(
        Array.isArray(res.data)
          ? res.data.filter((a) => a.status === "cancelled").length
          : 0
      );
    } catch {
      setError("Unable to load appointments right now.");
      setCancelledCount(0);
    } finally {
      setLoading(false);
    }
  };

  const getUpcomingAppointments = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return appointments
      .filter((a) => {
        const [year, month, day] = (a.date || "").split("-").map(Number);
        const d = new Date(year, month - 1, day);
        if (Number.isNaN(d.getTime())) return false;
        d.setHours(0, 0, 0, 0);
        return d >= today && a.status !== "cancelled";
      })
      .sort((a, b) => {
        const [ay, am, ad] = (a.date || "").split("-").map(Number);
        const [by, bm, bd] = (b.date || "").split("-").map(Number);
        return new Date(ay, am - 1, ad) - new Date(by, bm - 1, bd);
      });
  };

  const cancelAppointment = async (id) => {
    setActionLoadingId(id);
    const removed = appointments.find((a) => a._id === id);
    setAppointments((prev) => prev.filter((a) => a._id !== id));
    setCancelledCount((prev) => prev + 1);

    try {
      await api.put(`/api/appointments/${id}/cancel`);
    } catch {
      setAppointments((prev) => (removed ? [...prev, removed] : prev));
      setCancelledCount((prev) => Math.max(prev - 1, 0));
      setError("Unable to cancel the appointment.");
    } finally {
      setActionLoadingId("");
    }
  };

  const upcomingList = getUpcomingAppointments();
  const nextApt = upcomingList[0];

  return (
    <AppLayout
      title="Appointments"
      subtitle="View scheduled consultations in a cleaner, responsive list with improved status visibility and actions."
      actions={
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
        >
          Back
        </button>
      }
    >
      <div className="space-y-6">

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-medium text-slate-500">Total appointments</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{appointments.length}</p>
            <p className="mt-1 text-sm text-slate-500">all time records</p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-sky-50 p-5">
            <p className="text-sm font-medium text-sky-700">Upcoming</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{upcomingList.length}</p>
            <p className="mt-1 text-sm text-slate-500">appointments ahead</p>
            {nextApt ? (
              <div className="mt-4 rounded-2xl border border-sky-200 bg-white p-3 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">Next up</p>
                <p className="text-sm font-semibold text-slate-900">
                  {nextApt.doctorId?.name || nextApt.patientId?.name || "—"}
                </p>
                <p className="text-xs text-slate-500">{nextApt.date} · {nextApt.time}</p>
              </div>
            ) : (
              <p className="mt-3 text-xs italic text-sky-500">No upcoming appointments</p>
            )}
          </div>

          <div className="rounded-3xl border border-rose-100 bg-rose-50 p-5">
            <p className="text-sm font-medium text-rose-600">Cancelled</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{cancelledCount}</p>
            <p className="mt-1 text-sm text-slate-500">appointments cancelled</p>
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="h-5 w-24 rounded bg-slate-200" />
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="h-20 rounded-2xl bg-slate-100" />
                  <div className="h-20 rounded-2xl bg-slate-100" />
                  <div className="h-20 rounded-2xl bg-slate-100" />
                  <div className="h-20 rounded-2xl bg-slate-100" />
                </div>
                <div className="mt-6 h-11 rounded-2xl bg-slate-100" />
              </div>
            ))}
          </div>
        ) : appointments.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-3xl shadow-sm">
              🗓️
            </div>
            <h3 className="mt-5 text-2xl font-semibold text-slate-900">No appointments yet</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              Scheduled appointments will appear here once bookings are created.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {appointments.map((item, index) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Appointment #{index + 1}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-500">Appointment details</p>
                  </div>
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                    item.status === "cancelled"
                      ? "border-rose-200 bg-rose-50 text-rose-600"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}>
                    {item.status === "cancelled" ? "Cancelled" : "Scheduled"}
                  </span>
                </div>

                <div className="space-y-5 p-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Patient</p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">{item.patientId?.name || "—"}</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Doctor</p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">{item.doctorId?.name || "—"}</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Date</p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">{item.date || "—"}</p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Time</p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">{item.time || "—"}</p>
                    </div>
                  </div>

                  {item.status !== "cancelled" && (
                    <button
                      type="button"
                      onClick={() => cancelAppointment(item._id)}
                      disabled={actionLoadingId === item._id}
                      className="inline-flex w-full items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 focus:outline-none focus:ring-4 focus:ring-rose-100 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {actionLoadingId === item._id ? "Cancelling..." : "Cancel appointment"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

export default Appointments;