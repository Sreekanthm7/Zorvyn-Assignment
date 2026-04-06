const express = require("express")
const cors = require("cors")
require("dotenv").config()
const authRoutes = require("./src/routes/auth.routes")
const recordRoutes = require("./src/routes/record.routes")
const dashboardRoutes = require("./src/routes/dashboard.routes")
const analyticsRoutes = require("./src/routes/analytics.routes")

const app = express()

app.use(cors())
app.use(express.json())
app.use("/auth", authRoutes)
app.use("/records", recordRoutes)
app.use("/dashboard", dashboardRoutes)
app.use("/analytics", analyticsRoutes)

app.get("/", (req, res) => {
  res.send("Finance Dashboard API running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
