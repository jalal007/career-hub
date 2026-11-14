import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-[1320px] items-center justify-between gap-5 px-5 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-[23px] font-extrabold tracking-tight text-emerald-950 no-underline"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-600 text-xl font-black text-white shadow-xs">
            ↗
          </span>

          <span>
            Career<span className="text-emerald-600">Hub</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1.5 rounded-full bg-slate-100/80 p-1 md:flex"
        >
          <Link
            href="/"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-xs"
          >
            Find Jobs
          </Link>

          <Link
            href="/#jobs"
            className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-emerald-700"
          >
            Explore Roles
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/#jobs"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
          >
            Explore jobs ↗
          </Link>
        </div>
      </div>
    </header>
  );
}
