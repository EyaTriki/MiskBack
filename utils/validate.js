const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function httpError(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

function requiredString(value, label, max) {
  if (typeof value !== 'string') throw httpError(`${label} is required`, 400)
  const trimmed = value.trim()
  if (!trimmed) throw httpError(`${label} is required`, 400)
  if (trimmed.length > max) throw httpError(`${label} is too long`, 400)
  return trimmed
}

function optionalString(value, label, max) {
  if (value == null || value === '') return ''
  return requiredString(value, label, max)
}

function requiredEmail(value) {
  const email = requiredString(value, 'Email', 200)
  if (!EMAIL_PATTERN.test(email)) throw httpError('Email is invalid', 400)
  return email
}

function requiredList(value, label, maxItems, maxItemLength) {
  if (!Array.isArray(value) || value.length === 0) {
    throw httpError(`${label} is required`, 400)
  }
  if (value.length > maxItems) throw httpError(`${label} is too long`, 400)
  return value.map((item) => requiredString(item, label, maxItemLength))
}

module.exports = { requiredString, optionalString, requiredEmail, requiredList }
