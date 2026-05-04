import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import AppLayout from "../components/AppLayout";

function BookAppointment() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: "", date: "", time: "" });
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    setLoadingDoctors(true);
    setError("");
    try {
      const res = await api.get("/api/users/doctors");
      setDoctors(res.data);
    } catch {
      setError("Unable to load doctors right now.");
    } finally {
      setLoadingDoctors(false);
    }
  };

  const change = (e) => {
    if (error) setError("");
    if (success) setSuccess("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    setSubmitting(true);
    setError("");
    setSuccess("");
    try {
      await api.post("/api/appointments/book", {
        doctorId: form.doctorId,
        date: form.date,
        time: form.time,
      });
      setForm({ doctorId: "", date: "", time: "" });
      setSuccess("Appointment booked successfully. Redirecting...");
      setTimeout(() => navigate("/appointments"), 900);
    } catch (error) {
      const message = error.response?.data?.message || "Booking failed. Please try again.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDoctor = doctors.find((d) => d._id === form.doctorId);

  return (
    <AppLayout
      title="Book appointment"
      subtitle="Select a doctor, choose your preferred date and time, and confirm your visit in a clearer booking flow."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6">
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

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="doctorId"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Select doctor
                </label>
                <select
                  id="doctorId"
                  name="doctorId"
                  value={form.doctorId}
                  onChange={change}
                  disabled={loadingDoctors}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <option value="">
                    {loadingDoctors ? "Loading doctors..." : "Choose a doctor"}
                  </option>
                  {doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="date" className="block text-sm font-semibold text-slate-700">
                  Appointment date
                </label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={change}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="time" className="block text-sm font-semibold text-slate-700">
                  Preferred time
                </label>
                <input
                  id="time"
                  type="text"
                  name="time"
                  value={form.time}
                  placeholder="e.g. 10:00 AM"
                  onChange={change}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
              </div>
            </div>

            {selectedDoctor ? (
              <div className="mt-5 rounded-3xl border border-sky-100 bg-sky-50 p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-base font-semibold text-white">
                    {selectedDoctor.name[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{selectedDoctor.name}</p>
                    <p className="text-sm text-sky-700">Doctor selected for consultation</p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
              >
                Back
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={submitting}
                className="inline-flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-r from-sky-600 to-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:from-sky-700 hover:to-emerald-600 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Booking..." : "Confirm booking"}
              </button>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Booking summary
            </p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3">
                <span className="text-sm text-slate-500">Doctor</span>
                <span className="text-sm font-semibold text-slate-900">
                  {selectedDoctor?.name || "Not selected"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3">
                <span className="text-sm text-slate-500">Date</span>
                <span className="text-sm font-semibold text-slate-900">
                  {form.date || "Not selected"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3">
                <span className="text-sm text-slate-500">Time</span>
                <span className="text-sm font-semibold text-slate-900">
                  {form.time || "Not selected"}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">Helpful tips</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              <li>Choose a doctor first to preview your selected provider.</li>
              <li>Use a clear time format so the booking is easy to review.</li>
              <li>All fields stay intact until your booking is submitted successfully.</li>
            </ul>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}

export default BookAppointment;