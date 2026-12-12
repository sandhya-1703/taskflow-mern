
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const {
    registerValidator,
    loginValidator
} = require("../validators/authValidator");

// Register API with validation
router.post("/register", registerValidator, registerUser);

// Login API with validation
router.post("/login", loginValidator, loginUser);

module.exports = router;
