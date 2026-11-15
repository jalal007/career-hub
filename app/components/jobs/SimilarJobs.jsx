import JobCard from "./JobCard";
import { getSimilarJobs } from "../../lib/jobs";

export default function SimilarJobs({ currentJob }) {
  const similarJobs = getSimilarJobs(currentJob, 3);

  if (similarJobs.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Similar Jobs</h2>

          <p className="mt-1 text-sm text-slate-500">
            Explore more opportunities in {currentJob.category}.
          </p>
        </div>

        <span className="text-sm font-medium text-slate-500">
          {similarJobs.length} jobs
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {similarJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
