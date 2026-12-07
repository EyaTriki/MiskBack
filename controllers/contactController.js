const ContactRequest = require('../models/ContactRequest')
const sendInquiryEmail = require('../utils/sendInquiryEmail')
const { requiredString, optionalString, requiredEmail, requiredList } = require('../utils/validate')

async function createContact(req, res) {
  try {
    const contact = {
      name: requiredString(req.body.name, 'Name', 120),
      email: requiredEmail(req.body.email),
      phone: requiredString(req.body.phone, 'Phone', 40),
      interests: requiredList(req.body.interests, 'Interests', 12, 80),
      industry: requiredString(req.body.industry, 'Industry', 80),
      location: requiredString(req.body.location, 'Location', 80),
      targetMarket: requiredString(req.body.targetMarket, 'Target market', 80),
      website: optionalString(req.body.website, 'Website', 300),
      budget: requiredString(req.body.budget, 'Budget', 80),
      message: optionalString(req.body.message, 'Message', 4000),
    }

    const saved = await ContactRequest.create(contact)
    try {
      await sendInquiryEmail({
        replyTo: contact.email,
        customerName: contact.name,
        kind: 'contact',
        subject: `New contact from ${contact.name}`,
        rows: [
          ['Name', contact.name],
          ['Email', contact.email],
          ['Phone', contact.phone],
          ['Interests', contact.interests.join(', ')],
          ['Industry', contact.industry],
          ['Location', contact.location],
          ['Target market', contact.targetMarket],
          ['Website', contact.website],
          ['Budget', contact.budget],
          ['Message', contact.message],
        ],
      })
    } catch (mailError) {
      await ContactRequest.findByIdAndDelete(saved._id)
      throw mailError
    }

    res.status(201).json({ message: 'Contact request submitted' })
  } catch (error) {
    console.error(error)
    const status = error.status || 500
    res.status(status).json({
      message: status === 500 ? 'Failed to submit contact request' : error.message,
    })
  }
}

module.exports = { createContact }
