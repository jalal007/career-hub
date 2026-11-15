import Link from "next/link";

const filterGroups = [
  {
    title: "Category",
    name: "category",
    options: ["Engineering", "Design", "Marketing", "Data", "Business"],
  },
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
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">Filters</h2>

        <Link
          href="/"
          scroll={false}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
        >
          Clear all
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
                    defaultChecked={selectedValues[group.name].includes(option)}
                    className="size-4 cursor-pointer rounded accent-emerald-600"
                  />

                  <span>{option}</span>
                </label>
              ))}
            </div>
          </section>
        ))}

        <button
          type="submit"
          className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Apply Filters
        </button>
      </form>
    </aside>
  );
}
