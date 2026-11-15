import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Clock,
  Star,
  Calendar,
  DollarSign,
  Users,
  Globe,
  Layers,
} from "lucide-react";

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

function DetailList({ items }) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-slate-500">Not specified.</p>;
  }

  return (
    <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

const overviewIcons = {
  "Date Posted": Calendar,
  "Job Nature": Briefcase,
  "Work Mode": Globe,
  Location: MapPin,
  Experience: Star,
  Category: Layers,
  "Offered Salary": DollarSign,
  "Total Applicants": Users,
};

function OverviewItem({ label, value }) {
  return (
    <div className="flex items-center gap-3.5">
      <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-600">
        {(() => {
          const Icon = overviewIcons[label] || Briefcase;
          return <Icon size={19} strokeWidth={1.8} />;
        })()}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="truncate text-sm font-semibold text-slate-800">
          {value || "Not specified"}
        </p>
      </div>
    </div>
  );
}

export default function JobDetails({ job }) {
  const salary = formatSalary(job);

  return (
    <div className="mx-auto max-w-[1320px]">
      <div className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link
          href="/"
          className="font-medium transition hover:text-emerald-700"
        >
          Find Jobs
        </Link>
        <span className="text-slate-300">/</span>
        <span className="font-semibold text-slate-800">Job Details</span>
      </div>

      <section className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs md:flex-row">
        <div className="flex items-start gap-5">
          <div className="grid size-20 shrink-0 place-items-center rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs">
            {job.companyLogo ? (
              <img
                src={job.companyLogo}
                alt={`${job.company} logo`}
                className="max-h-12 max-w-12 object-contain"
              />
            ) : (
              <span className="text-2xl font-bold text-emerald-600">
                {job.company?.charAt(0)}
              </span>
            )}
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              ✦ Career Opportunity
            </span>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {job.title}
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">
                {job.company}
              </span>
              {" · "}
              {job.location}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {job.jobType}
              </span>

              <span className="rounded-md border border-slate-200/70 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
                {job.experience}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
              Offered Salary
            </span>

            <div className="mt-1 text-2xl font-extrabold text-slate-900">
              {salary}
              <span className="ml-1 text-sm font-medium text-slate-400">
                / {job.salaryPeriod}
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50"
          >
            ← All jobs
          </Link>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
          <section className="border-b border-slate-100 pb-6">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              About this role
            </h2>

            <p className="text-sm leading-7 text-slate-600">
              {job.description}
            </p>
          </section>

          <section className="border-b border-slate-100 pb-6">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              What you&apos;ll do
            </h2>

            <DetailList items={job.responsibilities} />
          </section>

          <section className="border-b border-slate-100 pb-6">
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              What we&apos;re looking for
            </h2>

            <DetailList items={job.requirements} />
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold text-slate-900">
              Perks & benefits
            </h2>

            <DetailList items={job.benefits} />
          </section>
        </article>

        <aside className="self-start rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:sticky lg:top-24">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-600">
              JOB OVERVIEW
            </p>

            <h3 className="mt-1 text-base font-bold text-slate-900">
              Job Summary
            </h3>
          </div>

          <div className="mt-5 space-y-4">
            <OverviewItem
              label="Date Posted"
              value={formatDate(job.publishedAt)}
            />

            <OverviewItem label="Job Nature" value={job.employmentType} />

            <OverviewItem label="Work Mode" value={job.jobType} />

            <OverviewItem label="Location" value={job.location} />

            <OverviewItem label="Experience" value={job.experience} />

            <OverviewItem label="Category" value={job.category} />

            <OverviewItem
              label="Offered Salary"
              value={`${salary} / ${job.salaryPeriod}`}
            />

            <OverviewItem
              label="Total Applicants"
              value={`${job.applicants} Applicants`}
            />
          </div>

          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
            <button
              type="button"
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              Apply Now
            </button>

            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Browse all jobs ↗
            </Link>
          </div>

          {job.disclaimer && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs leading-5 text-slate-400">
                {job.disclaimer}
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
