import { Link } from "react-router-dom";

function AuthShell({
  title,
  subtitle,
  badge,
  footer,
  sideTitle,
  sideText,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.14),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.14),_transparent_35%)]" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] lg:grid-cols-[1.05fr_0.95fr]">
          <aside className="hidden bg-gradient-to-br from-sky-700 via-cyan-700 to-emerald-600 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="space-y-10">
              <Link to="/" className="flex w-fit items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold ring-1 ring-white/20">
                  +
                </div>
                <div>
                  <p className="text-lg font-semibold">MediSlot</p>
                  <p className="text-sm text-cyan-100">Hospital appointment system</p>
                </div>
              </Link>

              <div className="max-w-md space-y-5">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-50">
                  Patient & doctor portal
                </span>
                <h2 className="text-4xl font-semibold leading-tight">
                  {sideTitle}
                </h2>
                <p className="text-base leading-7 text-cyan-50/90">{sideText}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Trusted Access", value: "Secure login" },
                { label: "Appointments", value: "Fast booking" },
                { label: "Availability", value: "Mobile ready" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <p className="text-sm font-medium text-cyan-50/80">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </aside>

          <main className="flex items-center justify-center p-5 sm:p-8 lg:p-12">
            <div className="w-full max-w-lg space-y-8">
              <div className="space-y-4 text-center lg:text-left">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-500 text-2xl font-bold text-white shadow-lg shadow-sky-200 lg:mx-0">
                  +
                </div>
                <div className="space-y-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700 ring-1 ring-emerald-100">
                    {badge}
                  </span>
                  <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                    {title}
                  </h1>
                  <p className="text-sm leading-6 text-slate-500 sm:text-base">{subtitle}</p>
                </div>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                {children}
              </div>

              {footer ? (
                <div className="text-center text-sm text-slate-500 lg:text-left">{footer}</div>
              ) : null}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default AuthShell;
