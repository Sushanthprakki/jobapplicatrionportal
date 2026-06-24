import { Routes, Route, Navigate } from 'react-router-dom'
import JobList from './pages/JobList'
import JobDetail from './pages/JobDetail'
import ApplyForm from './pages/ApplyForm'
import ApplicationSuccess from './pages/ApplicationSuccess'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Job Board</h1>
      </header> 
      <main className="app-main">
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/job/:id/apply" element={<ApplyForm />} />
          <Route path="/success" element={<ApplicationSuccess />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App