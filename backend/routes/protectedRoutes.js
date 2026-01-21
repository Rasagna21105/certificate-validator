const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

const router = express.Router();

router.get("/university-dashboard",
  protect,
  allowRoles("university"),
  (req, res) => {
    res.json({ msg: "Welcome University" });
  }
);

router.get("/student-dashboard",
  protect,
  allowRoles("student"),
  (req, res) => {
    res.json({ msg: "Welcome Student" });
  }
);

router.get("/verifier-dashboard",
  protect,
  allowRoles("verifier"),
  (req, res) => {
    res.json({ msg: "Welcome Verifier" });
  }
);

module.exports = router;
