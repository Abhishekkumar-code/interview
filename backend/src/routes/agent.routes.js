const express = require("express")
const agentrouter = express.Router()
const agentcontroller = require("../controller/agent.controller")
const identifyuser = require("../middleware/auth.middleware")


// /api/agents
agentrouter.post("/agents",identifyuser,agentcontroller.createagent)

// api/get/agents

agentrouter.get("/get/agents",identifyuser,agentcontroller.getagent)
module.exports= agentrouter