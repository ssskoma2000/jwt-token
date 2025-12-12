
const express = require("express")

const route = express.Router()
const { REGISTER, LOGIN, DELETE_USER } = require("../controllers/auth.controller.js")
const { checkToken } = require("../middlewares/auth.middleware.js")

route.post("/register", REGISTER)

route.post("/login", LOGIN)
route.delete("/delete", checkToken, DELETE_USER)

module.exports = route
