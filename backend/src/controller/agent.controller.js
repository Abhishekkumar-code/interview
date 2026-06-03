const Agent = require("../model/agent");
const bcrypt = require("bcryptjs");

async function createagent(req, res) {

  const { name, email, mobile, password } = req.body;

  const existingagent = await Agent.findOne({ email });

  if (existingagent) {
    return res.status(409).json({
      message: "Agent already exists"
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const agent = await Agent.create({
    name,
    email,
    mobile,
    password: hash
  });

  res.status(201).json({
    message: "Agent created successfully",
    agent:{
        name:agent.name,
        mobile:agent.mobile
    }
  });
}

async function getagent(req,res){
  try {
    const agents = await Agent.find();

     return res.status(200).json({
      success: true,
      count: agents.length,
      agents,
    });
  } catch (error) {
    return  res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
module.exports = { createagent,getagent };