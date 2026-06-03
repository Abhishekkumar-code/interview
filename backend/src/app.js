const express = require("express")
const app = express()
const connectdb = require("./config/database")
const authrouter = require("./routes/auth.routes")
const agentrouter = require("./routes/agent.routes")
const uploads = require("./routes/upload.routes")
connectdb()
const cookieParser = require("cookie-parser")
app.use(cookieParser())
const cors = require("cors")
app.use(
     cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)

app.use(express.json())

// for authenticationn 
app.use("/api/auth",authrouter)

// for agents 

app.use("/api",agentrouter)

// for uploads

app.use("/api",uploads)

module.exports = app