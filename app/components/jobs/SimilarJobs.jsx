import Link from "next/link";
import JobCard from "./JobCard";
import { getSimilarJobs } from "../../lib/jobs";

export default function SimilarJobs({ currentJob }) {
  const similarJobs = getSimilarJobs(currentJob, 3);

  if (similarJobs.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      <div class="my-6 flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-xl font-bold text-slate-900">Most Recent Jobs</h2>
        <Link
          class="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
          href="/"
        >
          See all jobs →
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {similarJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
