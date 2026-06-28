const express = require("express");

const router = express.Router();

const apiKeyMiddleware = require("../middleware/apiKeyMiddleware");
const rateLimitMiddleware = require("../middleware/rateLimitMiddleware");
const loggerMiddleware = require("../middleware/loggerMiddleware");

const {
    weather,
    books,
    movies
} = require("../controllers/demoController");

router.get(
    "/weather",
    apiKeyMiddleware,
    rateLimitMiddleware,
    loggerMiddleware,
    weather
);

router.get(
    "/books",
    apiKeyMiddleware,
    rateLimitMiddleware,
    loggerMiddleware,
    books
);

router.get(
    "/movies",
    apiKeyMiddleware,
    rateLimitMiddleware,
    loggerMiddleware,
    movies
);

module.exports = router;