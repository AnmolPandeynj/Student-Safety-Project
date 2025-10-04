import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { emailPasswordSignIn } from '../hooks/useAuth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-semibold mb-6">Sign in</h1>
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full bg-blue-600 text-white rounded py-2"
            onClick={async () => {
              setError('')
              try {
                await emailPasswordSignIn(email, password)
                navigate('/student')
              } catch (e) {
                setError(e?.message || 'Sign in failed')
              }
            }}
          >
            Sign in
          </button>
          {error && <p className="text-red-600 text-sm">{error}</p>}
        </div>
        <div className="mt-6 text-sm text-gray-600">
          <p>Quick links:</p>
          <div className="flex gap-4 mt-2">
            <Link className="text-blue-600" to="/student">Student</Link>
            <Link className="text-blue-600" to="/faculty">Faculty</Link>
            <Link className="text-blue-600" to="/parent">Parent</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
