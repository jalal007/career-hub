"use client";

export default function SortSelect({
  sort = "newest",
  search = "",
  location = "",
  selectedCategories = [],
  selectedEmploymentTypes = [],
  selectedJobTypes = [],
  selectedExperiences = [],
}) {
  return (
    <form action="/" method="GET">
      <input type="hidden" name="search" value={search} />
      <input type="hidden" name="location" value={location} />

      {selectedCategories.map((value) => (
        <input key={value} type="hidden" name="category" value={value} />
      ))}

      {selectedEmploymentTypes.map((value) => (
        <input key={value} type="hidden" name="employmentType" value={value} />
      ))}

      {selectedJobTypes.map((value) => (
        <input key={value} type="hidden" name="jobType" value={value} />
      ))}

      {selectedExperiences.map((value) => (
        <input key={value} type="hidden" name="experience" value={value} />
      ))}

      <select
        id="sort-order"
        name="sort"
        defaultValue={sort}
        onChange={(event) => event.currentTarget.form.requestSubmit()}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="salary">Top Salary</option>
        <option value="az">A-Z</option>
      </select>
    </form>
  );
}
