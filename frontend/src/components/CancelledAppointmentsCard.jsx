import { useMemo } from "react";

function CancelledAppointmentsCard({ appointments = [] }) {
  const cancelledAppointments = useMemo(
    () =>
      appointments
        .filter((appointment) => appointment.status === "cancelled")
        .sort((a, b) => {
          const dateA = new Date(`${a.date} ${a.time}`);
          const dateB = new Date(`${b.date} ${b.time}`);
          return dateB - dateA;
        }),
    [appointments]
  );

  const totalCancelled = cancelledAppointments.length;
  const recentCancelled = cancelledAppointments.slice(0, 3);

  return (
    <section className="rounded-[28px] border border-red-100 bg-red-50/80 p-5 shadow-[0_20px_50px_rgba(239,68,68,0.08)] sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-700">Cancelled</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Cancelled appointments</h2>
          <p className="mt-1 text-sm text-slate-500">Monitor recent cancellations and follow up where needed.</p>
        </div>

        <div className="rounded-3xl bg-red-100 px-4 py-3 text-center sm:px-5">
          <p className="text-sm font-medium text-red-700">Total cancelled</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{totalCancelled}</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {totalCancelled === 0 ? (
          <div className="rounded-3xl border border-red-200 bg-white p-6 text-center text-sm text-slate-600 shadow-sm">
            No cancelled appointments
          </div>
        ) : (
          <div className="space-y-4">
            {recentCancelled.map((appointment, index) => {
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
                  className="rounded-3xl border border-red-100 bg-white p-4 shadow-sm sm:p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-500">{label}</p>
                      <p className="mt-1 text-base font-semibold text-slate-900">{name}</p>
                    </div>
                    <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
                      Cancelled
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-50 p-3 text-sm text-slate-600">
                      <p className="text-[0.78rem] uppercase tracking-[0.18em] text-slate-400">Date</p>
                      <p className="mt-1 font-medium text-slate-900">{appointment.date}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-3 text-sm text-slate-600">
                      <p className="text-[0.78rem] uppercase tracking-[0.18em] text-slate-400">Time</p>
                      <p className="mt-1 font-medium text-slate-900">{appointment.time}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          className="rounded-2xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200"
        >
          View All
        </button>
      </div>
    </section>
  );
}

export default CancelledAppointmentsCard;
