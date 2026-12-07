const express = require('express')
const { createContact } = require('../controllers/contactController')
const { formLimiter } = require('../middlewares/rateLimiter')

const router = express.Router()

router.post('/contact', formLimiter, createContact)

module.exports = router
