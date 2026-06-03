const express = require("express")
const authrouter = express.Router()
const authcontroller= require("../controller/auth.controller")

// /api/auth/register
authrouter.post("/register",authcontroller.registeradmin)
// /api/auth/login
authrouter.post("/login",authcontroller.loginadmin)

module.exports=authrouter