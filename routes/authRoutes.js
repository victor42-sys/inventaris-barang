const express = require("express");
const router = express.Router();

const AuthController = require("../controllers/AuthController");

// Login
router.get("/login", AuthController.loginPage);
router.post("/login", AuthController.login);

// Forgot Password
router.get("/forgot-password", AuthController.forgotPasswordPage);
router.post("/forgot-password", AuthController.forgotPassword);

// Reset Password
router.get("/reset-password", AuthController.resetPasswordPage);
router.post("/reset-password", AuthController.resetPassword);

// Logout
router.get("/logout", AuthController.logout);

module.exports = router;