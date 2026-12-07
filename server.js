require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectToDatabase = require('./config/db')
const contactRoutes = require('./routes/contactRoutes')
const quoteRoutes = require('./routes/quoteRoutes')

const app = express()
const port = Number(process.env.PORT) || 5000
const clientUrl = process.env.CLIENT_URL

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is required')
  process.exit(1)
}

if (!clientUrl) {
  console.error('CLIENT_URL is required')
  process.exit(1)
}

app.disable('x-powered-by')
app.use(cors({ origin: clientUrl }))
app.use(express.json({ limit: '100kb' }))

app.use('/api', contactRoutes)
app.use('/api', quoteRoutes)

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Misk API listening on ${port}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })
