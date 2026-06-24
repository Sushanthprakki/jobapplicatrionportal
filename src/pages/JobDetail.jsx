import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchJobById } from '../utils/jobData'
import './JobDetail.css'

function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchJobById(id)
      .then(data => { setJob(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [id])

  if (loading) return <p className="loading">Loading job details...</p>
  if (error) return <p className="error-text">{error}</p>

  return (
    <div className="job-detail">
      <button className="btn-back" onClick={() => navigate('/')}>← Back</button>
      <h2>{job.title}</h2>
      <p className="detail-meta">{job.company} — {job.location}</p>
      <p className="detail-salary">{job.salary}</p>
      <span className="job-type">{job.type}</span>

      <h3>About the Role</h3>
      <p className="detail-desc">{job.description}</p>

      <h3>Requirements</h3>
      <ul className="req-list">
        {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
      </ul>

      <button className="btn-primary" onClick={() => navigate(`/job/${job.id}/apply`)}>
        Apply Now
      </button>
    </div>
  )
}

export default JobDetail