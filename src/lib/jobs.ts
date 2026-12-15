/** Helpers shared by the Home and Careers pages so both list vacancies the same way. */

/** Posted date as a number; jobs without a date count as oldest (and keep their admin order). */
export const postedTime = (job: { postedDate?: string }) => Date.parse(job.postedDate ?? '') || 0;

/** Newest first. */
export const latestJobs = <T extends { postedDate?: string }>(jobs: T[]) => [...jobs].sort((a, b) => postedTime(b) - postedTime(a));
