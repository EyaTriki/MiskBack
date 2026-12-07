const mongoose = require('mongoose')

function connectToDatabase() {
  return mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  })
}

module.exports = connectToDatabase
