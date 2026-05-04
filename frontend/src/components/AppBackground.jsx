function AppBackground({ children, className = "" }) {
  return (
    <div
      className={`relative isolate min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f8fcff_0%,#f0fdf9_48%,#f8fafc_100%)] text-slate-900 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(45,212,191,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,250,252,0.66))]" />

        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl sm:h-72 sm:w-72" />
        <div className="absolute right-[-3rem] top-24 h-64 w-64 rounded-full bg-teal-200/40 blur-3xl sm:h-80 sm:w-80" />
        <div className="absolute bottom-[-4rem] left-1/4 h-56 w-56 rounded-full bg-emerald-200/40 blur-3xl sm:h-72 sm:w-72" />

        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(125,211,252,0.18),transparent_68%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.55))]" />

        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(14,165,233,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.10)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_82%)]" />

        <div className="absolute left-0 right-0 top-24 h-24 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(255,255,255,0.75),transparent_80%)]" />
      </div>

      {children}
    </div>
  );
}

export default AppBackground;
