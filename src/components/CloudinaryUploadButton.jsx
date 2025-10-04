import { useState } from 'react'

export default function CloudinaryUploadButton({ onUploaded }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function getSignature() {
    const res = await fetch('/api/cloudinary-sign', { method: 'POST' })
    return res.json()
  }

  async function handleFile(file) {
    setError('')
    setUploading(true)
    try {
      const { timestamp, signature, api_key, cloud_name } = await getSignature()
      const form = new FormData()
      form.append('file', file)
      form.append('api_key', api_key)
      form.append('timestamp', timestamp)
      form.append('signature', signature)

      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/auto/upload`, {
        method: 'POST',
        body: form,
      })
      const data = await res.json()
      if (data.secure_url) onUploaded(data)
      else throw new Error('Upload failed')
    } catch (e) {
      setError(e.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 border rounded">
        <input
          type="file"
          className="hidden"
          accept="image/*,video/*"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
        {uploading ? 'Uploading…' : 'Upload evidence'}
      </label>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
    </div>
  )
}
