import { useState } from "react"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async () => {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    })
    const data = await response.json()
    localStorage.setItem("token", data.token)
    console.log(data)
  }

  return (
  <div className="max-w-md mx-auto mt-20 p-8 border rounded-lg shadow">
    <h1 className="text-2xl font-bold mb-6">Login</h1>
    <input 
      placeholder="Email" 
      onChange={(e) => setEmail(e.target.value)}
      className="w-full border p-2 rounded mb-4"
    />
    <input 
      type="password" 
      placeholder="Password" 
      onChange={(e) => setPassword(e.target.value)}
      className="w-full border p-2 rounded mb-4"
    />
    <button 
      onClick={handleSubmit}
      className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
    >
      Login
    </button>
  </div>
)
}

export default Login