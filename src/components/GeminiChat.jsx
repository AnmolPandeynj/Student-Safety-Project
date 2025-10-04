import { useState } from 'react'

export default function GeminiChat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)

  async function sendMessage(text) {
    setBusy(true)
    setMessages((m) => [...m, { role: 'user', text }])
    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const data = await res.json()
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response'
      setMessages((m) => [...m, { role: 'model', text: aiText }])
    } catch (e) {
      setMessages((m) => [...m, { role: 'model', text: `Error: ${e.message}` }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="border rounded p-4">
      <h2 className="font-semibold mb-2">AI Assistant</h2>
      <div className="h-56 overflow-y-auto bg-gray-50 p-3 rounded space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <span className={m.role === 'user' ? 'inline-block bg-blue-600 text-white px-3 py-2 rounded' : 'inline-block bg-white border px-3 py-2 rounded'}>
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Ask about cyber safety…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          disabled={!input || busy}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
          onClick={() => {
            const text = input
            setInput('')
            sendMessage(text)
          }}
        >
          Send
        </button>
      </div>
    </div>
  )
}
