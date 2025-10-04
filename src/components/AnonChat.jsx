import { useEffect, useState } from 'react'
import { addDoc, collection, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase'

export default function AnonChat({ roomId = 'general' }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const q = query(collection(db, 'rooms', roomId, 'messages'), orderBy('createdAt'))
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [roomId])

  async function send() {
    if (!input.trim()) return
    await addDoc(collection(db, 'rooms', roomId, 'messages'), {
      text: input.trim(),
      createdAt: serverTimestamp(),
      from: 'anon',
    })
    setInput('')
  }

  return (
    <div className="border rounded p-4">
      <h2 className="font-semibold mb-2">Anonymous Chat</h2>
      <div className="h-48 overflow-y-auto bg-gray-50 p-3 rounded space-y-2">
        {messages.map((m) => (
          <div key={m.id} className="text-left">
            <span className="inline-block bg-white border px-3 py-2 rounded">{m.text}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Type a message…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={send}>Send</button>
      </div>
    </div>
  )
}
