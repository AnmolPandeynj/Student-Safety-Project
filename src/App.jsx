import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold">Student Cyber Safety</h1>
        <p className="text-gray-600 mt-3">
          Report incidents, learn safe practices, and get AI assistance.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <Link className="px-4 py-2 rounded bg-blue-600 text-white" to="/login">Login</Link>
          <Link className="px-4 py-2 rounded border" to="/student">Student</Link>
          <Link className="px-4 py-2 rounded border" to="/faculty">Faculty</Link>
          <Link className="px-4 py-2 rounded border" to="/parent">Parent</Link>
        </div>
      </div>
    </div>
  )
}
