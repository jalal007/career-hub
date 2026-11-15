import Link from "next/link";
import { generateJobSlug } from "../../lib/jobs";

function formatSalary(job) {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: job.currency,
    notation: "compact",
    maximumFractionDigits: 0,
  });

  return `${formatter.format(job.salaryMin)} – ${formatter.format(
    job.salaryMax,
  )}`;
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export default function JobCard({ job }) {
  return (
    <Link
      href={`/jobs/${generateJobSlug(job)}`}
      className="group relative flex min-h-[250px] flex-col rounded-2xl border border-slate-200/90 bg-white p-5.5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
    >
      <div className="flex items-start gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-slate-100 bg-white p-2 shadow-xs">
          <img
            src={job.companyLogo}
            alt={`${job.company} logo`}
            className="max-h-7 max-w-7 object-contain"
          />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-1 text-[15px] font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
            {job.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">{job.company}</span>
            <span className="text-slate-300">·</span>
            <span class="inline-flex items-center gap-1 font-medium text-emerald-700">
              <svg
                class="size-3 text-emerald-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {job.applicants} Applicants
            </span>
          </div>
        </div>
        <span
          class="shrink-0 text-slate-300 transition-colors group-hover:text-emerald-600"
          title="Save job"
        >
          <svg
            class="size-4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
            />
          </svg>
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        <span className="rounded-md border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
          {job.employmentType}
        </span>

        <span className="rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {job.jobType}
        </span>

        <span className="rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {job.experience}
        </span>

        <span className="rounded-md border border-slate-200/70 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          {job.category}
        </span>
      </div>

      <p className="mt-3 text-xs text-slate-500">{job.location}</p>

      <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
        {job.description}
      </p>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap items-baseline gap-1">
          <span className="text-base font-extrabold text-slate-900">
            {formatSalary(job)}
          </span>
          <span className="text-xs font-medium text-slate-400">
            /{job.salaryPeriod}
          </span>
        </div>

        <span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <svg
            class="size-3.5 shrink-0 text-slate-400"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{formatDate(job.publishedAt)}</span>
        </span>
      </div>
    </Link>
  );
}
