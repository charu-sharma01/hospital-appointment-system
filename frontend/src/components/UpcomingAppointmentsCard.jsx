import { useMemo } from "react";

function UpcomingAppointmentsCard({ appointments = [] }) {
  const today = useMemo(() => {
    const current = new Date();
    current.setHours(0, 0, 0, 0);
    return current;
  }, []);

  const upcomingAppointments = useMemo(() => {
    return appointments
      .filter((appointment) => appointment.status === "scheduled")
      .filter((appointment) => {
        const appointmentDate = new Date(`${appointment.date} ${appointment.time}`);
        return appointmentDate >= today;
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`);
        const dateB = new Date(`${b.date} ${b.time}`);
        return dateA - dateB;
      });
  }, [appointments, today]);

  const totalUpcoming = upcomingAppointments.length;
  const nearestAppointment = upcomingAppointments[0];

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(14,165,233,0.08)] sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 ring-1 ring-emerald-100">
            Upcoming
          </span>
          <h2 className="mt-3 text-2xl font-semibold text-slate-900">Upcoming appointments</h2>
          <p className="mt-1 text-sm text-slate-500">Keep track of the next consultations and manage schedule changes.</p>
        </div>

        <div className="rounded-3xl bg-sky-50 px-4 py-3 text-center sm:px-5">
          <p className="text-sm font-medium text-sky-700">Total upcoming</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{totalUpcoming}</p>
        </div>
      </div>

      {totalUpcoming === 0 ? (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600 shadow-sm">
          No upcoming appointments
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {nearestAppointment ? (
            <div className="rounded-[26px] border border-sky-200 bg-sky-50 p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">Nearest appointment</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">
                    {nearestAppointment.doctorName || nearestAppointment.patientName}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {nearestAppointment.date} · {nearestAppointment.time}
                  </p>
                </div>
                <div className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                  Scheduled
                </div>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {upcomingAppointments.slice(0, 4).map((appointment, index) => {
              const isDoctor = appointment.role === "doctor";
              const label = appointment.role
                ? isDoctor
                  ? "Patient"
                  : "Doctor"
                : appointment.doctorName
                ? "Doctor"
                : "Patient";
              const name = appointment.role
                ? isDoctor
                  ? appointment.patientName
                  : appointment.doctorName
                : appointment.doctorName || appointment.patientName || "Unknown";

              return (
                <article
                  key={`${appointment.date}-${appointment.time}-${index}`}
                  className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
                      <p className="mt-1 text-base font-semibold text-slate-900">{name}</p>
                    </div>
                    <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                      Upcoming
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-500 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-3">
                      <p className="text-[0.78rem] uppercase tracking-[0.18em] text-slate-400">Date</p>
                      <p className="mt-1 font-medium text-slate-900">{appointment.date}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-3">
                      <p className="text-[0.78rem] uppercase tracking-[0.18em] text-slate-400">Time</p>
                      <p className="mt-1 font-medium text-slate-900">{appointment.time}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="inline-flex flex-1 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-sky-100 sm:flex-auto"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="inline-flex flex-1 items-center justify-center rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100 sm:flex-auto"
                    >
                      Reschedule
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default UpcomingAppointmentsCard;
