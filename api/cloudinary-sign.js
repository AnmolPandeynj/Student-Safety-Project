import crypto from 'crypto'

export default function handler(req, res) {
  const timestamp = Math.round(new Date().getTime() / 1000)
  const signature = crypto
    .createHash('sha1')
    .update(`timestamp=${timestamp}${process.env.CLOUDINARY_SECRET}`)
    .digest('hex')

  res.status(200).json({
    timestamp,
    signature,
    api_key: process.env.CLOUDINARY_API_KEY,
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  })
}
