const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    totalRequests,
    totalErrors,
    todayRequests,
    averageResponse,
    topEndpoints
} = require("../controllers/analyticsController");

router.get("/requests", authMiddleware, totalRequests);

router.get("/errors", authMiddleware, totalErrors);

router.get("/today", authMiddleware, todayRequests);

router.get("/average-response", authMiddleware, averageResponse);

router.get("/top-endpoints", authMiddleware, topEndpoints);

module.exports = router;