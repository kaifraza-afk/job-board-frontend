import { useState, useEffect } from "react"

function Dashboard() {
    const [applications, setApplications] = useState([])

    useEffect(() => {
        const fetchApplications = async () => {
            const token = localStorage.getItem("token")
            const response = await fetch("http://localhost:5000/api/apply/my", {
                headers: {
                    "authorization": token
                }
            })
            const data = await response.json()
            setApplications(data)
        }
        fetchApplications()
    }, [])

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">My Applications</h1>
            {applications.length === 0 && <p className="text-gray-500">No applications yet</p>}
            {applications.map((app) => (
                <div key={app._id} className="border rounded-lg p-4 mb-4 shadow">
                    <p className="text-gray-600">Job ID: {app.jobId}</p>
                    <p className="text-green-600 font-medium">Status: {app.status}</p>
                </div>
            ))}
        </div>
    )
}

export default Dashboard