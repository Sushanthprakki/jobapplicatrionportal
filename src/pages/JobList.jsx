import { useEffect, useState } from 'react'
import { fetchJobs } from '../utils/jobData'
import JobCard from '../components/JobCard'
import './JobList.css'

function JobList() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchJobs().then(data => {
      setJobs(data)
      setLoading(false)
    })
  }, [])

  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase()) ||
    j.location.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p className="loading">Loading jobs...</p>

  return (
    <div>
      <h2>Available Jobs</h2>
      <input
        className="search-input"
        type="text"
        placeholder="Search by title, company or location..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {filtered.length === 0 ? (
        <p className="no-results">No jobs found.</p>
      ) : (
        filtered.map(job => <JobCard key={job.id} job={job} />)
      )}
    </div>
  )
}

export default JobList