import { notFound } from "next/navigation";

import JobDetails from "../../components/jobs/JobDetails";
import { getJobBySlug } from "../../lib/jobs";
import SimilarJobs from "../../components/jobs/SimilarJobs";

export default function JobDetailsPage({ params }) {
  const job = getJobBySlug(params.slug);

  // Show the Not Found page if the job does not exist.
  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-9 md:px-7 lg:px-10">
      <JobDetails job={job} />
      <SimilarJobs currentJob={job} />
    </main>
  );
}
