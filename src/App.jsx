import { useState } from 'react'
import JobList from './components/JobList'
import './App.css'

function App() {
  // Sample job data
  const [jobs] = useState([
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      isRemote: true,
      salary: 145000
    },
    {
      id: 2,
      title: "Backend Engineer",
      company: "DataSystems LLC",
      location: "New York, NY",
      isRemote: false,
      salary: 125000
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "StartUpXYZ",
      location: "Austin, TX",
      isRemote: true,
      salary: 95000
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "CloudTech Solutions",
      location: "Remote",
      isRemote: true,
      salary: 135000
    },
    {
      id: 5,
      title: "Junior Web Developer",
      company: "Local Business Co.",
      location: "Chicago, IL",
      isRemote: false,
      salary: 65000
    },
    {
      id: 6,
      title: "Machine Learning Engineer",
      company: "AI Innovations",
      location: "Boston, MA",
      isRemote: true,
      salary: 165000
    }
  ])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Job Board</h1>
        <p>Find your dream job from top companies</p>
      </header>
      <main className="app-main">
        <JobList jobs={jobs} />
      </main>
    </div>
  )
}

export default App