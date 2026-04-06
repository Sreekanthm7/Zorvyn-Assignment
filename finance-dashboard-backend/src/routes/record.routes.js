const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth.middleware")
const role = require("../middleware/role.middleware")

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/record.controller")

router.get("/", auth, role("ANALYST", "ADMIN"), getRecords)
router.post("/", auth, role("ADMIN"), createRecord)
router.put("/:id", auth, role("ADMIN"), updateRecord)
router.delete("/:id", auth, role("ADMIN"), deleteRecord)

module.exports = router
