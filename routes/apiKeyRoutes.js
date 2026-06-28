const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createApiKey,
    getApiKeys,
    updateApiKey,
    deleteApiKey
} = require("../controllers/apiKeyController");

router.post("/", authMiddleware, createApiKey);

router.get("/", authMiddleware, getApiKeys);

router.patch("/:id", authMiddleware, updateApiKey);

router.delete("/:id", authMiddleware, deleteApiKey);

module.exports = router;