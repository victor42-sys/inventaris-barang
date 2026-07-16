const express = require("express");
const router = express.Router();

const DashboardController = require("../controllers/DashboardController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, DashboardController.index);

module.exports = router;