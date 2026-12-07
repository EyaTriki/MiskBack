const mongoose = require('mongoose')

const quoteRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    company: { type: String, default: '' },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    service: { type: String, required: true },
    budget: { type: String, default: '' },
    timeline: { type: String, default: '' },
    brief: { type: String, required: true },
  },
  { timestamps: true },
)

module.exports = mongoose.model('QuoteRequest', quoteRequestSchema)
