const express = require("express");
const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);   // for signup
router.post("/login", login);         // for login

module.exports = router;
