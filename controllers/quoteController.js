const QuoteRequest = require('../models/QuoteRequest')
const sendInquiryEmail = require('../utils/sendInquiryEmail')
const { requiredString, optionalString, requiredEmail } = require('../utils/validate')

async function createQuote(req, res) {
  try {
    const quote = {
      name: requiredString(req.body.name, 'Name', 120),
      company: optionalString(req.body.company, 'Company', 160),
      email: requiredEmail(req.body.email),
      phone: optionalString(req.body.phone, 'Phone', 40),
      service: requiredString(req.body.service, 'Service', 80),
      budget: optionalString(req.body.budget, 'Budget', 80),
      timeline: optionalString(req.body.timeline, 'Timeline', 160),
      brief: requiredString(req.body.brief, 'Project brief', 4000),
    }

    const saved = await QuoteRequest.create(quote)
    try {
      await sendInquiryEmail({
        replyTo: quote.email,
        customerName: quote.name,
        kind: 'quote',
        subject: `New quote request from ${quote.name}`,
        rows: [
          ['Name', quote.name],
          ['Company', quote.company],
          ['Email', quote.email],
          ['Phone', quote.phone],
          ['Service', quote.service],
          ['Budget', quote.budget],
          ['Timeline', quote.timeline],
          ['Brief', quote.brief],
        ],
      })
    } catch (mailError) {
      await QuoteRequest.findByIdAndDelete(saved._id)
      throw mailError
    }

    res.status(201).json({ message: 'Quote request submitted' })
  } catch (error) {
    console.error(error)
    const status = error.status || 500
    res.status(status).json({
      message: status === 500 ? 'Failed to submit quote request' : error.message,
    })
  }
}

module.exports = { createQuote }
