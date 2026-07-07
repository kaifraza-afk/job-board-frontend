import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function JobDetail() {
    const { id } = useParams();
    const [job, setJob] = useState(null);

    const handleApply = async () => {
        const token = localStorage.getItem("token")
        const response = await fetch("http://localhost:5000/api/apply", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "authorization": token
            },
            body: JSON.stringify({ jobId: id })
        })
        const data = await response.json()
        console.log(data)
    }

    useEffect(() => {
        const fetchJob = async () => {
            const response = await fetch(`http://localhost:5000/api/jobs/${id}`);
            const data = await response.json();
            setJob(data);
        };
        fetchJob();
    }, [id]);

    return (
        <div className="max-w-3xl mx-auto p-8 mt-10 border rounded-lg shadow">
            {job && (
                <>
                    <h1 className="text-3xl font-bold mb-4">{job.title}</h1>
                    <p className="text-gray-600 mb-2">Company: {job.company}</p>
                    <p className="text-gray-600 mb-2">Location: {job.location}</p>
                    <p className="text-green-600 font-medium mb-4">Salary: ₹{job.salary}</p>
                    <p className="text-gray-700 mb-6">{job.description}</p>
                    <button
                        onClick={handleApply}
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                    >
                        Apply Now
                    </button>
                </>
            )}
        </div>
    )
}

export default JobDetail;