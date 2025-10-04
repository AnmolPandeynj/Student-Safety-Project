import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase'
import CloudinaryUploadButton from '../components/CloudinaryUploadButton'
import GeminiChat from '../components/GeminiChat'
import AnonChat from '../components/AnonChat'

export default function StudentDashboard() {
  const [type, setType] = useState('cyberbullying')
  const [details, setDetails] = useState('')
  const [evidence, setEvidence] = useState(null)
  const [statusMsg, setStatusMsg] = useState('')

  async function submitComplaint() {
    setStatusMsg('')
    try {
      const payload = {
        type,
        details,
        evidenceUrl: evidence?.secure_url || null,
        createdAt: serverTimestamp(),
        status: 'new',
      }
      await addDoc(collection(db, 'complaints'), payload)
      setDetails('')
      setEvidence(null)
      setStatusMsg('Submitted!')
    } catch (e) {
      setStatusMsg(e.message)
    }
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="text-gray-600 mt-2">File a complaint with optional evidence.</p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="border rounded p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium">Type</label>
            <select
              className="mt-1 border rounded px-3 py-2"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="cyberbullying">Cyberbullying</option>
              <option value="fraud">Online Fraud</option>
              <option value="theft">Data Theft</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Details</label>
            <textarea
              className="mt-1 w-full border rounded px-3 py-2"
              rows={4}
              placeholder="Describe what happened (no private info)"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <CloudinaryUploadButton onUploaded={setEvidence} />
            {evidence?.secure_url && (
              <a className="text-blue-600" href={evidence.secure_url} target="_blank">View evidence</a>
            )}
          </div>

          <button
            className="px-4 py-2 rounded bg-blue-600 text-white"
            onClick={submitComplaint}
          >
            Submit
          </button>
          {statusMsg && <p className="text-sm mt-2">{statusMsg}</p>}
          </div>

          <div className="space-y-6">
            <GeminiChat />
            <AnonChat />
          </div>
        </div>
      </div>
    </div>
  )
}
