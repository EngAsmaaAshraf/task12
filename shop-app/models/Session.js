const mongoose = require("mongoose")

const sessionSchema = new mongoose.Schema({
  username: String,
  token: String
})

module.exports = mongoose.model("Session", sessionSchema)