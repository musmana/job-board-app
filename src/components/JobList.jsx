import JobCard from './JobCard'
import './JobList.css'

const JobList = ({ jobs }) => {
  return (
    <div className="job-list">
      <div className="job-list-header">
        <h2>Available Jobs ({jobs.length})</h2>
      </div>
      <div className="jobs-container">
        {jobs.map(job => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
            isRemote={job.isRemote}
          />
        ))}
      </div>
    </div>
  )
}

export default JobList