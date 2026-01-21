const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload");
const authMiddleware = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

const {
  createCredential,
  getStudentCredential
} = require("../controllers/credentialController");

// University uploads certificate
router.post(
  "/create",
  authMiddleware,
  allowRoles("university"),
  upload.single("document"),
  createCredential
);

// Student fetches his certificate
router.post(
  "/my",
  authMiddleware,
  allowRoles("student"),
  getStudentCredential
);

module.exports = router;
