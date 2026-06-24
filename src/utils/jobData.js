export const JOBS = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'TechCorp',
    location: 'Hyderabad',
    type: 'Full-time',
    salary: '₹6-10 LPA',
    description: 'We are looking for a skilled Frontend Developer with experience in React. You will build and maintain web applications, work with designers, and ensure great user experiences.',
    requirements: ['React', 'JavaScript', 'CSS', '2+ years experience'],
  },
  {
    id: '2',
    title: 'Backend Developer',
    company: 'DataSoft',
    location: 'Bangalore',
    type: 'Full-time',
    salary: '₹8-12 LPA',
    description: 'Join our backend team to build scalable APIs and services. You will work with Node.js and databases to power our core platform.',
    requirements: ['Node.js', 'Express', 'MongoDB', '2+ years experience'],
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: 'CreativeHub',
    location: 'Remote',
    type: 'Part-time',
    salary: '₹4-6 LPA',
    description: 'Design beautiful and intuitive interfaces for our products. You will create wireframes, prototypes, and final designs.',
    requirements: ['Figma', 'Adobe XD', 'Prototyping', '1+ years experience'],
  },
  {
    id: '4',
    title: 'Data Analyst',
    company: 'InsightX',
    location: 'Mumbai',
    type: 'Full-time',
    salary: '₹5-8 LPA',
    description: 'Analyze data to drive business decisions. You will work with large datasets, create dashboards, and present insights to stakeholders.',
    requirements: ['Python', 'SQL', 'Excel', 'Power BI'],
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudBase',
    location: 'Pune',
    type: 'Full-time',
    salary: '₹10-15 LPA',
    description: 'Manage CI/CD pipelines and cloud infrastructure. You will ensure smooth deployments and system reliability.',
    requirements: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
  },
]

export const fetchJobs = () =>
  new Promise((resolve) => setTimeout(() => resolve(JOBS), 1000))

export const fetchJobById = (id) =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      const job = JOBS.find(j => j.id === id)
      if (job) resolve(job)
      else reject(new Error('Job not found'))
    }, 800)
  )

export const submitApplication = (data) =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      if (Math.random() < 0.1) reject(new Error('Submission failed. Try again.'))
      else resolve({ id: `APP-${Date.now()}` })
    }, 1500)
  )