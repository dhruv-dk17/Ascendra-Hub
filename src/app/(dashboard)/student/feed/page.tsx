import { fetchJobs } from '@/app/actions/jobActions'
import FeedView from './FeedView'

export const dynamic = 'force-dynamic' // Ensure we fetch real-time jobs

export default async function StudentFeedPage() {
  const jobs = await fetchJobs()
  
  return <FeedView initialJobs={jobs} />
}
