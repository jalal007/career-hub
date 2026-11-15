import Link from "next/link";
import JobCard from "./components/jobs/JobCard";
import JobFilters from "./components/jobs/JobFilters";
import SortSelect from "./components/jobs/SortSelect";

import { filterJobs, sortJobs } from "./lib/jobs";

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

function normalizeParam(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export default function HomePage({ searchParams }) {
  const search = searchParams?.search || "";
  const location = searchParams?.location || "";
  const allowedSortOptions = ["newest", "oldest", "salary", "az"];

  const sort = allowedSortOptions.includes(searchParams?.sort)
    ? searchParams.sort
    : "newest";

  const selectedCategories = normalizeParam(searchParams?.category);
  const selectedEmploymentTypes = normalizeParam(searchParams?.employmentType);
  const selectedJobTypes = normalizeParam(searchParams?.jobType);
  const selectedExperiences = normalizeParam(searchParams?.experience);

  const filteredJobs = filterJobs({
    search,
    location,
    category: selectedCategories,
    employmentType: selectedEmploymentTypes,
    jobType: selectedJobTypes,
    experience: selectedExperiences,
  });

  const sortedJobs = sortJobs(filteredJobs, sort);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-7">
      <div className="mx-auto max-w-[1320px]">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              ✦ Verified Opportunities
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Find your dream job here!
          </h1>

          <p className="mt-1.5 text-sm leading-6 text-slate-500">
            Explore our newest curated job opportunities to discover and apply
            for top positions.
          </p>

          <form
            action="/"
            method="GET"
            className="mt-6 flex flex-col gap-3 md:flex-row"
          >
            <div className="grid min-w-0 flex-1 gap-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50 transition focus-within:border-emerald-500 focus-within:bg-white md:grid-cols-2">
              <label className="flex cursor-text items-center gap-3 border-slate-200/80 px-3.5 py-1 md:border-r">
                <span className="text-xl text-slate-400">⌕</span>
                <input
                  type="text"
                  name="search"
                  defaultValue={search}
                  placeholder="Search job title or company name..."
                  aria-label="Job title or company"
                  className="w-full min-w-0 bg-transparent py-2.5 text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                />
              </label>

              <label className="flex cursor-text items-center gap-3 px-3.5 py-1">
                <span className="text-lg text-slate-400">⌖</span>
                <input
                  type="text"
                  name="location"
                  defaultValue={location}
                  placeholder="Location, country or city..."
                  aria-label="Country or city"
                  className="w-full min-w-0 bg-transparent py-2.5 text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                />
              </label>
            </div>

            <input type="hidden" name="sort" value={sort} />

            {selectedCategories.map((value) => (
              <input key={value} type="hidden" name="category" value={value} />
            ))}
            {selectedEmploymentTypes.map((type) => (
              <input
                key={type}
                type="hidden"
                name="employmentType"
                value={type}
              />
            ))}
            {selectedJobTypes.map((value) => (
              <input key={value} type="hidden" name="jobType" value={value} />
            ))}

            {selectedExperiences.map((value) => (
              <input
                key={value}
                type="hidden"
                name="experience"
                value={value}
              />
            ))}

            <button
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              Search
            </button>
          </form>
        </section>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <JobFilters
            selectedCategories={selectedCategories}
            selectedEmploymentTypes={selectedEmploymentTypes}
            selectedJobTypes={selectedJobTypes}
            selectedExperiences={selectedExperiences}
            search={search}
            location={location}
            sort={sort}
          />

          <div>
            <div className="my-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-800">
                Showing{" "}
                <strong className="font-extrabold text-emerald-600">
                  {sortedJobs.length}
                </strong>{" "}
                available jobs
              </h2>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <label htmlFor="sort-order">Sort By:</label>

                <SortSelect
                  sort={sort}
                  search={search}
                  location={location}
                  selectedCategories={selectedCategories}
                  selectedEmploymentTypes={selectedEmploymentTypes}
                  selectedJobTypes={selectedJobTypes}
                  selectedExperiences={selectedExperiences}
                />
              </div>
            </div>
            <section>
              {sortedJobs.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-2">
                  {sortedJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <main className="grid min-h-[70vh] place-items-center bg-[#f7f8fc] px-5 py-6">
                  <div className="w-full max-w-[640px] rounded-3xl border border-slate-100 bg-white px-7 py-7 text-center shadow-sm md:px-14">
                    <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-emerald-50 text-4xl text-emerald-600">
                      ⌕
                    </div>
                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500">
                      PAGE NOT FOUND
                    </p>
                    <div className="text-[100px] font-black leading-none tracking-tight text-emerald-600 md:text-[132px]">
                      404
                    </div>
                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-emerald-950">
                      Looks like this opportunity got away.
                    </h1>
                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500">
                      The page you&apos;re looking for doesn&apos;t exist or the
                      job may have moved. There are plenty of other
                      opportunities to discover.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <a
                        className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white no-underline shadow-sm transition hover:bg-emerald-700"
                        href="/"
                      >
                        Explore all jobs ↗
                      </a>
                      <a
                        className="inline-flex items-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-slate-50"
                        href="/"
                      >
                        View a sample job
                      </a>
                    </div>
                  </div>
                </main>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
