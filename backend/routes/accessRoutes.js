const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");
const {
  generateCode,
  verifyCode
} = require("../controllers/accessController");

// Student generates access code
router.post(
  "/generate",
  authMiddleware,
  allowRoles("student"),
  generateCode
);

// Verifier verifies code (no auth needed or you can protect if you want)
router.post("/verify", verifyCode);

module.exports = router;
