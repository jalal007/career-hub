import { notFound } from "next/navigation";

import JobDetails from "../../components/jobs/JobDetails";
import { getJobBySlug } from "../../lib/jobs";
import SimilarJobs from "../../components/jobs/SimilarJobs";

export default function JobDetailsPage({ params }) {
  const job = getJobBySlug(params.slug);

  if (!job) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1320px] px-5 py-9 lg:px-10">
      <JobDetails job={job} />
      <SimilarJobs currentJob={job} />
    </main>
  );
}
