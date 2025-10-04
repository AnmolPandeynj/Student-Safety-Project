export default async function handler(req, res) {
  try {
    const { to, subject, message } = req.body || {}
    // In hackathon mode, just echo back; integrate with email provider later
    res.status(200).json({ ok: true, to, subject, message })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}
