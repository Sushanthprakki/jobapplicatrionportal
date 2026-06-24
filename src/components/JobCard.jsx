import { useNavigate } from 'react-router-dom'
import './JobCard.css'

function JobCard({ job }) {
  const navigate = useNavigate()

  return (
    <div className="job-card">
      <div className="job-card-top">
        <h3>{job.title}</h3>
        <span className="job-type">{job.type}</span>
      </div>
      <p className="job-company">{job.company} — {job.location}</p>
      <p className="job-salary">{job.salary}</p>
      <button className="btn-primary" onClick={() => navigate(`/job/${job.id}`)}>
        View Details
      </button>
    </div>
  )
}

export default JobCard