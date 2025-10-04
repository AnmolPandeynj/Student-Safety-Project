export default async function handler(req, res) {
  try {
    const { text, imageBase64 } = req.body || {}

    const body = imageBase64
      ? {
          contents: [
            {
              role: 'user',
              parts: [
                { text: text || 'Analyze this for cyber safety risk' },
                { inline_data: { mime_type: 'image/png', data: imageBase64 } },
              ],
            },
          ],
        }
      : {
          contents: [{ role: 'user', parts: [{ text }] }],
        }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    )

    const data = await response.json()
    res.status(200).json(data)
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}
