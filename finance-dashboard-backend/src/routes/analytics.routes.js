const express = require("express")
const router = express.Router()

const { getAnalytics } = require("../controllers/analytics.controller")
const auth = require("../middleware/auth.middleware")

router.get("/", auth, getAnalytics)

module.exports = router
