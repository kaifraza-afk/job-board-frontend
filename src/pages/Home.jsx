import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
function Home() {  // ← ye add karo
    const [jobs, setJobs] = useState([])

    useEffect(() => {
        const fetchJobs = async () => {
            const response = await fetch("http://localhost:5000/api/jobs")
            const data = await response.json()
            setJobs(data)
        }
        fetchJobs()
    }, [])

    return (
  <div className="max-w-4xl mx-auto p-6">
    <h1 className="text-3xl font-bold mb-6">All Jobs</h1>
    {jobs.map((job) => (
      <div key={job._id} className="border rounded-lg p-4 mb-4 shadow hover:shadow-md">
        <Link to={`/job/${job._id}`}>
          <h2 className="text-xl font-semibold text-blue-600">{job.title}</h2>
        </Link>
        <p className="text-gray-600">Company: {job.company}</p>
        <p className="text-gray-600">Location: {job.location}</p>
        <p className="text-green-600 font-medium">Salary: ₹{job.salary}</p>
      </div>
    ))}
  </div>
)
}

export default Home