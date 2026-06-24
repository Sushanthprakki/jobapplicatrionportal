import { useNavigate } from 'react-router-dom'
import './ApplicationSuccess.css'

function ApplicationSuccess() {
  const navigate = useNavigate()

  return (
    <div className="success-box">
      <p className="success-icon">✓</p>
      <h2>Application Submitted!</h2>
      <p>We've received your application. We'll get back to you soon.</p>
      <button className="btn-primary" onClick={() => navigate('/')}>Browse More Jobs</button>
    </div>
  )
}

export default ApplicationSuccess