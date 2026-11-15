"use client";

import Link from "next/link";

const filterGroups = [
  {
    title: "Job Type",
    name: "employmentType",
    options: [
      "Full-Time",
      "Part-Time",
      "Contractual",
      "Freelance",
      "Internship",
    ],
  },
  {
    title: "Work Location",
    name: "jobType",
    options: ["On-site", "Remote", "Hybrid"],
  },
  {
    title: "Experience",
    name: "experience",
    options: ["Entry Level", "Mid Level", "Senior"],
  },
  {
    title: "Category",
    name: "category",
    options: [
      "Engineering",
      "Design",
      "Marketing",
      "Data",
      "Business",
      "Content",
    ],
  },
];

export default function JobFilters({
  selectedCategories = [],
  selectedEmploymentTypes = [],
  selectedJobTypes = [],
  selectedExperiences = [],
  search = "",
  location = "",
  sort = "newest",
}) {
  const selectedValues = {
    category: selectedCategories,
    employmentType: selectedEmploymentTypes,
    jobType: selectedJobTypes,
    experience: selectedExperiences,
  };

  return (
    <aside className="self-start lg:sticky lg:top-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs max-h-[calc(100vh-7rem)] overflow-y-auto">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
          Filters
        </h2>

        <Link
          href="/"
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
        >
          Reset All
        </Link>
      </div>

      <form action="/" method="GET">
        <input type="hidden" name="search" value={search} />
        <input type="hidden" name="location" value={location} />
        <input type="hidden" name="sort" value={sort} />

        {filterGroups.map((group) => (
          <section
            key={group.name}
            className="border-b border-slate-100 py-4.5 last:border-0"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
              {group.title}
            </h3>

            <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-3">
              {group.options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer select-none items-center gap-2.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  <input
                    type="checkbox"
                    name={group.name}
                    value={option}
                    checked={selectedValues[group.name].includes(option)}
                    onChange={(event) =>
                      event.currentTarget.form.requestSubmit()
                    }
                    className="size-4 cursor-pointer rounded accent-emerald-600"
                  />

                  <span>{option}</span>
                </label>
              ))}
            </div>
          </section>
        ))}
      </form>
    </aside>
  );
}
