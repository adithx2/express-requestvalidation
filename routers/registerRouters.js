const express = require('express')

const registerRouters = express.Router()

const { registerUser, showUser } = require('../controller/registerController')
const checkAge = require('../middleware/checkAge')

registerRouters.get('/', showUser)
registerRouters.post('/', checkAge, registerUser)

module.exports = registerRouters


