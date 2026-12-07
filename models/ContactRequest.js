const mongoose = require('mongoose')

const contactRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    interests: { type: [String], required: true },
    industry: { type: String, required: true },
    location: { type: String, required: true },
    targetMarket: { type: String, required: true },
    website: { type: String, default: '' },
    budget: { type: String, required: true },
    message: { type: String, default: '' },
  },
  { timestamps: true },
)

module.exports = mongoose.model('ContactRequest', contactRequestSchema)
