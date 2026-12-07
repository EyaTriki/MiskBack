const express = require('express')
const { createQuote } = require('../controllers/quoteController')
const { formLimiter } = require('../middlewares/rateLimiter')

const router = express.Router()

router.post('/quote', formLimiter, createQuote)

module.exports = router
