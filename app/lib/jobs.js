import jobs from "@/data/jobs.json";

export function getAllJobs() {
  return jobs;
}

export function generateJobSlug(job) {
  const titleSlug = job.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${titleSlug}-${job.id}`;
}

export function getJobBySlug(slug) {
  return jobs.find((job) => generateJobSlug(job) === slug);
}

function normalizeValues(value) {
  if (!value) return [];

  return Array.isArray(value) ? value : [value];
}

export function filterJobs({
  category = [],
  employmentType = [],
  jobType = [],
  experience = [],
  search = "",
  location = "",
} = {}) {
  const selectedCategories = normalizeValues(category);
  const selectedEmploymentTypes = normalizeValues(employmentType);
  const selectedJobTypes = normalizeValues(jobType);
  const selectedExperiences = normalizeValues(experience);

  const searchTerm = String(search || "")
    .trim()
    .toLowerCase();

  const locationTerm = String(location || "")
    .trim()
    .toLowerCase();

  return jobs.filter((job) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(job.category);

    const matchesEmploymentType =
      selectedEmploymentTypes.length === 0 ||
      selectedEmploymentTypes.includes(job.employmentType);

    const matchesJobType =
      selectedJobTypes.length === 0 || selectedJobTypes.includes(job.jobType);

    const matchesExperience =
      selectedExperiences.length === 0 ||
      selectedExperiences.includes(job.experience);

    const matchesSearch =
      !searchTerm ||
      job.title.toLowerCase().includes(searchTerm) ||
      job.company.toLowerCase().includes(searchTerm);

    const matchesLocation =
      !locationTerm || job.location.toLowerCase().includes(locationTerm);

    return (
      matchesCategory &&
      matchesEmploymentType &&
      matchesJobType &&
      matchesExperience &&
      matchesSearch &&
      matchesLocation
    );
  });
}

export function sortJobs(jobList, sort = "newest") {
  const sortedJobs = [...jobList];

  switch (sort) {
    case "oldest":
      return sortedJobs.sort(
        (a, b) => new Date(a.publishedAt) - new Date(b.publishedAt),
      );

    case "salary":
      return sortedJobs.sort(
        (a, b) => Number(b.salaryMax) - Number(a.salaryMax),
      );

    case "az":
      return sortedJobs.sort((a, b) => a.title.localeCompare(b.title));

    case "newest":
    default:
      return sortedJobs.sort(
        (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
      );
  }
}

export function getSimilarJobs(currentJob, limit = 3) {
  if (!currentJob) return [];

  return jobs
    .filter(
      (job) => job.category === currentJob.category && job.id !== currentJob.id,
    )
    .slice(0, limit);
}
