const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/authController");
const { parser } = require("../utils/cloudinary");

// Use parser.fields() for multiple files
router.post(
  "/register",
  parser.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "resumeFile", maxCount: 1 },
  ]),
  registerUser
);

// POST /api/auth/login
router.post("/login", loginUser);

module.exports = router;