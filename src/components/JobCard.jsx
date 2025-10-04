import './JobCard.css'

const JobCard = ({ title, company, location, salary, isRemote }) => {
  // Conditional styling for remote jobs
  const cardStyle = {
    border: isRemote ? '3px solid #10b981' : '1px solid #e5e7eb'
  }

  // Salary badge logic
  const getSalaryBadge = () => {
    if (salary > 100000) {
      return <span className="badge high-paying">High Paying Job</span>
    } else {
      return <span className="badge standard">Standard Salary</span>
    }
  }

  return (
    <div className="job-card" style={cardStyle}>
      <div className="job-header">
        <h2>{title}</h2>
        {isRemote && <span className="badge remote">Remote Job</span>}
      </div>
      
      <p className="company">
        <strong>Company:</strong> {company}
      </p>
      
      <p className="location">
        <strong>Location:</strong> {location}
      </p>
      
      <div className="job-details">
        <p className="salary">
          <strong>Salary:</strong> ${salary.toLocaleString()}
        </p>
        {getSalaryBadge()}
      </div>
      
      <button className="apply-button">
        Apply Now
      </button>
    </div>
  )
}

export default JobCard