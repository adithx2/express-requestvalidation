const express = require('express')

const registerRouters = express.Router()

const {registerUser} = require('../controller/registerController')
const checkAge = require('../middleware/checkAge')

registerRouters.get('/' , checkAge,registerUser)
registerRouters.post('/', checkAge,registerUser)

module.exports = registerRouters


