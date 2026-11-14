import Link from "next/link";

const filterGroups = [
  {
    title: "Category",
    name: "category",
    options: ["Engineering", "Design", "Marketing", "Data", "Business"],
  },
  {
    title: "Job Type",
    name: "jobType",
    options: ["Remote", "Hybrid", "On-site"],
  },
  {
    title: "Experience",
    name: "experience",
    options: ["Entry Level", "Mid Level", "Senior"],
  },
];

export default function JobFilters({
  selectedCategories = [],
  selectedJobTypes = [],
  selectedExperiences = [],
  search = "",
  location = "",
  sort = "newest",
}) {
  const selectedValues = {
    category: selectedCategories,
    jobType: selectedJobTypes,
    experience: selectedExperiences,
  };

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">Filters</h2>

        <Link
          href="/"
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
          <fieldset
            key={group.name}
            className="border-t border-slate-100 py-4 first:border-t-0 first:pt-0"
          >
            <legend className="mb-3 text-sm font-bold text-slate-800">
              {group.title}
            </legend>

            <div className="space-y-3">
              {group.options.map((option) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600"
                >
                  <input
                    type="checkbox"
                    name={group.name}
                    value={option}
                    defaultChecked={selectedValues[group.name].includes(option)}
                    className="size-4 cursor-pointer rounded border-slate-300 accent-emerald-600"
                  />

                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Apply Filters
        </button>
      </form>
    </aside>
  );
}
