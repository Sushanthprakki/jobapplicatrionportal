import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { submitApplication } from '../utils/jobData'
import useFormValidation from '../hooks/useFormValidation'
import FormField from '../components/FormField'
import './ApplyForm.css'

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Name is required.'
  if (!v.email.trim()) e.email = 'Email is required.'
  else if (!/\S+@\S+\.\S+/.test(v.email)) e.email = 'Enter a valid email.'
  if (!v.phone.trim()) e.phone = 'Phone is required.'
  else if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a valid 10-digit number.'
  if (!v.experience.trim()) e.experience = 'Please enter your experience.'
  return e
}

function ApplyForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const { values, errors, handleChange, handleValidate } = useFormValidation(
    { name: '', email: '', phone: '', experience: '', coverLetter: '' },
    validate
  )

  const handleSubmit = async () => {
    if (!handleValidate()) return
    setStatus('loading')
    try {
      await submitApplication({ ...values, jobId: id })
      navigate('/success')
    } catch (err) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  return (
    <div>
      <button className="btn-back" onClick={() => navigate(`/job/${id}`)}>← Back to Job</button>
      <h2>Apply for this Job</h2>
      <p className="sub">Fill in your details below.</p>

      <FormField label="Full Name" name="name" value={values.name} onChange={handleChange} error={errors.name} required placeholder="John Doe" />
      <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} error={errors.email} required placeholder="john@example.com" />
      <FormField label="Phone" name="phone" type="tel" value={values.phone} onChange={handleChange} error={errors.phone} required placeholder="9876543210" />
      <FormField label="Years of Experience" name="experience" value={values.experience} onChange={handleChange} error={errors.experience} required placeholder="e.g. 2 years" />

      <div className="cover-field">
        <label htmlFor="coverLetter">Cover Letter (optional)</label>
        <textarea
          id="coverLetter"
          name="coverLetter"
          value={values.coverLetter}
          onChange={handleChange}
          rows={4}
          placeholder="Tell us why you're a good fit..."
        />
      </div>

      {status === 'error' && <p className="error-text">{errorMsg}</p>}

      <div className="nav-row">
        <button className="btn-secondary" onClick={() => navigate(`/job/${id}`)}>Cancel</button>
        <button className="btn-primary" onClick={handleSubmit} disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting...' : 'Submit Application'}
        </button>
      </div>
    </div>
  )
}

export default ApplyForm