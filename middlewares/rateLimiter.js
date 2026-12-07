const rateLimit = require('express-rate-limit')

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many submissions. Try again later.' },
})

module.exports = { formLimiter }
